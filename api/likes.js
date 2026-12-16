import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { get, list, put } from '@vercel/blob';

const require = createRequire(import.meta.url);
const data = require('../places.json');
const places = Array.isArray(data) ? data : data.places;
// Keep the existing coordinate-based keys so previously recorded votes stay intact.
const enabledPlaces = new Set(places
  .filter(({category}) => category !== 'hotel' && category !== 'transport')
  .filter(({lat,lng}) => Number.isFinite(lat) && Number.isFinite(lng))
  .map(({lat,lng}) => 'p-' + Math.round(lat*1e6) + '-' + Math.round(lng*1e6)));
const uuid = /^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i;
const voteHash = (key) => createHash('sha256').update(key.toLowerCase()).digest('hex');
const maxActiveVotes = 10000;

const prefix = 'local-guide-likes/v1/';

// The v1 writer below stores a compact JSON array of unique SHA-256 hex
// strings. [] is 2 bytes; each quoted hash plus separator adds 67 bytes,
// with no trailing comma. Blob lists exact byte sizes, so a single page
// covers all current places without downloading any voter records.
async function listCounts(token) {
  const counts = {};
  let cursor;
  do {
    const page = await list({prefix, token, cursor, limit:1000});
    for (const {pathname, size} of page.blobs) {
      const id = pathname.slice(prefix.length, -5);
      if (!pathname.endsWith('.json') || !enabledPlaces.has(id) || size === 2) continue;
      const count = (size - 1) / 67;
      if (!Number.isSafeInteger(count) || count < 1 || count > maxActiveVotes)
        throw Error('unexpected_v1_size');
      counts[id] = count;
    }
    if (page.hasMore && !page.cursor) throw Error('missing_cursor');
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return counts;
}

export default async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  if(!['GET','POST'].includes(req.method)){
    res.setHeader('Allow','GET, POST');
    return res.status(405).json({error:'method'});
  }
  const write = req.method==='POST';
  let body=req.body;
  if(write) {
    const origin = 'https://' + req.headers.host;
    if(req.headers.origin!==origin || !/^application\/json\b/i.test(req.headers['content-type'] || '') ||
       Number(req.headers['content-length'] || 0)>512) return res.status(403).json({error:'origin'});
    if(typeof body==='string') {
      try {body=JSON.parse(body);} catch {return res.status(400).json({error:'input'});}
    }
    if (typeof body?.liked !== 'boolean') return res.status(400).json({error:'input'});
  }
  const token=process.env.HOHE_REAL_LIKES_READ_WRITE_TOKEN;
  if (!write && req.query?.summary === '1') {
    if (!token) return res.status(503).json({error:'storage_unavailable'});
    try {
      return res.status(200).json({counts:await listCounts(token)});
    } catch {
      return res.status(503).json({error:'storage_unavailable'});
    }
  }
  const place=write?body?.place:req.query?.place;
  if(typeof place!=='string'||!enabledPlaces.has(place)) return res.status(404).json({error:'place'});
  const key=write?body?.key:req.headers['x-hohe-vote-key'];
  if((write||key!==undefined) && (typeof key!=='string'||!uuid.test(key))) return res.status(400).json({error:'key'});
  const voter=key?voteHash(key):null;
  if(!token) return res.status(503).json({error:'storage_unavailable'});
  const path=prefix+place+'.json';
  try {
    for(let attempt=0;attempt<5;attempt++){
      const current=await get(path,{access:'private',useCache:false,token});
      if(current&&current.statusCode!==200) return res.status(503).json({error:'storage_unavailable'});
      const parsed=current?await new Response(current.stream).json():[];
      if(!Array.isArray(parsed)||parsed.some(x=>typeof x!=='string'||!/^[0-9a-f]{64}$/.test(x))) throw Error('invalid_record');
      const votes=new Set(parsed);
      const liked=voter!==null&&votes.has(voter);
      if(!write||liked===body.liked) return res.status(200).json({count:votes.size,liked});
      if(body.liked&&votes.size>=maxActiveVotes) return res.status(409).json({error:'limit'});
      if(body.liked) votes.add(voter); else votes.delete(voter);
      try{
        await put(path,JSON.stringify([...votes]),{access:'private',token,addRandomSuffix:false,allowOverwrite:!!current,contentType:'application/json',...(current?{ifMatch:current.blob.etag}:{})});
        return res.status(200).json({count:votes.size,liked:body.liked});
      }catch(e) {
        if(!/Precondition|already exists/i.test(e?.name+' '+e?.message)) throw e;
      }
    }
    return res.status(409).json({error:'retry'});
  } catch {
    return res.status(503).json({error:'storage_unavailable'});
  }
}
