import { createHash } from 'node:crypto';
import { get, put } from '@vercel/blob';

const pathname='yukjeon-likes-pilot-v1.json';
const keyPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const digest=key=>createHash('sha256').update(key).digest('hex');

export default async function handler(req,res){
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  if(process.env.VERCEL_ENV==='production') return res.status(404).json({error:'not_found'});
  if(req.method!=='GET'&&req.method!=='POST'){
    res.setHeader('Allow','GET, POST'); return res.status(405).json({error:'method'});
  }
  const token=process.env.HOHE_LIKES_READ_WRITE_TOKEN || process.env.BLOB_READ_WRITE_TOKEN;
  if(!token) return res.status(503).json({error:'storage_unavailable'});
  const write=req.method==='POST';
  let body=req.body;
  if(write){
    const expected='https://'+req.headers.host;
    if(req.headers.origin!==expected || !/^application\/json\b/i.test(req.headers['content-type']||'') || Number(req.headers['content-length']||0)>512)
      return res.status(403).json({error:'origin'});
    if(typeof body==='string'){
      try { body=JSON.parse(body); } catch { return res.status(400).json({error:'input'}); }
    }
    if(typeof body?.liked!=='boolean')return res.status(400).json({error:'input'});
  }
  const key=write?body?.key:req.headers['x-hohe-vote-key'];
  if(typeof key!=='string'||!keyPattern.test(key))return res.status(400).json({error:'input'});
  const voter=digest(key);
  try{
    for(let i=0;i<4;i++){
      const blob=await get(pathname,{access:'private',useCache:false,token});
      if(blob&&blob.statusCode!==200) return res.status(503).json({error:'storage_unavailable'});
      const parsed=blob?await new Response(blob.stream).json():[];
      if(!Array.isArray(parsed)||parsed.some(x=>typeof x!=='string'||!/^[0-9a-f]{64}$/.test(x))) throw Error('Invalid pilot record');
      const votes=new Set(parsed);
      if(!write||votes.has(voter)===body.liked)return res.status(200).json({count:votes.size,liked:votes.has(voter)});
      if(body.liked&&votes.size>=1000) return res.status(409).json({error:'pilot_limit'});
      if(body.liked)votes.add(voter);else votes.delete(voter);
      try{
        await put(pathname,JSON.stringify([...votes]),{access:'private',token,addRandomSuffix:false,allowOverwrite:!!blob,contentType:'application/json',...(blob?{ifMatch:blob.blob.etag}:{})});
        return res.status(200).json({count:votes.size,liked:votes.has(voter)});
      }catch(e){
        if(!/Precondition|already exists/i.test(e?.name+' '+e?.message))throw e;
      }
    }
    return res.status(409).json({error:'retry'});
  }catch{
    return res.status(503).json({error:'storage_unavailable'});
  }
}
