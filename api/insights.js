import {createHash,timingSafeEqual} from 'node:crypto'
import {readFileSync} from 'node:fs'
const places=JSON.parse(readFileSync(process.cwd()+'/places.json','utf8')).places
const catalog=new Map(places.map(p=>[p.name,p.category]))
const terms=new Set([...catalog.keys(),...catalog.values(),'커피','카페','맛집','고기','공항','coffee','bbq','bus','airport'])
const preview=process.env.VERCEL_ENV==='preview'
const token=process.env.HOHE_ANALYTICS_READ_WRITE_TOKEN||(preview?process.env.HOHE_REAL_LIKES_READ_WRITE_TOKEN:null)
const file='guide/'+(preview?'test-1212':'live')+'.json'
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
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 const h=req.headers
 if(!preview&&(!token||process.env.HOHE_INSIGHTS_ENABLED!=='1'))return res.status(404).end()
 try{
  if(req.method==='POST'){
   if(h.origin!=='https://'+h.host||!/^application\/json\b/.test(h['content-type']||'')||Number(h['content-length'])>12000)return res.status(403).end()
   if(!Array.isArray(req.body)||!req.body.length||req.body.length>20)return res.status(400).end()
   let data
   try{data=req.body.map(e=>normalize(e,h))}catch{return res.status(400).end()}
   await append(data)
   return res.status(204).end()
  }
  if(req.method!=='GET')return res.status(405).end()
  // Only Vercel-protected preview hosts on this branch may use platform sign-in.
  const platformAuth=preview && process.env.VERCEL_GIT_COMMIT_REF==='preview/guide-insights-v2-1212' &&
    [process.env.VERCEL_URL,process.env.VERCEL_BRANCH_URL].includes(h.host) &&
    h.host.endsWith('-hohecityssd-7751.vercel.app')
  const expected=process.env.HOHE_ADMIN_SHA256
  if(!platformAuth&&(!expected||!/^[a-f0-9]{64}$/.test(expected)||!timingSafeEqual(hash((h.authorization||'').replace(/^Bearer /,'')),Buffer.from(expected,'hex'))))return res.status(401).end()
  const {from,to}=req.query
  const a=Date.parse(from+'T00:00:00+09:00'),b=Date.parse(to+'T00:00:00+09:00')+day
  if(!(b>a&&b-a<=90*day)||date(a)!==from||date(b-day)!==to||to>date(Date.now()))return res.status(400).end()
  const rows=token?(await read(file,token)).rows:memory
  let likes=null
  const key=process.env.HOHE_REAL_LIKES_READ_WRITE_TOKEN
  if(key)try{
   const ids=new Set(["p-37576011-127026237","p-37575084-127026637","p-37575403-127026327","p-37574078-127026990","p-37575130-127027600","p-37575208-127024619","p-37574351-127024242","p-37577094-127030708","p-37574713-127027758","p-37575139-127026886","p-37576200-127022580","p-37576173-127030779","p-37574865-127024388","p-37576523-127024136","p-37573373-127021509","p-37570900-127023003","p-37573381-127016113","p-37575646-127024094","p-37576700-127027554","p-37577257-127031096","p-37573100-127017700","p-37577049-127027102","p-37573168-127017172"])
   const counts=await Promise.all(places.map(async p=>{
    const id='p-'+Math.round(p.lat*1e6)+'-'+Math.round(p.lng*1e6)
    if(!ids.has(id))return null
    const votes=await read('local-guide-likes/v1/'+id+'.json',key)
    if(!Array.isArray(votes.rows)||votes.rows.some(x=>!/^[a-f0-9]{64}$/.test(x)))throw Error()
    return [p.name,unique(votes.rows)]
   }))
   likes=counts.filter(Boolean).sort((a,b)=>b[1]-a[1])
  }catch{}
  return res.status(200).json({google28:[['장소 상세 조회',771,31],['길찾기 클릭',27,11],['사진 열기',22,7],['페이지 조회',83,33],['언어 화면 조회',83,33],['세션 시작',75,33],['첫 방문',30,30],['스크롤',83,33],['사용자 참여',17,10]],vercelArchive:[["2026-11-16",11,15,[["KR",13],["JP",2]],[["mobile",12],["desktop",3]],[["iOS",12],["Windows",3]],[["Mobile Safari",12],["Chrome",3]],[["직접·미상",15]]],["2026-11-17",1,1,[["CN",1]],[["mobile",1]],[["iOS",1]],[["WeChat",1]],[["직접·미상",1]]],["2026-11-18",1,6,[["JP",6]],[["mobile",6]],[["iOS",6]],[["Mobile Safari",6]],[["직접·미상",6]]],["2026-11-19",6,7,[["KR",1],["JP",6]],[["mobile",7]],[["iOS",7]],[["Mobile Safari",7]],[["직접·미상",7]]],["2026-11-20",6,10,[["KR",7],["JP",3]],[["mobile",9],["desktop",1]],[["iOS",6],["Android",3],["GNU/Linux",1]],[["Mobile Safari",6],["Chrome",1],["Samsung Browser",3]],[["직접·미상",10]]],["2026-11-21",10,14,[["KR",7],["JP",5],["HK",2]],[["mobile",12],["desktop",2]],[["iOS",12],["Windows",2]],[["Mobile Safari",12],["Chrome",2]],[["직접·미상",14]]],["2026-11-22",11,18,[["KR",5],["JP",12],["CN",1]],[["mobile",18]],[["iOS",17],["Android",1]],[["Mobile Safari",13],["Chrome Mobile",1],["Line",3],["Firefox Mobile iOS",1]],[["직접·미상",18]]],["2026-11-23",6,7,[["KR",5],["JP",1],["HK",1]],[["mobile",6],["desktop",1]],[["iOS",4],["Windows",1],["Android",2]],[["Mobile Safari",4],["Chrome",1],["Chrome Mobile",2]],[["직접·미상",7]]],["2026-11-24",5,6,[["KR",6]],[["mobile",5],["desktop",1]],[["iOS",5],["Windows",1]],[["Mobile Safari",5],["Chrome",1]],[["직접·미상",6]]],["2026-11-25",5,5,[["KR",4],["SG",1]],[["mobile",4],["desktop",1]],[["iOS",3],["Windows",1],["Android",1]],[["Mobile Safari",3],["Chrome",1],["Chrome Mobile",1]],[["직접·미상",5]]],["2026-11-26",6,7,[["KR",4],["HK",2],["TH",1]],[["mobile",6],["desktop",1]],[["iOS",6],["Windows",1]],[["Mobile Safari",6],["Chrome",1]],[["직접·미상",7]]],["2026-11-27",3,7,[["KR",5],["SG",2]],[["mobile",6],["desktop",1]],[["iOS",6],["Windows",1]],[["Mobile Safari",6],["Chrome",1]],[["직접·미상",7]]],["2026-11-28",2,2,[["KR",1],["CN",1]],[["mobile",1],["desktop",1]],[["iOS",1],["Windows",1]],[["Mobile Safari",1],["Chrome",1]],[["직접·미상",2]]],["2026-11-29",2,3,[["KR",2],["SG",1]],[["mobile",3]],[["iOS",3]],[["Mobile Safari",3]],[["직접·미상",3]]],["2026-11-30",3,4,[["KR",2],["SG",2]],[["mobile",3],["desktop",1]],[["iOS",3],["Windows",1]],[["Mobile Safari",1],["Chrome",1],["Line",2]],[["직접·미상",4]]],["2026-12-01",6,9,[["KR",8],["JP",1]],[["mobile",9]],[["iOS",8],["Android",1]],[["Mobile Safari",6],["WeChat",2],["Samsung Browser",1]],[["직접·미상",9]]],["2026-12-02",4,4,[["KR",4]],[["mobile",4]],[["iOS",4]],[["Mobile Safari",4]],[["직접·미상",4]]],["2026-12-03",4,5,[["KR",4],["JP",1]],[["mobile",5]],[["iOS",5]],[["Mobile Safari",3],["WeChat",2]],[["직접·미상",5]]],["2026-12-04",1,1,[["KR",1]],[["mobile",1]],[["iOS",1]],[["Mobile Safari",1]],[["직접·미상",1]]],["2026-12-05",6,7,[["KR",7]],[["mobile",7]],[["iOS",7]],[["Mobile Safari",4],["WeChat",3]],[["직접·미상",6],["weixin110.qq.com",1]]],["2026-12-06",2,2,[["GB",1],["JP",1]],[["mobile",2]],[["iOS",2]],[["Mobile Safari",2]],[["직접·미상",2]]],["2026-12-07",4,8,[["KR",6],["GB",1],["HK",1]],[["mobile",8]],[["iOS",5],["Android",3]],[["Mobile Safari",2],["WeChat",6]],[["직접·미상",8]]],["2026-12-08",0,0,[],[],[],[],[]],["2026-12-09",1,4,[["JP",4]],[["mobile",4]],[["iOS",4]],[["Mobile Safari",4]],[["직접·미상",4]]],["2026-12-10",2,3,[["KR",3]],[["mobile",3]],[["Android",3]],[["Chrome Webview",1],["Samsung Browser",2]],[["직접·미상",3]]],["2026-12-11",5,7,[["KR",2],["JP",5]],[["mobile",7]],[["iOS",5],["Android",2]],[["Mobile Safari",5],["Samsung Browser",2]],[["직접·미상",7]]],["2026-12-12",6,9,[["HK",3],["KR",5],["CN",1]],[["mobile",5],["desktop",4]],[["iOS",4],["Android",1],["Windows",4]],[["Mobile Safari",4],["CrosswalkApp",1],["Chrome",4]],[["직접·미상",9]]],["2026-12-13",6,9,[["HK",7],["KR",1],["JP",1]],[["mobile",9]],[["iOS",9]],[["Mobile Safari",9]],[["직접·미상",9]]],["2026-12-14",0,0,[],[],[],[],[]],["2026-12-15",3,4,[["KR",4]],[["mobile",4]],[["iOS",1],["Android",3]],[["Mobile Safari",1],["CrosswalkApp",1],["Samsung Browser",2]],[["직접·미상",4]]],["2026-12-16",4,4,[["KR",4]],[["mobile",2],["desktop",2]],[["Windows",2],["iOS",2]],[["Chrome",2],["Mobile Safari",2]],[["직접·미상",4]]]],preview,persistent:!!token,likes,first:rows.length?date(rows[0].t):null,current:report(rows,a,b),previous:rows.length&&date(rows[0].t)<=date(2*a-b)?report(rows,2*a-b,a).metrics:null})
 }catch{return res.status(503).end()}
}