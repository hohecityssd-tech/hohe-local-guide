import {createHash,timingSafeEqual} from 'node:crypto'
import {readFileSync} from 'node:fs'
const places=JSON.parse(readFileSync(process.cwd()+'/places.json','utf8')).places
// Keep the voting list independent from the visit metrics catalog.
const catalog=new Map(places.map(p=>[p.name,p.category]))
try {
 const extra=JSON.parse(readFileSync(process.cwd()+'/seoul-49.json','utf8'))
 for(const p of extra) if(p && typeof p.name==='string' && ['food','cafe','bar'].includes(p.category))catalog.set(p.name,p.category)
} catch(err) {
 console.warn('Seoul additions unavailable for insights',err.message)
}
const terms=new Set([...catalog.keys(),...catalog.values(),'커피','카페','맛집','고기','공항','coffee','bbq','bus','airport'])
const preview=process.env.VERCEL_ENV==='preview'
const token=process.env.HOHE_ANALYTICS_READ_WRITE_TOKEN||process.env.HOHE_REAL_LIKES_READ_WRITE_TOKEN
const file='guide/aggregate-v1-'+(preview?'preview':'live')+'.json'
const day=86400000, date=t=>new Date(t+32400000).toISOString().slice(0,10)
const hash=x=>createHash('sha256').update(x).digest()
const allowed=(x,a)=>a.includes(x)?x:'기타'
const dimensions=['국가','기기','언어','유입','접속 시각','카테고리','검색어']
function add(obj,k,n=1){
 if(['__proto__','constructor','prototype'].includes(k))throw Error()
 obj[k]=(obj[k]||0)+n
}
function summarize(batch,h,now){
 const counts={}
 for(const e of batch){
  const {k,p}=e
  if(!['visit','view','naver','google','photo','booking','search','time','share'].includes(k))throw Error()
  if(k==='time'){
   if(!Number.isInteger(e.ms)||e.ms<1||e.ms>65000)throw Error()
   add(counts,'ms',e.ms);continue
  }
  add(counts,k)
  if(k==='visit'){
   const c=h['x-vercel-ip-country'],ua=h['user-agent']||''
   add(counts,'국가|'+(/^[A-Z]{2}$/.test(c)?c:'미상'))
   add(counts,'기기|'+(/iPad|Tablet/i.test(ua)?'태블릿':/Mobile|Android|iPhone/i.test(ua)?'모바일':'PC'))
   add(counts,'언어|'+allowed(e.lang,['ko','en','ja','zhHans','zhHant']))
   add(counts,'유입|'+allowed(e.src,['qr','email','share','google','naver','instagram','direct','referral','room','lobby']))
   add(counts,'접속 시각|'+new Date(now+32400000).getUTCHours()+'시')
  }else if(k==='search')add(counts,'검색어|'+(terms.has(e.q)?e.q:'기타'))
  else if(k!=='share'){
   if(!catalog.has(p))throw Error()
   add(counts,k+'|'+p)
   if(k==='view')add(counts,'카테고리|'+catalog.get(p))
  }
 }
 return counts
}
async function read(){
 const {get}=await import('@vercel/blob')
 const b=await get(file,{token,access:'private',useCache:false})
 if(!b)return {days:{}}
 if(b.statusCode!==200)throw Error()
 return {days:await new Response(b.stream).json(),etag:b.blob.etag}
}
async function append(counts,now){
 const {put}=await import('@vercel/blob')
 for(let i=0;i<5;i++){
  const {days,etag}=await read()
  for(const d of Object.keys(days))if(d<date(now-179*day))delete days[d]
  const target=days[date(now)]??={}
  for(const [k,n] of Object.entries(counts))add(target,k,n)
  try{
   await put(file,JSON.stringify(days),{access:'private',token,addRandomSuffix:false,allowOverwrite:!!etag,...(etag?{ifMatch:etag}:{}),contentType:'application/json'})
   return
  }catch(e){if(!/Precondition|already exists/i.test(e.name+' '+e.message))throw e}
 }
 throw Error()
}
function report(days,start,end){
 const total={},series=[],groups={}
 for(let t=start;t<end;t+=day){
  const d=date(t),c=days[d]||{}
  series.push([d,c.visit||0])
  for(const [k,n] of Object.entries(c))add(total,k,n)
 }
 for(const label of dimensions)groups[label]=Object.entries(total).filter(([k])=>k.startsWith(label+'|')).map(([k,n])=>[k.slice(label.length+1),n]).sort((a,b)=>b[1]-a[1])
 groups['접속 시각']=Array.from({length:24},(_,i)=>[i+'시',total['접속 시각|'+i+'시']||0])
 const table=[...catalog.keys()].map(p=>[p,...['view','naver','google','photo','booking'].map(k=>total[k+'|'+p]||0)]).filter(r=>r.slice(1).some(Boolean)).sort((a,b)=>b[1]-a[1])
 const qr=['room','lobby','qr'].reduce((n,x)=>n+(total['유입|'+x]||0),0)
 return {series,groups,table,metrics:{'페이지 열기':total.visit||0,'장소 조회':total.view||0,'길찾기':(total.naver||0)+(total.google||0),'사진 열기':total.photo||0,'검색':total.search||0,'공유 완료':total.share||0,'예약 링크':total.booking||0,'평균 표시(초)':total.visit&&total.ms?Math.round(total.ms/total.visit/1000):null,'호텔 QR 열기':qr}}
}
import {list} from '@vercel/blob'
const enabledPlaces=new Set(places.filter(p=>!['hotel','transport'].includes(p.category)).map(p=>'p-'+Math.round(p.lat*1e6)+'-'+Math.round(p.lng*1e6)))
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
   const now=Date.now()
   try{data=summarize(req.body,h,now)}catch{return res.status(400).end()}
   await append(data,now)
   return res.status(204).end()
  }
  if(req.method!=='GET')return res.status(405).end()
  const secret=process.env.HOHE_REPORT_SECRET
  if(!secret||!timingSafeEqual(hash(h.authorization||''),hash('Bearer '+secret)))return res.status(401).end()
  const {from,to}=req.query
  const a=Date.parse(from+'T00:00:00+09:00'),b=Date.parse(to+'T00:00:00+09:00')+day
  if(!(b>a&&b-a<=90*day)||date(a)!==from||date(b-day)!==to||to>date(Date.now()))return res.status(400).end()
  const {days}=await read()
  const first=Object.keys(days).sort()[0]||null
  let likes=null
  const key=process.env.HOHE_REAL_LIKES_READ_WRITE_TOKEN
  if(key)try{
   const counts=await listCounts(key)
   likes=places.filter(p=>!['hotel','transport'].includes(p.category)).map(p=>[p.name,counts['p-'+Math.round(p.lat*1e6)+'-'+Math.round(p.lng*1e6)]||0]).sort((a,b)=>b[1]-a[1])
  }catch{}
  return res.status(200).json({preview,persistent:!!token,likes,first,current:report(days,a,b),previous:first&&first<=date(2*a-b)?report(days,2*a-b,a).metrics:null})
 }catch{return res.status(503).end()}
}