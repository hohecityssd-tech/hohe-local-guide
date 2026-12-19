// Categories are independent of the marker icon. Keep the canonical places.json names here.
const guideFilterTags = {
  coffee: ["갗bar","오모 브런치 바","SOJI BREAD&COFFEE","힐즈앤유로파"],
  // Curated specialty brewing, not every cafe selling a filter coffee.
  drip: ["엔드롱","헤베커피","로우키 성수점","폰트 용산점","언페이지"],
  bbq: ["꿉당 성수점","은주정","신솔돈","육전식당 신설동본점","동신곱창 신설동본점","미옥숯불구이","오팔식당 신설역점","달맞이광장바베큐 본점","금돼지식당","우육미"],
  noodles: ["서령 본점","효제루","깡통만두","오레노 라멘 본점","교다이야","진주회관","재벌국수","육전제면소","필동면옥","우래옥","명동교자 본점","삼청동수제비","고사리 익스프레스 신당","정면","큰손분식당"],
  soup: ["무교동 북어국집","애성회관","영춘옥","철철복집","은주정","계림","동우설렁탕 본점","비양지식당","어머니대성집","오팔식당 신설역점","안목 성수","소문난성수감자탕","오일제","능동미나리 신용산점","계월","안암","할매집","광화문국밥","옥천옥"],
  street: ["유자유김치떡볶이 본점","나그네파전","마복림할머니집","원조순희네빈대떡","큰손분식당","고른햇살","이공김밥 안암본점"],
  seafood: ["무교동 북어국집","충무집","효제루","철철복집","회현식당","나정순할매쭈꾸미","용두동 쭈꾸미 본점","진작다이닝 성수점"],
  world: ["세스크 멘슬","다로베 서울숲점","효제루","홍연","오레노 라멘 본점","교다이야","회현식당","헤키","백소정 안암본점","트라타 고대본점","프로마치 안암점","킹수제만두","오모 브런치 바","루루피피글루글루","뇨끼룸","진작다이닝 성수점","로코스비비큐 경리단길본점","바토스","쌤쌤쌤 용산점","맷돌","호라파","나마스테 동묘점"],
  classics: ["호반","서령 본점","무교동 북어국집","충무집","애성회관","꿉당 성수점","깡통만두","영춘옥","철철복집","진주회관","부촌육회","은주정","계림","유자유김치떡볶이 본점","동우설렁탕 본점","비양지식당","삼성통닭 본점","나그네파전","어머니대성집","신솔돈","육전식당 신설동본점","비비밀","나정순할매쭈꾸미","오팔식당 신설역점","용두동 쭈꾸미 본점","소문난성수감자탕","필동면옥","우래옥","마복림할머니집","명동교자 본점","원조순희네빈대떡","삼청동수제비","금돼지식당","할매집","광화문국밥","원할머니보쌈족발 본점","이공김밥 안암본점","옥천옥"],
  solo: ["서령 본점","무교동 북어국집","애성회관","효제루","깡통만두","영춘옥","오레노 라멘 본점","교다이야","회현식당","진주회관","부촌육회","헤키","동우설렁탕 본점","백소정 안암본점","트라타 고대본점","프로마치 안암점","어머니대성집","킹수제만두","비비밀","재벌국수","육전제면소","안목 성수","소문난성수감자탕","필동면옥","명동교자 본점","고사리 익스프레스 신당","오일제","계월","정면","안암","광화문국밥","고른햇살","이공김밥 안암본점","나마스테 동묘점","옥천옥"],
  // Based on the guide's regular service windows. These are not open-now filters.
  breakfast: ["무교동 북어국집","영춘옥","어머니대성집","소문난성수감자탕","마복림할머니집","오일제","능동미나리 신용산점","고른햇살","이공김밥 안암본점","옥천옥"],
  late: ["세스크 멘슬","꿉당 성수점","영춘옥","유자유김치떡볶이 본점","삼성통닭 본점","나그네파전","어머니대성집","미옥숯불구이","소문난성수감자탕","달맞이광장바베큐 본점","금돼지식당"],
  guides: ["호반","세스크 멘슬","다로베 서울숲점","서령 본점","무교동 북어국집","충무집","깡통만두","영춘옥","홍연","철철복집","오레노 라멘 본점","교다이야","회현식당","진주회관","부촌육회","계림","우래옥","필동면옥","안암","금돼지식당","고사리 익스프레스 신당","할매집","호라파","명동교자 본점","정면","계월","삼청동수제비","오일제","광화문국밥","원할머니보쌈족발 본점","나마스테 동묘점"]
};

const guideLabels = {
  all:["All","전체","すべて","全部","全部"],
  food:["Food","음식","グルメ","美食","美食"],
  coffee:["Coffee","커피","カフェ","咖啡","咖啡"],
  picks:["Picks","엄선","厳選","精选","精選"],
  filter:["Filter","필터","絞り込み","筛选","篩選"],
  category:["Category","카테고리","カテゴリー","类别","類別"],
  bakery:["Bakery","빵집","ベーカリー","面包店","麵包店"],
  bar:["Bar","바","バー","酒吧","酒吧"],
  shop:["Shopping","쇼핑","買い物","购物","購物"],
  spot:["Explore","관광·산책","観光・散策","景点与散步","景點與散步"],
  experience:["Experiences","체험","体験","体验","體驗"],
  transport:["Transport","교통","交通","交通","交通"],
  hotel:["Hotel","호텔","ホテル","酒店","飯店"],
  menus:["Menu · Match any","메뉴 · 하나라도 해당","メニュー（いずれか）","菜品 · 符合任一项","餐點 · 符合任一項"],
  bbq:["Korean BBQ","한국식 고기구이","韓国焼肉","韩式烤肉","韓式烤肉"],
  noodles:["Noodles","면요리","麺料理","面食","麵食"],
  soup:["Soup & Stew","국밥·탕·찌개","スープ・鍋","汤饭和炖锅","湯飯和鍋物"],
  street:["Street Food","분식·길거리 음식","屋台グルメ・軽食","街头小吃","街頭小吃"],
  seafood:["Seafood","해산물","海鮮","海鲜","海鮮"],
  world:["International","세계음식","各国料理","各国料理","各國料理"],
  needs:["Preferences · Match all","조건 · 모두 해당","条件（すべて満たす）","偏好 · 符合所有条件","偏好 · 符合所有條件"],
  classics:["Korean Must-Try","한국 대표 음식","韓国の定番","韩国必吃","韓國必吃"],
  solo:["Solo Dining","혼밥","ひとりごはん","一人食","一人用餐"],
  breakfast:["Breakfast","아침 식사","朝食","早餐","早餐"],
  late:["Late Night","늦은 식사","夜食","夜宵","宵夜"],
  guides:["Michelin or Blue Ribbon","미쉐린 또는 블루리본","ミシュラン・ブルーリボン","米其林或蓝丝带","米其林或藍絲帶"],
  drip:["Specialty & Pour Over","스페셜티·핸드드립","スペシャルティ・ハンドドリップ","精品手冲咖啡","精品手沖咖啡"],
  note:["Check hours for your visit. Days and last orders vary.","요일별 영업시간과 마지막 주문 시간은 매장별로 확인해 주세요.","曜日別の営業時間とラストオーダーをご確認ください。","请查看当天营业时间和最后点餐时间。","請查看當天營業時間和最後點餐時間。"],
  reset:["Reset","초기화","リセット","重置","重設"],
  show:["Show #","#곳 보기","#件を表示","查看 # 个地点","查看 # 個地點"],
  none:["No matches · Try fewer filters","결과 없음 · 조건을 줄여 보세요","該当なし・条件を減らしてください","没有结果，请减少条件","沒有結果，請減少條件"],
  close:["Close","닫기","閉じる","关闭","關閉"]
};

function initGuideFilters({map, places, markers, locale, hasHotelPick, hotelPickLabel, closeSheet, categoryIcon}){
  const lang = ["en","ko","ja","zhHans","zhHant"].indexOf(locale);
  const label = key => guideLabels[key][lang] || guideLabels[key][0];
  const byId = id => document.getElementById(id);
  const nav = byId("quickFilters"), summary = byId("filterSummary");
  const dialog = byId("filterDialog"), body = byId("filterBody");
  const more = byId("filterBtn"), apply = byId("filterApply");
  const categories = ["all","food","coffee","picks","bakery","bar","shop","spot","experience","transport","hotel"];
  const menus = ["bbq","noodles","soup","street","seafood","world"];
  const needs = ["classics","solo","breakfast","late","guides"];
  const fresh = (mode="all") => ({mode, tags:[]});
  const tagged = (p,key) => guideFilterTags[key].includes(p.name);
  let active = fresh(), draft;
  function results({mode,tags}){
    const choices = tags.filter(key=>menus.includes(key));
    const required = tags.filter(key=>needs.includes(key));
    return places.filter(p=>{
      if(mode==="all") return true;
      if(mode==="picks") return hasHotelPick(p);
      if(mode==="coffee") return (p.category==="cafe" || tagged(p,"coffee")) &&
        (!tags.includes("drip") || tagged(p,"drip"));
      if(p.category!==mode) return false;
      if(mode!=="food") return true;
      return (!choices.length || choices.some(key=>tagged(p,key))) &&
        required.every(key=>tagged(p,key));
    });
  }

  // Only zoom out when all matches lie outside the usable map area.
  function revealNearest(matches){
    const rect=map.getContainer().getBoundingClientRect();
    const w=rect.width, h=rect.height;
    const top=22;
    const bottom=h-50, left=24, right=w-24;
    const controls=byId("aboutBtn").getBoundingClientRect();
    const center=map.getCenter();
    let nearest, shortest=Infinity;
    for(const p of matches){
      const point=[p.lng,p.lat];
      const {x,y}=map.project(point);
      const covered=x>controls.left-rect.left-20 && y>controls.top-rect.top-20;
      if(x>=left && x<=right && y>=top && y<=bottom && !covered) return;
      // Web Mercator screen distances approximate ground distances at city scale.
      const d=Math.hypot(x-w/2,y-h/2);
      if(d<shortest){shortest=d;nearest=point}
    }
    if(!nearest) return;
    const {x,y}=map.project(nearest);
    const scale=Math.max(1.1,Math.abs(x-w/2)/Math.max(1,w/2-44),
      Math.abs(y-h/2)/Math.max(1,h/2-Math.max(top+4,h-(controls.top-rect.top)+24)));
    const zoom=map.getZoom()-Math.log2(scale);
    const duration=matchMedia("(prefers-reduced-motion: reduce)").matches?0:420;
    if(zoom<map.getMinZoom() || h<260 || scale>32){
      map.easeTo({center:nearest,zoom:Math.min(map.getZoom(),14),duration});
    }else{
      map.easeTo({center,zoom,duration});
    }
  }
  function commit(next){
    closeSheet();
    active=next;
    const matches=results(active), shown=new Set(matches);
    for(const [p,el] of markers) el.classList.toggle("filtered-out",!shown.has(p));
    const {mode,tags}=active;
    for(const button of nav.querySelectorAll("[data-mode]")){
      button.setAttribute("aria-pressed",String(button.dataset.mode===mode));
    }
    more.classList.toggle("is-filtered",!!tags.length || !nav.querySelector('[data-mode="'+mode+'"]'));
    summary.hidden=mode==="all";
    const title=mode==="picks"?hotelPickLabel:label(mode);
    const details=tags.map(label);
    summary.textContent=[title,...details,matches.length].join(" · ");
    summary.title=summary.textContent;

    if(mode!=="all") revealNearest(matches);
  }
  function updateDraft(){
    for(const btn of body.querySelectorAll("button")){
      const key=btn.dataset.key;
      const selected=key===draft.mode || draft.tags.includes(key);
      btn.setAttribute("aria-pressed",String(selected));
    }
    const count=results(draft).length;
    apply.textContent=count?label("show").replace("#",count):label("none");
    apply.disabled=!count;
    const note=byId("filterHours");
    if(note) note.hidden=!draft.tags.some(key=>key==="breakfast" || key==="late");
  }
  function group(title,keys,category=false){
    const section=document.createElement("section");
    const heading=document.createElement("h3");
    heading.textContent=label(title);
    const row=document.createElement("div");
    for(const key of keys){
      const btn=document.createElement("button");
      btn.type="button";
      btn.dataset.key=key;
      btn.textContent=key==="picks"?hotelPickLabel:label(key);
      btn.onclick=()=>{
        if(category){
          if(draft.mode===key) return;
          draft=fresh(key);
          renderOptions();
          body.querySelector('[data-key="'+key+'"]').focus({preventScroll:true});
        }else{
          draft.tags=draft.tags.includes(key)?draft.tags.filter(k=>k!==key):[...draft.tags,key];
          updateDraft();
        }
      };
      row.append(btn);
    }
    section.append(heading,row);
    body.append(section);
  }
  function renderOptions(){
    body.replaceChildren();
    group("category",categories,true);
    if(draft.mode==="food"){
      group("menus",menus);
      group("needs",needs);
      const note=document.createElement("p");
      note.id="filterHours";
      note.textContent=label("note");
      body.append(note);
    }
    if(draft.mode==="coffee") group("coffee",["drip"]);
    updateDraft();
  }
  nav.setAttribute("aria-label",label("filter"));
  const icons=['<svg viewBox="0 0 24 24"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15"/></svg>',categoryIcon("food"),categoryIcon("cafe"),'<svg viewBox="0 0 24 24"><path d="M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z"/></svg>'];
  nav.querySelectorAll("[data-mode]").forEach((button,i)=>{
    const mode=button.dataset.mode;
    button.textContent=label(mode);
    button.insertAdjacentHTML("afterbegin",icons[i]);
    button.firstElementChild.setAttribute("aria-hidden","true");
    button.setAttribute("aria-pressed",String(mode==="all"));
    if(mode==="picks") button.title=hotelPickLabel;
    button.onclick=()=>commit(fresh(mode));
  });
  nav.hidden=false;
  more.querySelector("span").textContent=label("filter");
  byId("filterTitle").textContent=label("filter");
  byId("filterClose").setAttribute("aria-label",label("close"));
  byId("filterClose").onclick=()=>dialog.close();
  byId("filterReset").textContent=label("reset");
  byId("filterReset").onclick=()=>{draft=fresh();renderOptions();body.scrollTop=0};
  more.onclick=()=>{
    closeSheet();
    draft={mode:active.mode,tags:[...active.tags]};
    renderOptions();
    dialog.showModal();
    body.scrollTop=0;
  };
  apply.onclick=()=>{dialog.close();commit(draft)};
  dialog.onclick=event=>{
    if(event.target!==dialog) return;
    const box=dialog.getBoundingClientRect();
    if(event.clientY<box.top || event.clientY>box.bottom || event.clientX<box.left || event.clientX>box.right) dialog.close();
  };
}
