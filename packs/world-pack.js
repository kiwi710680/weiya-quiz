/* World Trivia King. All map positions use the same 1080 × 680 coordinate space
   as world-land.js. Markers and flight arcs are illustrative, not a timetable. */
(function () {
  window.QuizPacks = window.QuizPacks || {};
  const land = window.WORLD_LAND;
  const width = 1080;
  const height = 680;

  // Country, city, airport, marker and label. London and Paris are offset slightly
  // from their true locations to keep both destinations independently selectable.
  const stops = [
    ["taiwan", "台灣", "Taiwan", "台北", "Taipei", "TPE", 885, 258, 928, 270, "start"],
    ["france", "法國", "France", "巴黎", "Paris", "CDG", 548, 179, 470, 216, "end"],
    ["uk", "英國", "United Kingdom", "倫敦", "London", "LHR", 531, 154, 473, 138, "end"],
    ["iceland", "冰島", "Iceland", "雷克雅維克", "Reykjavík", "KEF", 484, 118, 448, 58, "end"],
    ["italy", "義大利", "Italy", "羅馬", "Rome", "FCO", 573, 198, 618, 174, "start"],
    ["morocco", "摩洛哥", "Morocco", "卡薩布蘭卡", "Casablanca", "CMN", 519, 228, 476, 294, "end"],
    ["egypt", "埃及", "Egypt", "開羅", "Cairo", "CAI", 629, 240, 606, 292, "middle"],
    ["kenya", "肯亞", "Kenya", "奈洛比", "Nairobi", "NBO", 648, 353, 588, 395, "end"],
    ["southafrica", "南非", "South Africa", "開普敦", "Cape Town", "CPT", 592, 470, 587, 520, "middle"],
    ["canada", "加拿大", "Canada", "多倫多", "Toronto", "YYZ", 325, 191, 270, 116, "end"],
    ["usa", "美國", "United States", "洛杉磯", "Los Angeles", "LAX", 210, 226, 166, 211, "end"],
    ["mexico", "墨西哥", "Mexico", "墨西哥城", "Mexico City", "MEX", 255, 278, 205, 301, "end"],
    ["peru", "秘魯", "Peru", "利馬", "Lima", "LIM", 316, 391, 275, 414, "end"],
    ["brazil", "巴西", "Brazil", "聖保羅", "São Paulo", "GRU", 407, 432, 388, 486, "middle"],
    ["india", "印度", "India", "德里", "Delhi", "DEL", 758, 245, 764, 194, "middle"],
    ["thailand", "泰國", "Thailand", "曼谷", "Bangkok", "BKK", 832, 299, 799, 299, "end"],
    ["japan", "日本", "Japan", "東京", "Tokyo", "HND", 928, 220, 966, 183, "start"],
    ["indonesia", "印尼", "Indonesia", "雅加達", "Jakarta", "CGK", 851, 370, 828, 418, "middle"],
    ["australia", "澳洲", "Australia", "雪梨", "Sydney", "SYD", 961, 470, 916, 492, "end"],
    ["newzealand", "紐西蘭", "New Zealand", "奧克蘭", "Auckland", "AKL", 1024, 481, 1063, 571, "end"]
  ];

  function stamp(code) {
    return `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
      <g transform="rotate(-10 24 24)">
        <circle cx="24" cy="24" r="22" fill="#fff9e3" stroke="#186059" stroke-width="2.4"/>
        <circle cx="24" cy="24" r="18.5" fill="none" stroke="#186059" stroke-width="1.5" stroke-dasharray="2 2"/>
        <path d="M10 17H38M10 31H38M20 10l4-2 4 2-4 4zm0 26 4-2 4 2-4 4z" stroke="#186059" fill="#186059"/>
        <text x="24" y="28.5" fill="#186059" text-anchor="middle" font-size="12" font-weight="900">${code}</text>
      </g>
    </svg>`;
  }

  const regions = stops.map(([id, zh, en, cityZh, cityEn, code, x, y, lx, ly, anchor]) => ({
    id, zh, en, cityZh, cityEn, code, x, y, lx, ly, anchor, icon: stamp(code),
    stampZh: `${cityZh} ${code}`, stampEn: `${cityEn} ${code}`
  }));
  const regionMap = Object.fromEntries(regions.map((r) => [r.id, r]));
  const firstStop = "france";
  const origin = "taiwan";

  function computeRoute(from, to) {
    const a = regionMap[from], b = regionMap[to];
    if (!a || !b || from === to) {
      return { mode: "stay", labelZh: "當地探索", labelEn: "Local stop", points: b ? [{x: b.x, y: b.y}] : [] };
    }
    // Fly across the Pacific when the opposite edge is closer. The map wraps the
    // moving plane and its trail together, so it never streaks across the screen.
    // At exactly half a map, use the unwrapped arc in both directions.
    const offset = Math.abs(a.x - b.x) > width / 2 ? Math.sign(a.x - b.x) * width : 0;
    const endX = b.x + offset;
    const dx = endX - a.x, dy = b.y - a.y;
    const lift = Math.min(184, Math.hypot(dx, dy) * .49);
    const cx = (a.x + endX) / 2 + (Math.abs(dx) < Math.abs(dy) * .65 ? -lift * .55 : 0);
    const cy = Math.max(20, (a.y + b.y) / 2 - Math.min(lift, Math.abs(dx) * .55));
    const points = Array.from({ length: 65 }, (_, i) => {
      const t = i / 64, u = 1 - t;
      return {
        x: u * u * a.x + 2 * u * t * cx + t * t * endX,
        y: u * u * a.y + 2 * u * t * cy + t * t * b.y
      };
    });
    return { mode: "plane", labelZh: `${a.code} → ${b.code}`, labelEn: `${a.code} → ${b.code}`, points };
  }

  function routePath(from, to) {
    return computeRoute(from, to).points.map(({x, y}, i) =>
      `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  }

  function wrapLayer(id) {
    return `<g clip-path="url(#atlas-frame)" pointer-events="none">
      <g id="${id}"></g>
      <use href="#${id}" x="-${width}"/><use href="#${id}" x="${width}"/>
    </g>`;
  }

  function shortName(r) {
    return ({uk: "UK", usa: "USA"})[r.id] || r.en;
  }

  function label(r, lang) {
    if (lang === "bi") {
      return `<tspan x="${r.lx}" dy="-3">${r.zh}</tspan><tspan class="country-en" x="${r.lx}" dy="1.14em">${shortName(r)}</tspan>`;
    }
    return lang === "en" ? shortName(r) : r.zh;
  }

  function updateMapLabels(svg, lang) {
    svg.dataset.lang = lang;
    svg.setAttribute("aria-label", lang === "en" ? "World flight map" : "世界航線圖");
    svg.querySelectorAll("[data-label-for]").forEach((el) => {
      const r = regionMap[el.dataset.labelFor];
      el.setAttribute("y", r.ly + (lang === "bi" ? 0 : 7));
      el.innerHTML = label(r, lang);
      el.parentNode.setAttribute("aria-label", lang === "bi" ? `${r.zh} · ${r.en}` : r[lang]);
    });
  }

  function buildMapSVG(lang) {
    const areas = Object.entries(land).map(([id, d]) =>
      `<path class="${id === "base" || id === "ice" ? id : "destination"}" data-land="${id}" d="${d}"/>`
    ).join("");
    const markers = regions.map((r) => {
      const endX = r.lx + (r.anchor === "end" ? 10 : r.anchor === "start" ? -10 : 0);
      const endY = r.ly + (r.anchor === "middle" ? Math.sign(r.y - r.ly) * 29 : 0);
      return `<g class="station-group" data-region="${r.id}">
        <path class="map-leader" d="M${r.x} ${r.y}L${endX} ${endY}"/>
        <circle class="station-hit" cx="${r.x}" cy="${r.y}" r="${["uk", "france", "italy"].includes(r.id) ? 14 : 24}" fill="transparent"/>
        <circle class="station-dot" cx="${r.x}" cy="${r.y}" r="8"/>
        <path class="station-check" d="M${r.x - 4} ${r.y}l3 3 5-6"/>
        <text class="map-label" data-label-for="${r.id}" x="${r.lx}" y="${r.ly}" text-anchor="${r.anchor}">${label(r, lang)}</text>
      </g>`;
    }).join("");

    const meridians = Array.from({length: 13}, (_, i) => (i - 6) * 87.6).map((dx) =>
      `M${540 + dx * .69} 24Q${540 + dx * 1.31} 348 ${540 + dx * .69} 672`).join("");
    const parallels = [132, 240, 348, 456, 564].map((y) => `M0 ${y}H1080`).join("");
    const intro = computeRoute(origin, firstStop).points;
    const plane = intro[34];
    const heading = Math.atan2(intro[35].y - plane.y, intro[35].x - plane.x) * 180 / Math.PI;
    return `<svg class="map-svg world-map" role="group" viewBox="0 0 ${width} ${height}" data-lang="${lang}">
      <defs>
        <clipPath id="atlas-frame"><rect width="${width}" height="${height}"/></clipPath>
        <radialGradient id="atlas-fade">
          <stop offset=".66" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
        </radialGradient>
        <mask id="grid-fade"><ellipse cx="540" cy="347" rx="662" ry="347" fill="url(#atlas-fade)"/></mask>
        <linearGradient id="continent" x1="0" y1="0" x2=".24" y2="1">
          <stop stop-color="#6ed8c2"/><stop offset="1" stop-color="#2fa6a2"/>
        </linearGradient>
        <path id="airliner" d="M32 0Q30-5 20-5H8L-6-29H-13L-7-5-20-4-26-13H-31L-28 0-31 13H-26L-20 4-7 5-13 29H-6L8 5H20Q30 5 32 0Z"/>
      </defs>
      <g aria-hidden="true" mask="url(#grid-fade)" fill="none" stroke="#a2e6f0" stroke-width="1.3">
        <path opacity=".2" d="${meridians}${parallels}"/>
        <path opacity=".42" d="M0 348H1080" stroke-dasharray="5 8" stroke-width="2.5"/>
      </g>
      <g class="continents" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${areas}</g>
      <g class="flight-intro" aria-hidden="true" pointer-events="none">
        <path d="${routePath("canada", "peru")}${routePath("brazil", "southafrica")}${routePath("kenya", "australia")}" class="flight-arc"/>
        <path d="${routePath(origin, firstStop)}" class="first-flight"/>
        <g transform="translate(${plane.x} ${plane.y}) rotate(${heading})">
          <use href="#airliner" fill="#fff9dc" stroke="#09344e" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M-27 0H-14" stroke="#ff784e" stroke-width="5"/>
        </g>
      </g>
      <g transform="translate(139 475)" class="compass" aria-hidden="true">
        <circle r="48" stroke-width="2" fill="none"/><circle r="41" stroke-dasharray="1 7" fill="none" stroke-width="5"/>
        <path fill="#d7fff5" d="M0-57 11-11 57 0 11 11 0 57-11 11-57 0-11-11Z"/>
        <path fill="#ffbc4a" d="M0-57 11-11 0 0-11-11Z"/>
        <path fill="#328698" d="M0 0 11 11 0 57ZM0 0-57 0-11-11ZM0 0 57 0 11 11Z"/>
        <circle r="6" fill="#0c3551"/><text x="0" y="-66" text-anchor="middle" stroke="none" fill="#cffffb" font-weight="800" font-size="19">N</text>
      </g>
      ${wrapLayer("route-history")}
      <g id="station-layer">${markers}</g>
      <g id="active-pulse" pointer-events="none"></g>
      ${wrapLayer("vehicle-layer")}
    </svg>`;
  }

  function boardingPass(lang) {
    const city = (id) => {
      const r = regionMap[id];
      const name = lang === "bi" ? `${r.cityZh} / ${r.cityEn}` : lang === "en" ? r.cityEn : r.cityZh;
      return `<div><strong>${r.code}</strong><span>${name}</span></div>`;
    };
    return `<div class="boarding-pass">
      ${city(origin)}
      <svg class="boarding-line" viewBox="0 0 124 48" aria-hidden="true">
        <path d="M5 24H119" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="5" cy="24" r="4" fill="currentColor"/><circle cx="119" cy="24" r="4" fill="currentColor"/>
        <use href="#airliner" transform="translate(62 24) scale(.7)" fill="currentColor"/>
      </svg>
      ${city(firstStop)}
    </div>`;
  }

  function drawScoreMap(ctx, results) {
    ctx.save();
    ctx.translate(82, 503);
    ctx.scale(636 / width, 636 / width);
    ctx.beginPath();
    ctx.rect(0, 0, width, 616);
    ctx.clip();
    for (const [id, d] of Object.entries(land)) {
      if (id === "ice") continue;
      ctx.fillStyle = id === "base" ? "#b3dcd9" : "#58b6b2";
      ctx.fill(new Path2D(d));
    }
    let from = results[0]?.q.region === origin ? firstStop : origin;
    ctx.strokeStyle = "#e36b26";
    ctx.lineWidth = 3;
    for (const { q } of results) {
      if (!regionMap[q.region]) continue;
      const flight = new Path2D(routePath(from, q.region));
      for (const offset of [-width, 0, width]) {
        ctx.save();
        ctx.translate(offset, 0);
        ctx.stroke(flight);
        ctx.restore();
      }
      from = q.region;
    }
    for (const {q, correct} of results) {
      const r = regionMap[q.region];
      if (!r) continue;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = correct ? "#16744e" : "#bd3826";
      ctx.fill();
      ctx.strokeStyle = "white";
      ctx.stroke();
    }
    ctx.restore();
  }

  window.QuizPacks.world = {
    id: "world",
    storagePrefix: "weiya_world_quiz_v1",
    title: { zh: "世界知識王", en: "World Trivia King" },
    subtitle: {
      zh: "飛訪 20 國，答對就能收集當地的護照章。",
      en: "Explore 20 countries and collect passport stamps as you play."
    },
    firstStop, regions, regionMap,
    keepPartyLanguage: true,
    defaultQuestions: window.WORLD_QUESTIONS,
    mapViewBox: { w: width, h: height },
    buildMapSVG, updateMapLabels, computeRoute, boardingPass, drawScoreMap,
    ui: {
      startNow: { zh: "登機出發", en: "Start your flight" },
      dailyIntro: { zh: "每日 5 國，每題 20 秒", en: "5 countries a day · 20 seconds each" },
      allModesLink: { zh: "分隊派對與其他玩法", en: "Team play & more modes" },
      tabStats: { zh: "護照", en: "Passport" },
      modeDailyDesc: { zh: "每日 5 國・每題 20 秒", en: "5 countries a day · 20 seconds each" },
      modeLeisureDesc: { zh: "飛訪 10 國・不限時", en: "10 countries · No time limit" },
      modeTimedDesc: { zh: "飛訪 10 國・搶快加分", en: "10 countries · Speed bonus" },
      startLeisureBtn: { zh: "悠閒環遊世界", en: "Start a world tour" },
      drawing: { zh: "下一班飛往哪裡？", en: "Where are we flying next?" },
      traveling: { zh: "飛行中", en: "In flight" },
      arrived: { zh: "已降落", en: "Landed" },
      preview: { zh: "點選國家試飛", en: "Select a country to preview a flight" },
      stampNew: { zh: "獲得新護照章", en: "New passport stamp" },
      nextStop: { zh: "飛往下一國", en: "Next flight" },
      stampsCollected: { zh: "已集護照章", en: "Passport stamps" },
      allRegions: { zh: "全部國家", en: "All countries" }
    },
    categories: [
      { id: "geo", zh: "地理自然", en: "Geography", color: "#117662" },
      { id: "history", zh: "歷史故事", en: "History", color: "#9c4a1e" },
      { id: "food", zh: "各國美食", en: "Food", color: "#ba4b0a" },
      { id: "culture", zh: "風俗文化", en: "Culture", color: "#7050a3" },
      { id: "landmark", zh: "世界地標", en: "Landmarks", color: "#0c5a9e" },
      { id: "misc", zh: "趣味知識", en: "Wild Card", color: "#b73258" }
    ],
    difficulties: [
      { id: "all", zh: "全部難度", en: "All Levels" },
      { id: "easy", zh: "初探世界", en: "Easy" },
      { id: "medium", zh: "深度旅行", en: "Medium" },
      { id: "hard", zh: "達人挑戰", en: "Hard" }
    ],
    levelTitles: [
      { lv: 1, xp: 0, zh: "初次出國", en: "First Flyer" },
      { lv: 3, xp: 300, zh: "背包客", en: "Backpacker" },
      { lv: 6, xp: 800, zh: "城市探險家", en: "City Explorer" },
      { lv: 10, xp: 1500, zh: "飛行常客", en: "Frequent Flyer" },
      { lv: 15, xp: 2400, zh: "環球旅人", en: "Globetrotter" },
      { lv: 20, xp: 3600, zh: "旅行作家", en: "Travel Writer" },
      { lv: 26, xp: 5200, zh: "探險隊長", en: "Expedition Leader" },
      { lv: 33, xp: 7200, zh: "領航員", en: "Navigator" },
      { lv: 41, xp: 9800, zh: "環球機長", en: "Captain" },
      { lv: 50, xp: 13000, zh: "世界知識王", en: "World Champion" }
    ],
    scoreRanks: [
      { minPct: 95, zh: "世界知識王", en: "World Champion" },
      { minPct: 80, zh: "環球達人", en: "Globetrotter" },
      { minPct: 60, zh: "空中飛人", en: "Frequent Flyer" },
      { minPct: 40, zh: "背包客", en: "Backpacker" },
      { minPct: 0, zh: "飛行新手", en: "First Flyer" }
    ]
  };
})();
