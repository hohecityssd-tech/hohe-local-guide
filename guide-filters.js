// Categories are independent of the marker icon. Keep the canonical places.json names here.
const guideFilterTags = {
  // Explicitly listed Korean dishes only. Do not infer a cuisine from missing tags.
  kr: ["신솔돈","재벌국수","육전식당 신설동본점","비비밀","육전제면소","나정순할매쭈꾸미","동신곱창 신설동본점","미옥숯불구이","오팔식당 신설역점","용두동 쭈꾸미 본점","안목 성수","소문난성수감자탕","달맞이광장바베큐 본점","필동면옥","우래옥","마복림할머니집","명동교자 본점","원조순희네빈대떡","삼청동수제비","금돼지식당","오일제","능동미나리 신용산점","계월","안암","할매집","광화문국밥","큰손분식당","고른햇살","이공김밥 안암본점","원할머니보쌈족발 본점","옥천옥","유자유김치떡볶이 본점","동우설렁탕 본점","비양지식당","삼성통닭 본점","나그네파전","어머니대성집","호반","서령 본점","무교동 북어국집","충무집","애성회관","꿉당 성수점","깡통만두","영춘옥","철철복집","진주회관","부촌육회","은주정","계림","하동관 명동본점","양미옥 남대문점","옥동식 합정","청진옥","산촌 인사동","큰기와집","을지면옥","연해장","대화정 진짜해장국","사랑방칼국수","묵정","발우공양"],
  hot: ["나정순할매쭈꾸미","용두동 쭈꾸미 본점","마복림할머니집","정면","유자유김치떡볶이 본점","비양지식당","효제루","철철복집","은주정","계림","킹수제만두","오레노 라멘 본점"],
  mild: ["육전제면소","안목 성수","필동면옥","우래옥","오일제","계월","광화문국밥","옥천옥","동우설렁탕 본점","서령 본점","무교동 북어국집","애성회관","영춘옥","철철복집","교다이야","진주회관","정면","오레노 라멘 본점"],
  groupMeal: ["신솔돈","육전식당 신설동본점","나정순할매쭈꾸미","동신곱창 신설동본점","미옥숯불구이","오팔식당 신설역점","용두동 쭈꾸미 본점","소문난성수감자탕","로코스비비큐 경리단길본점","달맞이광장바베큐 본점","마복림할머니집","바토스","금돼지식당","할매집","우육미","원할머니보쌈족발 본점","삼성통닭 본점","나그네파전","다로베 서울숲점","꿉당 성수점","홍연","은주정","계림"],
  drinks: ["신솔돈","육전식당 신설동본점","나정순할매쭈꾸미","동신곱창 신설동본점","미옥숯불구이","용두동 쭈꾸미 본점","루루피피글루글루","로코스비비큐 경리단길본점","바토스","원조순희네빈대떡","금돼지식당","할매집","원할머니보쌈족발 본점","삼성통닭 본점","나그네파전","호반","세스크 멘슬","충무집","꿉당 성수점","부촌육회"],
  light: ["재벌국수","오모 브런치 바","원조순희네빈대떡","큰손분식당","고른햇살","이공김밥 안암본점","킹수제만두","트라타 고대본점","프로마치 안암점"],
  world: ["바토스","맷돌","호라파","나마스테 동묘점","트라타 고대본점"],
  west: ["오모 브런치 바","루루피피글루글루","뇨끼룸","로코스비비큐 경리단길본점","쌤쌤쌤 용산점","프로마치 안암점","세스크 멘슬","다로베 서울숲점"],
  cn: ["킹수제만두","효제루","홍연"],
  jp: ["진작다이닝 성수점","백소정 안암본점","오레노 라멘 본점","교다이야","회현식당","헤키"],
  offal: ["동신곱창 신설동본점","호반","부촌육회","능동미나리 신용산점"],
  pork: ["할매집","원할머니보쌈족발 본점"],
  chicken: ["계월","삼성통닭 본점","계림","달맞이광장바베큐 본점"],
  rice: ["비비밀","진작다이닝 성수점","오일제","회현식당","부촌육회","능동미나리 신용산점","킹수제만두"],
  stew: ["오팔식당 신설역점","비양지식당","은주정","계림"],
  soup: ["안목 성수","소문난성수감자탕","오일제","능동미나리 신용산점","계월","안암","할매집","광화문국밥","옥천옥","동우설렁탕 본점","어머니대성집","무교동 북어국집","애성회관","영춘옥","철철복집"],
  dessert: ["아후아","하우스오브 비닐","포어 플랜","더 스팟 패뷸러스","낙원역","힐즈앤유로파","결","피어커피 스타필드애비뉴 그랑서울점","태극당"],
  tea: [], cafeBar: ["갗bar","힐즈앤유로파"],
  temple: [], veg: ["고사리 익스프레스 신당","나마스테 동묘점"], reserve: [], course: ["맷돌"],
  coffee: ["태극당","심세정 신당","갗bar","오모 브런치 바","SOJI BREAD&COFFEE","힐즈앤유로파"],
  // Curated specialty brewing, not every cafe selling a filter coffee.
  drip: ["엔드롱","헤베커피","로우키 성수점","폰트 용산점","언페이지"],
  bbq: ["꿉당 성수점","은주정","신솔돈","육전식당 신설동본점","동신곱창 신설동본점","미옥숯불구이","오팔식당 신설역점","달맞이광장바베큐 본점","금돼지식당","우육미"],
  noodles: ["서령 본점","효제루","깡통만두","오레노 라멘 본점","교다이야","진주회관","재벌국수","육전제면소","필동면옥","우래옥","명동교자 본점","삼청동수제비","고사리 익스프레스 신당","정면","큰손분식당"],
  street: ["유자유김치떡볶이 본점","나그네파전","마복림할머니집","원조순희네빈대떡","큰손분식당","고른햇살","이공김밥 안암본점"],
  seafood: ["무교동 북어국집","충무집","효제루","철철복집","회현식당","나정순할매쭈꾸미","용두동 쭈꾸미 본점","진작다이닝 성수점"],
  classics: ["호반","서령 본점","무교동 북어국집","충무집","애성회관","꿉당 성수점","깡통만두","영춘옥","철철복집","진주회관","부촌육회","은주정","계림","유자유김치떡볶이 본점","동우설렁탕 본점","비양지식당","삼성통닭 본점","나그네파전","어머니대성집","신솔돈","육전식당 신설동본점","비비밀","나정순할매쭈꾸미","오팔식당 신설역점","용두동 쭈꾸미 본점","소문난성수감자탕","필동면옥","우래옥","마복림할머니집","명동교자 본점","원조순희네빈대떡","삼청동수제비","금돼지식당","할매집","광화문국밥","원할머니보쌈족발 본점","이공김밥 안암본점","옥천옥"],
  // Require a single main available to one diner, without a two-portion minimum.
  solo: ["큰손분식당","서령 본점","무교동 북어국집","애성회관","효제루","영춘옥","오레노 라멘 본점","교다이야","진주회관","부촌육회","헤키","동우설렁탕 본점","백소정 안암본점","트라타 고대본점","프로마치 안암점","어머니대성집","킹수제만두","비비밀","재벌국수","육전제면소","안목 성수","소문난성수감자탕","필동면옥","명동교자 본점","고사리 익스프레스 신당","오일제","계월","정면","안암","광화문국밥","고른햇살","이공김밥 안암본점","나마스테 동묘점","옥천옥"],
  // Regular service by 09:00 or food orders after 22:00. Not live availability.
  breakfast: ["무교동 북어국집","영춘옥","어머니대성집","소문난성수감자탕","마복림할머니집","고른햇살","옥천옥"],
  late: ["꿉당 성수점","영춘옥","유자유김치떡볶이 본점","삼성통닭 본점","어머니대성집","미옥숯불구이","소문난성수감자탕","달맞이광장바베큐 본점","금돼지식당"],
  guides: ["호반","세스크 멘슬","다로베 서울숲점","서령 본점","무교동 북어국집","충무집","깡통만두","영춘옥","홍연","철철복집","오레노 라멘 본점","교다이야","회현식당","진주회관","부촌육회","계림","우래옥","필동면옥","안암","금돼지식당","고사리 익스프레스 신당","할매집","호라파","명동교자 본점","정면","계월","삼청동수제비","오일제","광화문국밥","원할머니보쌈족발 본점","나마스테 동묘점"]
};

const guideLabels = {
  titleFood:["Restaurant filters","식당 필터","飲食店の絞り込み","餐厅筛选","餐廳篩選"],
  less:["Less","접기","閉じる","收起","收合"],
  expand:["More","더보기","もっと見る","更多","更多"],
  taste:["Food preferences","음식 취향","味の好み","口味偏好","口味偏好"],
  features:["Highlights","식당 특징","お店の特徴","餐厅特色","餐廳特色"],
  occasion:["What kind of meal?","어떤 식사를 원하세요?","どんな食事にしますか？","想怎么吃？","想怎麼吃？"],
  hot:["Spicy options","매운 메뉴","辛い料理あり","有辣菜","有辣菜"],
  mild:["Mild options","맵지 않은 메뉴","辛くない料理あり","有不辣的菜","有不辣的菜"],
  groupMeal:["Group dining","여럿이 함께","グループで","多人聚餐","多人聚餐"],
  drinks:["With drinks","술과 함께","お酒と一緒に","小酌配餐","小酌配餐"],
  light:["Light bite","가벼운 한 끼","軽めの食事","简餐","輕食"],
  world:["Other cuisines","기타 세계음식","その他の各国料理","其他各国料理","其他各國料理"],
  west:["Western","양식","洋食","西餐","西餐"],
  cn:["Chinese","중식","中華料理","中餐","中式"],
  jp:["Japanese","일식","日本料理","日料","日式"],
  offal:["Raw beef, sundae & offal","육회·순대·내장","ユッケ・スンデ・ホルモン","生拌牛肉、血肠和内脏","生拌牛肉、血腸和內臟"],
  pork:["Jokbal & bossam","족발·보쌈","豚足・ポッサム","猪蹄和包肉","豬腳和包肉"],
  chicken:["Chicken","치킨·닭요리","鶏料理","鸡肉料理","雞肉料理"],
  rice:["Rice & set meals","밥·정식","ご飯・定食","米饭和套餐","米飯和套餐"],
  stew:["Stews & hot pots","찌개·전골","チゲ・鍋","炖菜和火锅","燉菜和火鍋"],
  soup:["Soups","국밥·탕","スープ・クッパ","汤饭","湯飯"],
  all:["All","전체","すべて","全部","全部"],
  food:["Food","음식","グルメ","美食","美食"],
  coffee:["Cafés","카페","カフェ","咖啡馆","咖啡館"],
  dessert:["Dessert","디저트","デザート","甜品","甜點"],
  tea:["Tea houses","차 전문점","茶専門店","茶馆","茶館"],
  cafeBar:["Café & bar","카페 & 바","カフェ＆バー","咖啡兼酒吧","咖啡兼酒吧"],
  temple:["Temple food","사찰음식","精進料理","寺院料理","寺院料理"],
  veg:["Vegetarian options","채식 메뉴","ベジタリアン対応メニュー","素食选项","素食選項"],
  visit:["Booking & orders","예약·주문 조건","予約・注文条件","预约与点单","預約與點餐"],
  advance:["Booking required","예약 필수","要予約","须预约","須預約"],
  conditional:["Some bookings required","일부 예약 필수","一部要予約","部分须预约","部分須預約"],
  courseOnly:["Course only","코스 전용","コースのみ","仅套餐","僅套餐"],
  alcohol:["Alcohol conditions","주류 주문 조건","酒類の注文条件","酒类要求","酒類要求"],
  beverage:["Drink conditions","음료 주문 조건","ドリンク注文条件","饮品要求","飲品要求"],
  reserve:["Booking advised","예약 권장","予約推奨","建议预约","建議預約"],
  course:["Set courses","코스 요리","コース料理","套餐料理","套餐料理"],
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
  cuisines:["Cuisine · Match any","음식 종류 · 하나라도 해당","料理の種類（いずれか）","菜系 · 符合任一项","菜系 · 符合任一項"],
  kr:["Korean","한식","韓国料理","韩餐","韓式"],
  menus:["Menu · Match any","메뉴 · 하나라도 해당","メニュー（いずれか）","菜品 · 符合任一项","餐點 · 符合任一項"],
  bbq:["Korean BBQ","한국식 고기구이","韓国焼肉","韩式烤肉","韓式烤肉"],
  noodles:["Noodles","면요리","麺料理","面食","麵食"],
  street:["Street Food","분식·길거리 음식","屋台グルメ・軽食","街头小吃","街頭小吃"],
  seafood:["Seafood","해산물","海鮮","海鲜","海鮮"],
  needs:["Preferences · Match all","조건 · 모두 해당","条件（すべて満たす）","偏好 · 符合所有条件","偏好 · 符合所有條件"],
  classics:["Korean Must-Try","한국 대표 음식","韓国の定番","韩国必吃","韓國必吃"],
  solo:["Solo Dining","혼밥","ひとりごはん","一人食","一人用餐"],
  breakfast:["Breakfast","아침 식사","朝食","早餐","早餐"],
  late:["Late Night","늦은 식사","夜食","夜宵","宵夜"],
  guides:["Michelin or Blue Ribbon","미쉐린 또는 블루리본","ミシュラン・ブルーリボン","米其林或蓝丝带","米其林或藍絲帶"],
  drip:["Specialty & Pour Over","스페셜티·핸드드립","スペシャルティ・ハンドドリップ","精品手冲咖啡","精品手沖咖啡"],
  note:["Breakfast by 9 AM · Late orders after 10 PM. Check the day’s hours and last orders.","아침은 오전 9시까지 식사 시작 가능, 늦은 식사는 밤 10시 이후 주문 가능 기준입니다. 방문일 영업시간과 마지막 주문을 확인해 주세요.","朝食は9時までに食事を始められる店、夜食は22時以降も注文できる店です。当日の営業時間とラストオーダーをご確認ください。","早餐可在上午9点前或9点开始用餐，夜宵可在晚上10点后点餐。请确认当天营业时间和最后点餐时间。","早餐可在上午9點前或9點開始用餐，宵夜可在晚上10點後點餐。請確認當天營業時間和最後點餐時間。"],
  reset:["Reset","초기화","リセット","重置","重設"],
  show:["Show #","#곳 보기","#件を表示","查看 # 个地点","查看 # 個地點"],
  none:["No matches · Try fewer filters","결과 없음 · 조건을 줄여 보세요","該当なし・条件を減らしてください","没有结果，请减少条件","沒有結果，請減少條件"],
  close:["Close","닫기","閉じる","关闭","關閉"]
};

function initGuideFilters({map, places, markers, locale, hasHotelPick, hotelPickLabel, closeSheet, categoryIcon}){
  const style=document.createElement("style");
  style.textContent=`
#filterBody .mealTiles>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:16px}
#filterBody .mealTiles h3{font-size:17px;margin:16px 0 12px}
#filterBody .mealTiles button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:13px;min-height:72px;padding:8px}
#filterBody button[hidden]{display:none}
#filterBody details{border-top:1px solid var(--line)}
#filterBody summary{display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:700;cursor:pointer;padding:15px 4px 15px 0;list-style:none}
#filterBody summary::-webkit-details-marker{display:none}
#filterBody summary:after{content:"";width:8px;height:8px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);margin:0 4px 4px}
#filterBody details[open] summary:after{transform:rotate(225deg);margin-top:8px}
#filterBody details section{padding-bottom:16px}
#filterBody details+section{border-top:1px solid var(--line)}
#filterBody details button{padding:8px 11px;min-height:40px}
`;
  document.head.append(style);
  const lang = ["en","ko","ja","zhHans","zhHant"].indexOf(locale);
  const label = key => guideLabels[key][lang] || guideLabels[key][0];
  const byId = id => document.getElementById(id);
  const nav = byId("quickFilters"), summary = byId("filterSummary");
  const dialog = byId("filterDialog"), body = byId("filterBody");
  const more = byId("filterBtn"), apply = byId("filterApply");
  const categories = ["all","food","coffee","picks","bakery","bar","shop","spot","experience","transport","hotel"];
  const menus = ["bbq","noodles","soup","street","seafood","stew","rice","chicken","pork","offal"];
  const cuisines = ["kr","cn","jp","west","world"];
  const needs = ["classics","solo","breakfast","late","guides","light","drinks","groupMeal","hot","mild","temple","veg","reserve","course","advance","conditional","courseOnly","alcohol","beverage"];
  const fresh = (mode="all") => ({mode, tags:[]});
  const tagged = (p,key) => p.guideTags?.includes(key) || guideFilterTags[key]?.includes(p.name);
  const soloDishes = {
    "큰손분식당":[["kr","street","light"],["noodles","light"]],
    "소문난성수감자탕":[["soup"]], // 감자국
    "부촌육회":[["rice","offal"]], // 육회비빔밥
    "효제루":[["cn","noodles","seafood","hot"]],
    "킹수제만두":[["cn","rice","hot"],["cn","light"]],
    "정면":[["noodles","mild"],["noodles","hot"]],
    "오레노 라멘 본점":[["jp","noodles","mild"],["jp","noodles","hot"]]
  };
  let active = fresh(), draft;
  function results({mode,tags}){
    // Jinju Hoegwan's kongguksu is seasonal. Keep the restaurant in general results.
    const seasonal = mode==="food" && tags.some(k=>["solo","noodles","mild"].includes(k));
    const month = seasonal ? (new Date(Date.now()+9*3600000).getUTCMonth()+1) : 0;
    const styles = tags.filter(key=>cuisines.includes(key));
    const choices = tags.filter(key=>menus.includes(key));
    const required = tags.filter(key=>needs.includes(key));
    const day=seoulDay();
    return places.filter(p=>{
      if(mode==="all") return true;
      if(mode==="picks") return hasHotelPick(p);
      if(specialService(p,day)?.active) return false;
      if(mode==="coffee") return (p.category==="cafe" || tagged(p,"coffee")) &&
        tags.every(key=>tagged(p,key));
      if(p.category!==mode) return false;
      if(mode!=="food") return true;
      const winter = seasonal && p.name==="진주회관" && (month<3 || month>11);
      const matches = key=>tagged(p,key) && !(winter && ["solo","noodles","mild"].includes(key));
      if(styles.length && !styles.some(matches)) return false;
      if(!required.every(matches) || (choices.length && !choices.some(matches))) return false;
      if(!tags.includes("solo")) return true;
      const dishes = p.soloDishes || soloDishes[p.name];
      if(!dishes) return !p.guideTags;
      const dishNeeds = required.filter(k=>["hot","mild","veg","light","course","temple"].includes(k));
      return dishes.some(dish=>{
        // A cuisine attached to the dish takes precedence over the restaurant's cuisine.
        const perDish = dishes.some(d=>d.some(k=>cuisines.includes(k)));
        if(perDish && styles.length && !styles.some(k=>matches(k) && dish.includes(k))) return false;
        return (!choices.length || choices.some(k=>matches(k) && dish.includes(k))) &&
          dishNeeds.every(k=>dish.includes(k));
      });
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
  function commit(next,refresh=false){
    if(!refresh) closeSheet();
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

    if(!refresh && mode!=="all") revealNearest(matches);
  }
  function updateDraft(){
    for(const btn of body.querySelectorAll("button[data-key]")){
      const key=btn.dataset.key;
      const selected=key===draft.mode || draft.tags.includes(key);
      btn.setAttribute("aria-pressed",String(selected));
    }
    for(const fold of body.querySelectorAll("details")){
      const n=fold.querySelectorAll('[aria-pressed="true"]').length;
      fold.firstElementChild.textContent=label(fold.dataset.title)+(n?" · "+n:"");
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
          draft=fresh(key);body.scrollTop=0;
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
    return section;
  }
  function renderOptions(){
    body.replaceChildren();
    byId("filterTitle").textContent=label(draft.mode==="food"?"titleFood":"filter");
    if(draft.mode==="food"){
      const tiles=group("occasion",["solo","breakfast","late","light","drinks","groupMeal"]);
      tiles.className="mealTiles";
      const paths=[
        "M2 11h20a10 10 0 0 1-20 0M9 21h6M10 11l9-9M14 11l8-7",
        "M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 3v3M3 8l2 2M21 8l-2 2",
        "M10 2a10 10 0 1 0 12 12A9 9 0 0 1 10 2Z",
        "M5 11C-3 2 27 2 19 11v10H5Z",
        "M4 8h13v13H4ZM17 10h4v7h-4M8 12v5M13 12v5M4 8Q1 3 7 4Q10 0 13 4Q19 3 17 8",
        "M9 7a3 3 0 1 0 6 0a3 3 0 1 0-6 0M6 21v-2a6 6 0 0 1 12 0v2ZM5 7a2 2 0 1 0 0 4M19 7a2 2 0 1 1 0 4M5 14q-4 0-4 6h2M19 14q4 0 4 6h-2"
      ];
      tiles.querySelectorAll("button").forEach((b,i)=>b.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'));
      const note=document.createElement("p");
      note.id="filterHours";
      note.textContent=label("note");
      body.append(note);
      function fold(title,keys,open=false){
        const d=document.createElement("details");
        d.dataset.title=title;
        d.open=open;
        const head=document.createElement("summary");
        const section=group(title,keys);
        section.firstChild.remove();
        d.append(head,section);
        body.append(d);
        return section.lastChild;
      }
      fold("cuisines",cuisines,true);
      const row=fold("menus",menus,true);
      const extra=Array.from(row.children).slice(5);
      const toggle=document.createElement("button");
      function expand(on){
        for(const b of extra)b.hidden=!on;
        toggle.textContent=on?label("less"):"+ "+label("expand");
        toggle.setAttribute("aria-expanded",String(on));
      }
      toggle.onclick=()=>expand(extra[0].hidden);
      expand(extra.some(b=>draft.tags.includes(b.dataset.key)));
      row.append(toggle);
      fold("features",["classics","guides","temple","veg"].filter(k=>places.some(p=>p.category==="food" && tagged(p,k))));
      fold("visit",["advance","conditional","reserve","course","courseOnly","alcohol","beverage"].filter(k=>places.some(p=>p.category==="food" && tagged(p,k))));
      fold("taste",["mild","hot"]);
    }
    group("category",categories,true);
    if(draft.mode==="coffee") group("coffee",["drip","dessert","tea","cafeBar","conditional","beverage","course"].filter(k=>places.some(p=>tagged(p,k))));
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
  onSeoulDayChange(()=>{
    commit(active,true);
    if(dialog.open) updateDraft();
  });
  nav.hidden=false;
  more.querySelector("span").textContent=label("filter");
  byId("filterTitle").textContent=label("filter");
  byId("filterClose").setAttribute("aria-label",label("close"));
  byId("filterClose").onclick=()=>dialog.close();
  byId("filterReset").textContent=label("reset");
  byId("filterReset").onclick=()=>{draft=fresh(draft.mode==="food"?"food":"all");renderOptions();body.scrollTop=0};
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
