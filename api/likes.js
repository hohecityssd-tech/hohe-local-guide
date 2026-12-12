import { createHash } from 'node:crypto';
import { get, put } from '@vercel/blob';

const enabledPlaces = new Set(["p-37576011-127026237","p-37575084-127026637","p-37575403-127026327","p-37574078-127026990","p-37575130-127027600","p-37575208-127024619","p-37574351-127024242","p-37577094-127030708","p-37574713-127027758","p-37575139-127026886","p-37576200-127022580","p-37576173-127030779","p-37574865-127024388","p-37576523-127024136","p-37573373-127021509","p-37570900-127023003","p-37573381-127016113","p-37575646-127024094","p-37576700-127027554","p-37577257-127031096","p-37573100-127017700","p-37577049-127027102","p-37573168-127017172"]);
const uuid = /^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i;
const voteHash = (key) => createHash('sha256').update(key.toLowerCase()).digest('hex');
const maxActiveVotes = 10000;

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
  const place=write?body?.place:req.query?.place;
  if(typeof place!=='string'||!enabledPlaces.has(place)) return res.status(404).json({error:'place'});
  const key=write?body?.key:req.headers['x-hohe-vote-key'];
  if((write||key!==undefined) && (typeof key!=='string'||!uuid.test(key))) return res.status(400).json({error:'key'});
  const voter=key?voteHash(key):null;
  const token=process.env.HOHE_REAL_LIKES_READ_WRITE_TOKEN;
  if(!token) return res.status(503).json({error:'storage_unavailable'});
  const path='local-guide-likes/v1/'+place+'.json';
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
