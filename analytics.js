(()=>{
const argsGuide=new URLSearchParams(location.search)
const liveGuide=location.hostname==='hohe-local-guide.vercel.app'
const internalGuide=(()=>{
 try{
  if(argsGuide.get('staff')==='1')localStorage.setItem('guide-staff','1')
  if(argsGuide.get('staff')==='0')localStorage.removeItem('guide-staff')
  return !!localStorage.getItem('guide-staff')||argsGuide.has('test')||argsGuide.has('photoDemo')
 }catch{return argsGuide.has('staff')||argsGuide.has('test')}
})()

let disabled=internalGuide||navigator.globalPrivacyControl===true
try{
 const prev=localStorage.getItem('hohe-guide-analytics-consent-v2')||localStorage.getItem('hohe-guide-analytics-consent-v1')
 if(prev==='denied')localStorage.setItem('guide-no-stats','1')
 for(const k of ['guide-user','guide-session','hohe-guide-analytics-consent-v1','hohe-guide-analytics-consent-v2','guide-preview-consent-v2'])localStorage.removeItem(k)
 disabled=disabled||!!localStorage.getItem('guide-no-stats')
 for(const k of ['_ga','_ga_TML12HSGK4'])document.cookie=k+'=; Max-Age=0; Path=/; Secure; SameSite=Lax'
}catch{disabled=true}
let guideLanguage='en',queue=[],timer,start=0
 function source(){
  let tag=argsGuide.get('src')||argsGuide.get('utm_source')
  if(tag==='hotel_qr')return 'qr'
  if(['room','lobby','qr','email','share','google','naver','instagram'].includes(tag))return tag
  if(!document.referrer)return 'direct'
  try{let host=new URL(document.referrer).hostname
   return ['google','naver','instagram'].find(x=>host.split('.').includes(x))||(host===location.hostname?'direct':'referral')
  }catch{return 'direct'}
 }
 function flush(){
  clearTimeout(timer)
  if(!queue.length||disabled)return
  const body=JSON.stringify(queue.splice(0,20))
  try{if(navigator.sendBeacon?.('/api/insights',new Blob([body],{type:'application/json'})))return}catch{}
  fetch('/api/insights',{method:'POST',body,headers:{'Content-Type':'application/json'},keepalive:true}).catch(()=>{})
 }

function send(k,p='',ms=0,q=''){
 if(disabled)return
 queue.push(k==='visit'?{k,lang:guideLanguage,src:source()}:k==='time'?{k,ms}:k==='search'?{k,q}:p?{k,p}:{k})
 if(queue.length>=15||['google','naver','booking'].includes(k))flush()
 else if(queue.length===1)timer=setTimeout(flush,1800)
}
const insights={send}
function tick(){
 const now=Date.now()
 if(start&&now>start&&now-start<=65000)send('time','',now-start)
 start=document.hidden?0:now
 flush()
}
function guideTools(){
 if(argsGuide.get('tools')!=='1')return
 const box=document.createElement('form')
 box.style.cssText='display:flex;gap:6px;margin:14px 0;flex-wrap:wrap'
 box.innerHTML='<input type="search" required maxlength="60" aria-label="Search" placeholder="장소 검색 · Search" style="min-width:0;width:52%;font-size:16px"><button>검색</button><button type="button">공유</button><output style="width:100%"></output>'
 const [input,,share]=box.elements,out=box.querySelector('output')
 box.onsubmit=e=>{
  e.preventDefault()
  const q=input.value.trim().toLowerCase()
  if(!q||!places.length)return
  const names=p=>[p.name,p.enName,p.jaName,p.zhHansName,p.zhHantName]
  const hits=places.filter(p=>[...names(p),p.category,p.desc].some(t=>t&&String(t).toLowerCase().includes(q)))
  const safe=places.find(p=>names(p).some(t=>t&&t.toLowerCase()===q))?.name
  insights.send('search','',0,safe||(['hotel','food','cafe','bar','shop','spot','transport','experience','bakery','커피','카페','맛집','고기','공항','coffee','bbq','bus','airport'].includes(q)?q:'기타'))
  out.textContent=hits.length?'':'검색 결과 없음'
  hits.slice(0,10).forEach(p=>{
   const b=document.createElement('button');b.type='button';b.textContent=primaryName(p)
   b.onclick=()=>{dismissIntro();openPlace(p)};out.append(b)
  })
 }
 share.onclick=async()=>{
  const url=location.origin+'/?src=share&tools=1'
  try{if(navigator.share)await navigator.share({url});else await navigator.clipboard.writeText(url)
   insights.send('share');out.textContent='공유 또는 복사 완료'
  }catch{}
 }
 document.querySelector('#introExplore')?.before(box)
}
  function createLanguageSelector() {
    const intro = document.querySelector(".intro-dialog");
    if (!intro) return;
    const label = document.createElement("label");
    label.textContent = "Language / 言語 / 语言 / 語言 / 언어 ";
    label.style.cssText = "display:block;margin:12px auto;font-size:13px;color:#555";
    const select = document.createElement("select");
    select.id = "guideLanguage";
    select.style.cssText = "max-width:100%;padding:8px;border:1px solid #bfb6ab;border-radius:8px;background:#fff;color:#262522";
    const labels = { en: "English", ja: "日本語", zhHans: "简体中文", zhHant: "繁體中文", ko: "한국어" };
    Object.keys(labels).forEach(function (language) {
      const option = document.createElement("option");
      option.value = language;
      option.textContent = labels[language];
      select.appendChild(option);
    });
    select.value = guideLanguage;
    select.addEventListener("change", function () {
      const next = select.value;
      if (!labels[next] || next === guideLanguage) return;
      const url = new URL(window.location.href);
      url.searchParams.set("lang", { zhHans: "zh-CN", zhHant: "zh-TW" }[next] || next);

 window.location.assign(url.href)
 })
 label.appendChild(select)
 intro.insertBefore(label,intro.querySelector('#introExplore')||null)
}
function init(lang){
 guideLanguage=lang
 createLanguageSelector()
 guideTools()
 const note=document.createElement('p')
 note.style.cssText='margin:9px auto;font-size:12px;line-height:1.4;color:#695f56;text-align:center'
 note.textContent=({ko:'가이드 개선을 위해 개인을 식별하지 않는 이용 통계를 집계합니다.',ja:'ガイドの改善のため、個人を特定しない利用統計を集計しています。',zhHans:'为改进指南，我们会汇总不识别个人身份的使用统计数据。',zhHant:'為改善指南，我們會彙整無法識別個人身分的使用統計資料。'})[lang]||'Anonymous usage statistics help us improve this guide.'
 document.querySelector('#introExplore')?.before(note)
 if(disabled)return
 send('visit');start=document.hidden?0:Date.now()
 document.addEventListener('visibilitychange',tick)
 window.addEventListener('pagehide',()=>{tick();start=0})
 window.addEventListener('pageshow',()=>{if(!start&&!document.hidden)start=Date.now()})
 window.addEventListener('storage',e=>{if(['guide-staff','guide-no-stats'].includes(e.key)&&e.newValue){disabled=true;queue=[]}})
 setInterval(tick,60000)
}
window.HOHEAnalytics={init,placeOpen:p=>send('view',p.name),photoOpen:p=>send('photo',p.name),mapOutbound:(p,k)=>send(k,p.name),bookingOutbound:p=>send('booking',p.name)}
})()