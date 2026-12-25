// Calendar dates are inclusive, independent of the visitor's device time zone.
function seoulDay(now = Date.now()){
  return new Date(now + 9 * 3600000).toISOString().slice(0,10);
}
function specialService(place, day = seoulDay()){
  const h=place.hours;
  if(h?.applyClosures){
    const d=new Date(day+"T00:00:00Z");
    const rule=h.monthlyClosed;
    const monthly=rule && rule.weekday===["sun","mon","tue","wed","thu","fri","sat"][d.getUTCDay()] && rule.weeks.includes(Math.ceil(d.getUTCDate()/7));
    if(monthly || h.closedDates?.includes(day)){
      return {active:true,closed:true,message:{ko:"오늘은 휴무입니다.",en:"Closed today.",ja:"本日は休業です。",zhHans:"今日休息。",zhHant:"今日公休。"}};
    }
  }
  const rule = place.specialService;
  if(!rule || day > rule.end) return null;
  const active = day >= rule.start;
  const reserved = !!(active && rule.reservedFrom && day >= rule.reservedFrom);
  return {active, reserved, message:rule.message};
}
function serviceLabel(state,lang){
  if(state.closed)return state.message[lang] || state.message.en;
  const labels = state.reserved
    ? {ko:"오마카세 사전 예약자만",en:"Pre-booked omakase only",ja:"おまかせ事前予約者のみ",zhHans:"仅限已预订主厨套餐的客人",zhHant:"僅限已預訂主廚套餐的客人"}
    : {ko:"임시휴무",en:"Temporarily closed",ja:"臨時休業",zhHans:"暂停营业",zhHant:"暫停營業"};
  return labels[lang] || labels.en;
}
function onSeoulDayChange(refresh){
  let last=seoulDay();
  const check=()=>{
    const next=seoulDay();
    if(next!==last){last=next;refresh()}
  };
  function schedule(){
    const day=86400000;
    setTimeout(()=>{check();schedule()},day-((Date.now()+9*3600000)%day)+50);
  }
  schedule();
  document.addEventListener("visibilitychange",check);
  window.addEventListener("pageshow",check);
}
