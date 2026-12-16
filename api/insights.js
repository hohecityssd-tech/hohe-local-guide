import {createHash,timingSafeEqual} from 'node:crypto'
import {readFileSync} from 'node:fs'
const places=JSON.parse(readFileSync(process.cwd()+'/places.json','utf8')).places
const catalog=new Map(places.map(p=>[p.name,p.category]))
const terms=new Set([...catalog.keys(),...catalog.values(),'커피','카페','맛집','고기','공항','coffee','bbq','bus','airport'])
const preview=process.env.VERCEL_ENV==='preview'
const token=process.env.HOHE_ANALYTICS_READ_WRITE_TOKEN||process.env.HOHE_REAL_LIKES_READ_WRITE_TOKEN
const file='guide/'+(preview?'diagnostic-1216':'live')+'.json'
let memory=[]
const day=86400000, date=t=>new Date(t+32400000).toISOString().slice(0,10)
const unique=a=>new Set(a).size
const allowed=(x,a,f='기타')=>a.includes(x)?x:f
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x)
const hash=x=>createHash('sha256').update(x).digest()
async function read(path,key){
 const {get}=await import('@vercel/blob')
 const b=await get(path,{token:key,access:'private',useCache:false})
 if(!b)return {rows:[]}
 if(b.statusCode!==200)throw Error()
 return {rows:await new Response(b.stream).json(),etag:b.blob.etag}
}
async function append(batch){
 for(let i=0;i<4;i++){
  const {rows,etag}=token?await read(file,token):{rows:memory}
  const seen=new Set(rows.map(e=>e.id))
  const all=rows.filter(e=>e.t>Date.now()-day*90)
  for(const e of batch)if(!seen.has(e.id)){all.push(e);seen.add(e.id)}
  if(all.length>30000)throw Error()
  if(!token){memory=all;return}
  const {put}=await import('@vercel/blob')
  try{
   await put(file,JSON.stringify(all),{access:'private',token,addRandomSuffix:false,allowOverwrite:!!etag,...(etag?{ifMatch:etag}:{}),contentType:'application/json'})
   return
  }catch(err){if(!/Precondition|already exists/i.test(err.name+' '+err.message))throw err}
 }
 throw Error()
}
function normalize(e,h){
 if(!id(e?.id)||!id(e.u)||!id(e.s)||!['visit','view','naver','google','share','search','time','photo','booking'].includes(e.k))throw Error()
 const k=e.k, p=['view','naver','google','photo','booking'].includes(k)?e.p:''
 if(p!==''&&!catalog.has(p)||!p&&['view','naver','google','photo','booking'].includes(k))throw Error()
 const ua=h['user-agent']||'',country=h['x-vercel-ip-country']
 return {id:e.id,u:e.u,s:e.s,k,p,t:Date.now(),lang:allowed(e.lang,['ko','ja','en','zhHans','zhHant']),
 src:allowed(e.src,['qr','email','share','google','naver','instagram','direct','referral','room','lobby']),
 country:/^[A-Z]{2}$/.test(country)?country:'미상',device:/iPad|Tablet/i.test(ua)?'태블릿':/Mobile|Android|iPhone/i.test(ua)?'모바일':'PC',
 q:k==='search'&&terms.has(e.q)?e.q:'기타',ms:k==='time'&&Number.isInteger(e.ms)?Math.max(0,Math.min(e.ms,65000)):0}
}
function report(rows,start,end){
 const events=rows.filter(e=>e.t>=start&&e.t<end),visits=events.filter(e=>e.k==='visit')
 const first=new Map(),sessions=new Map(),users=new Set(events.map(e=>e.u))
 for(const e of rows)if(e.t<end){
  if(!first.has(e.u))first.set(e.u,e.s)
  if(e.t>=start)sessions.set(e.s,e)
 }
 const views=events.filter(e=>e.k==='view'),routes=events.filter(e=>['naver','google'].includes(e.k))
 const count=(list,key)=>{
  const map=new Map()
  for(const e of list){let x=key(e);map.set(x,(map.get(x)||0)+1)}
  return [...map].sort((a,b)=>b[1]-a[1])
 }
 const seen=new Set(events.filter(e=>first.get(e.u)!==e.s).map(e=>e.u))
 const total=events.reduce((n,e)=>n+e.ms,0)
 const range=Array.from({length:Math.round((end-start)/day)},(_,i)=>date(start+i*day))
 const series=range.map(d=>[d,unique(events.filter(e=>date(e.t)===d).map(e=>e.u))])
 const table=[...catalog.keys()].map(p=>[p,views.filter(e=>e.p===p).length,...['naver','google','photo','booking'].map(k=>events.filter(e=>e.p===p&&e.k===k).length)]).filter(a=>a.slice(1).some(Boolean)).sort((a,b)=>b[1]-a[1])
 const groups={}
 for(const [label,key] of Object.entries({'국가':'country','언어':'lang','기기':'device','유입':'src'}))groups[label]=count(visits,e=>e[key])
 groups['카테고리']=count(views,e=>catalog.get(e.p))
 groups['검색어']=count(events.filter(e=>e.k==='search'),e=>e.q)
 groups['접속 시각']=Array.from({length:24},(_,i)=>[i+'시',visits.filter(e=>new Date(e.t+32400000).getUTCHours()===i).length])
 return {series,groups,table,metrics:{'브라우저':users.size,'페이지 열기':visits.length,'세션':sessions.size,'장소 조회':views.length,'길찾기':routes.length,'공유 완료':events.filter(e=>e.k==='share').length,'평균 이용(초)':sessions.size?Math.round(total/sessions.size/1000):null,'재방문(%)':users.size?Math.round(seen.size*1000/users.size)/10:null,'호텔 QR 브라우저':unique(visits.filter(e=>['room','lobby','qr'].includes(e.src)).map(e=>e.u))}}
}
import {list} from '@vercel/blob'
const enabledPlaces=new Set(places.map(p=>'p-'+Math.round(p.lat*1e6)+'-'+Math.round(p.lng*1e6)))
const maxActiveVotes=10000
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
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 const h=req.headers
 if(!token)return res.status(404).end()
 try{
  if(req.method==='POST'){
   if((!preview&&h.host!=='hohe-local-guide.vercel.app')||h.origin!=='https://'+h.host||!/^application\/json\b/.test(h['content-type']||'')||Number(h['content-length'])>12000)return res.status(403).end()
   if(!Array.isArray(req.body)||!req.body.length||req.body.length>20)return res.status(400).end()
   let data
   try{data=req.body.map(e=>normalize(e,h))}catch{return res.status(400).end()}
   await append(data)
   return res.status(204).end()
  }
  if(req.method!=='GET')return res.status(405).end()
  const secret=process.env.HOHE_REPORT_SECRET
  if(preview&&process.env.VERCEL_GIT_COMMIT_REF==='qa/guide-check-1216'){
    const rows=(await read(file,token)).rows
    return res.status(200).json(report(rows,Date.parse(date(Date.now())+'T00:00:00+09:00'),Date.parse(date(Date.now())+'T00:00:00+09:00')+day))
  }
  if(!secret||!timingSafeEqual(hash(h.authorization||''),hash('Bearer '+secret)))return res.status(401).end()
  const {from,to}=req.query
  const a=Date.parse(from+'T00:00:00+09:00'),b=Date.parse(to+'T00:00:00+09:00')+day
  if(!(b>a&&b-a<=90*day)||date(a)!==from||date(b-day)!==to||to>date(Date.now()))return res.status(400).end()
  const rows=(await read(file,token)).rows.filter(e=>e.t>Date.now()-90*day)
  let likes=null
  const key=process.env.HOHE_REAL_LIKES_READ_WRITE_TOKEN
  if(key)try{
   const counts=await listCounts(key)
   likes=places.map(p=>[p.name,counts['p-'+Math.round(p.lat*1e6)+'-'+Math.round(p.lng*1e6)]||0]).sort((a,b)=>b[1]-a[1])
  }catch{}
  return res.status(200).json({preview,persistent:!!token,likes,first:rows.length?date(rows[0].t):null,current:report(rows,a,b),previous:rows.length&&date(rows[0].t)<=date(2*a-b)?report(rows,2*a-b,a).metrics:null})
 }catch{return res.status(503).end()}
}