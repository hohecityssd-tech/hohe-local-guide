const argsGuide=new URLSearchParams(location.search)
const liveGuide=location.hostname==='hohe-local-guide.vercel.app'
const internalGuide=(()=>{
 try{
  if(argsGuide.get('staff')==='1')localStorage.setItem('guide-staff','1')
  if(argsGuide.get('staff')==='0')localStorage.removeItem('guide-staff')
  return !!localStorage.getItem('guide-staff')||argsGuide.has('test')||argsGuide.has('photoDemo')
 }catch{return argsGuide.has('staff')||argsGuide.has('test')}
})()
const insights=(()=>{
 const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')
 let u,s,last=0,start=0,lang,queue=[],timer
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
  if(!queue.length||!u)return
  const body=JSON.stringify(queue.splice(0,20))
  try{if(navigator.sendBeacon?.('/api/insights',new Blob([body],{type:'application/json'})))return}catch{}
  fetch('/api/insights',{method:'POST',body,headers:{'Content-Type':'application/json'},keepalive:true}).catch(()=>{})
 }
 function send(k,p='',ms=0,q=''){
  if(!u)return
  const now=Date.now()
  if(now-last>=1800000){s=random();last=now;if(k!=='visit')send('visit')}
  last=now
  try{localStorage.setItem('guide-session',JSON.stringify([s,last]))}catch{}
  queue.push({k,p,ms,q,id:random(),s,u,src:source(),lang})
  if(queue.length>=15||k==='naver'||k==='google')flush()
  else if(queue.length===1)timer=setTimeout(flush,1500)
 }
 function enable(language){
  try{if(localStorage.getItem("hohe-guide-analytics-consent-v1")==="denied"&&!localStorage.getItem("hohe-guide-analytics-consent-v2"))return}catch{}
  if(internalGuide||u)return
  lang=language
  const now=Date.now()
  u=random()
  try{
   const [user,until]=JSON.parse(localStorage.getItem('guide-user')||'[]')
   if(until>now)u=user
   else localStorage.setItem('guide-user',JSON.stringify([u,now+30*86400000]))
   const [sid,t]=JSON.parse(localStorage.getItem('guide-session')||'[]')
   if(until>now&&now-t<1800000){s=sid;last=t}
  }catch{}
  send('visit');start=document.hidden?0:now
 }
 function disable(){
  u=s=null;last=start=0;queue=[];clearTimeout(timer)
  try{localStorage.removeItem('guide-user');localStorage.removeItem('guide-session')}catch{}
 }
 function tick(){
  if(!u)return
  const now=Date.now()
  if(start&&now-start>0&&now-start<=65000)send('time','',now-start)
  start=document.hidden?0:now
  flush()
 }
 document.addEventListener('visibilitychange',tick)
 window.addEventListener('pagehide',()=>{tick();start=0})
 window.addEventListener('pageshow',()=>{if(u&&!start&&!document.hidden)start=Date.now()})
 window.addEventListener('storage',e=>{if(e.key==='guide-staff'||e.newValue==='denied')disable()})
 setInterval(tick,60000)
 return {send,enable,disable}
})()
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
/* HOHE CITY LOCAL GUIDE — GA4 event tracking.
 * Google Analytics only loads after a visitor explicitly allows usage analytics.
 * The map works normally when tracking is disabled or declined.
 */
(function () {
  "use strict";

  // HOHE CITY LOCAL GUIDE GA4 web stream Measurement ID.
  const GA4_MEASUREMENT_ID = "G-TML12HSGK4";
  const CONSENT_KEY = !liveGuide ? "guide-preview-consent-v2" : "hohe-guide-analytics-consent-v2";
  const TRACKING_READY = /^G-[A-Z0-9]+$/.test(GA4_MEASUREMENT_ID);
  const COPY = {
    en: {
      title: "Help improve this guide",
      text: "May we use Google Analytics to understand map visits and which places are opened? We do not send booking details or precise GPS coordinates.",
      yes: "Allow analytics", no: "No thanks",
      settings: "Analytics preferences", privacy: "Google privacy information"
    },
    ja: {
      title: "ガイドの改善にご協力ください",
      text: "地図の閲覧数やスポットの表示回数を確認するため、Google Analytics の利用を許可しますか？予約情報や正確なGPS位置は送信しません。",
      yes: "許可する", no: "許可しない",
      settings: "アクセス解析の設定", privacy: "Google のプライバシー情報"
    },
    zhHans: {
      title: "帮助我们改进指南",
      text: "是否允许使用 Google Analytics 统计地图访问次数和地点查看次数？我们不会发送预订信息或精确的 GPS 位置。",
      yes: "允许统计", no: "暂不允许",
      settings: "数据分析设置", privacy: "Google 隐私信息"
    },
    zhHant: {
      title: "協助我們改進指南",
      text: "是否允許使用 Google Analytics 統計地圖造訪次數和地點瀏覽次數？我們不會傳送訂房資訊或精確的 GPS 位置。",
      yes: "允許統計", no: "暫不允許",
      settings: "數據分析設定", privacy: "Google 隱私資訊"
    },
    ko: {
      title: "로컬 가이드 개선에 도움을 주세요",
      text: "지도 방문 및 장소 조회 통계를 위해 Google Analytics 사용에 동의하시나요? 예약 정보나 정확한 GPS 위치는 전송하지 않습니다.",
      yes: "분석 허용", no: "허용하지 않음",
      settings: "분석 설정", privacy: "Google 개인정보 안내"
    }
  };

  let guideLanguage = "en";
  let active = false;
  let tagLoaded = false;
  let banner = null;
  let initialized = false;
  const LANGUAGE_GROUPS = { en: "EN", ja: "JP", zhHans: "CN", zhHant: "CN", ko: "KR" };

  function getChoice() {
    try { return window.localStorage.getItem(CONSENT_KEY); }
    catch (_) { return null; }
  }

  function saveChoice(choice) {
    try { window.localStorage.setItem(CONSENT_KEY, choice); }
    catch (_) { /* Private mode can block storage. Consent still applies to this page. */ }
  }

  function cleanPageLocation() {
    // Do not send QR query strings or arbitrary URL parameters to Analytics.
    return window.location.origin + window.location.pathname;
  }

  function startAnalytics() {
    insights.enable(guideLanguage)
    if (!liveGuide||internalGuide||!TRACKING_READY || active) return;
    window["ga-disable-" + GA4_MEASUREMENT_ID] = false;
    active = true;
    if (tagLoaded) {
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", { analytics_storage: "granted" });
      }
      return;
    }
    tagLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA4_MEASUREMENT_ID, {
      send_page_view: false,
      page_location: cleanPageLocation(),
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(GA4_MEASUREMENT_ID);
    document.head.appendChild(tag);

    const query = new URLSearchParams(window.location.search);
    const entryChannel = query.get("src") === "qr" || query.get("utm_source") === "hotel_qr"
      ? "hotel_qr" : "unspecified";
    track("page_view", {
      page_title: "HOHE CITY LOCAL GUIDE",
      page_location: cleanPageLocation(),
      entry_channel: entryChannel
    });
    track("guide_language_view");
  }

  function track(eventName, params) {
    const event={guide_place_view:'view',guide_photo_open:'photo',guide_booking_outbound:'booking',guide_map_outbound:params?.map_provider}[eventName]
    if(event)insights.send(event,params?.place_name)
    if (!active || typeof window.gtag !== "function") return;
    window.gtag("event", eventName, Object.assign({
      guide_language: guideLanguage,
      guide_language_group: LANGUAGE_GROUPS[guideLanguage]
    }, params || {}));
  }

  function placeParams(place) {
    if (!place) return {};
    const address = String(place.address || "");
    const district = address.match(/(?:^|\s)([가-힣]+구)(?=\s|$)/);
    const area = typeof place.area === "string" && place.area.trim()
      ? place.area.trim() : (district ? district[1] : "unknown");
    return {
      place_name: String(place.name || "unknown").slice(0, 100),
      place_category: String(place.category || "unknown").slice(0, 40),
      place_area: area.slice(0, 60)
    };
  }

  function closeBanner() {
    if (banner) {
      banner.remove();
      banner = null;
    }
  }

  function setConsent(allow) {
    if(!allow)insights.disable();
    saveChoice(allow ? "granted" : "denied");
    closeBanner();
    if (allow) {
      startAnalytics();
    } else if (active) {
      active = false;
      window["ga-disable-" + GA4_MEASUREMENT_ID] = true;
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", { analytics_storage: "denied" });
      }
    }
  }

  function showConsent() {
    if (!TRACKING_READY || banner) return;
    const copy = COPY[guideLanguage] || COPY.en;
    banner = document.createElement("section");
    banner.className = "hohe-analytics-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", copy.title);

    const title = document.createElement("strong");
    title.textContent = copy.title;
    const text = document.createElement("p");
    text.textContent = (liveGuide?copy.text+" ":"")+({ko:'지도 이용 분석에 동의하시나요? 30일 임의 브라우저 ID로 재방문, 조회, 클릭, 분류된 검색어, 공유, 이용 시간, 국가·기기·언어·유입을 측정합니다. 설정에서 철회할 수 있습니다.',ja:'地図の利用分析（30日間のランダムID、再訪、閲覧、検索分類、共有、時間、国・端末・言語・流入元）を許可しますか？設定で撤回できます。',zhHans:'允许分析地图使用情况吗？使用30天随机标识统计回访、浏览、点击、搜索分类、分享、时长、国家、设备、语言和来源。可在设置中撤回。',zhHant:'允許分析地圖使用情況嗎？使用30天隨機識別碼統計回訪、瀏覽、點擊、搜尋分類、分享、時長、國家、裝置、語言和來源。可在設定中撤回。'}[guideLanguage]||'Allow guide analytics? A random 30-day browser ID measures returns, views, clicks, search categories, shares, time, country, device, language and source. Withdraw in settings.');
    const link = document.createElement("a");
    link.href = "https://policies.google.com/privacy";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = copy.privacy;

    const actions = document.createElement("div");
    actions.className = "hohe-analytics-actions";
    const decline = document.createElement("button");
    decline.type = "button";
    decline.textContent = copy.no;
    decline.addEventListener("click", function () { setConsent(false); });
    const accept = document.createElement("button");
    accept.type = "button";
    accept.className = "hohe-analytics-accept";
    accept.textContent = copy.yes;
    accept.addEventListener("click", function () { setConsent(true); });
    actions.append(decline, accept);
    banner.append(title, text, link, actions);
    document.body.appendChild(banner);
  }

  function createSettingsLink() {
    const intro = document.querySelector(".intro-dialog");
    if (!intro || intro.querySelector(".hohe-analytics-settings")) return;
    const copy = COPY[guideLanguage] || COPY.en;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hohe-analytics-settings";
    button.textContent = copy.settings;
    button.addEventListener("click", function () { showConsent(); });
    const explore = intro.querySelector("#introExplore");
    intro.insertBefore(button, explore || null);
  }

  function init(language) {
    if (initialized) return;
    initialized = true;
    guideLanguage = COPY[language] ? language : "en";
    createLanguageSelector();guideTools();
    if (!TRACKING_READY) return;
    const style = document.createElement("style");
    style.textContent = [
      ".hohe-analytics-banner{position:fixed;left:12px;right:12px;bottom:12px;z-index:100;",
      "max-width:520px;margin:0 auto;background:#fffdf9;color:#262522;",
      "box-shadow:0 8px 32px #0003;border:1px solid #e5ded3;border-radius:12px;",
      "padding:16px;font:13px/1.55 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;}",
      ".hohe-analytics-banner strong{display:block;font-size:14px;margin-bottom:5px;}",
      ".hohe-analytics-banner p{margin:0 0 7px;}",
      ".hohe-analytics-banner a{color:#6b5441;text-decoration:underline;font-size:12px;}",
      ".hohe-analytics-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px;}",
      ".hohe-analytics-actions button{border:1px solid #bfb6ab;background:#fff;padding:8px 12px;",
      "border-radius:8px;cursor:pointer;color:#2a1a0e;}",
      ".hohe-analytics-actions .hohe-analytics-accept{background:#2a1a0e;color:#fff;border-color:#2a1a0e;}",
      ".hohe-analytics-settings{display:block;margin:12px auto 0;padding:4px;",
      "background:transparent;border:0;color:#77736c;text-decoration:underline;",
      "font-size:12px;cursor:pointer;}"
    ].join("");
    document.head.appendChild(style);

    createSettingsLink();
    try{if(liveGuide&&!getChoice()&&localStorage.getItem("hohe-guide-analytics-consent-v1")==="denied")saveChoice("denied")}catch{}
    if (getChoice() === "granted") startAnalytics();
    else if (getChoice() !== "denied") showConsent();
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
      if (!LANGUAGE_GROUPS[next] || next === guideLanguage) return;
      const url = new URL(window.location.href);
      url.searchParams.set("lang", { zhHans: "zh-CN", zhHant: "zh-TW" }[next] || next);
      let navigated = false;
      function navigate() {
        if (navigated) return;
        navigated = true;
        window.location.assign(url.href);
      }
      if (!active) { navigate(); return; }
      select.disabled = true;
      // A blocked tag must never prevent the visitor from changing language.
      window.setTimeout(navigate, 500);
      track("guide_language_change", {
        previous_guide_language: guideLanguage,
        guide_language: next,
        guide_language_group: LANGUAGE_GROUPS[next],
        event_callback: navigate,
        event_timeout: 500
      });
    });
    label.appendChild(select);
    intro.insertBefore(label, intro.querySelector("#introExplore") || null);
  }

  window.HOHEAnalytics = {
    init: init,
    placeOpen: function (place) { track("guide_place_view", placeParams(place)); },
    photoOpen: function (place) { track("guide_photo_open", placeParams(place)); },
    mapOutbound: function (place, provider) {
      track("guide_map_outbound", Object.assign(placeParams(place), {
        map_provider: provider
      }));
    },
    bookingOutbound: function (place) { track("guide_booking_outbound", placeParams(place)); }
  };
}());
