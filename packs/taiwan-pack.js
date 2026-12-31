/* ============================================================================
   Taiwan Trivia King — Pack Definition & Illustrated SVG Map
   Plugs into window.QuizEngine.mount(window.QuizPacks.taiwan, rootEl)
   ============================================================================ */

(function () {
  window.QuizPacks = window.QuizPacks || {};

  // Shared region icon SVGs (explicit width/height so nested SVGs never expand)
  const ICONS = {
    taipei: `<svg width="36" height="36" viewBox="0 0 36 36"><rect x="16" y="2" width="4" height="5" fill="#7bd3e8"/><path d="M13 33h10l-1-6h-8zm-1-6h12l1-5H11zm-1-5h14l1-5H10zm1-5h12l1-5H11zm1-5h10l-1-5h-8z" fill="#3da5bd" stroke="#0d2c36" stroke-width="1.2"/></svg>`,
    newtaipei: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M11 8c0-3 14-3 14 0l2 14c0 3-4 6-9 6s-9-3-9-6z" fill="#ff9e42" stroke="#0d2c36" stroke-width="1.2"/><path d="M14 28h8l-2 4h-4z" fill="#d14a08"/><circle cx="18" cy="18" r="3" fill="#fff4b8"/></svg>`,
    keelung: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M6 23h24l-4 7H10z" fill="#d14a08" stroke="#0d2c36" stroke-width="1.2"/><rect x="11" y="15" width="14" height="8" rx="1" fill="#ffffff" stroke="#0d2c36" stroke-width="1.2"/><rect x="15" y="9" width="6" height="6" fill="#0c4a8a"/><path d="M4 31c4-2 8 2 14 0s10 2 14 0" fill="none" stroke="#8fd3d6" stroke-width="2" stroke-linecap="round"/></svg>`,
    taoyuan: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M18 11c-7-4-12 3-10 11 1.5 6 7 10 10 11 3-1 8.5-5 10-11 2-8-3-15-10-11z" fill="#ff9ea8" stroke="#0d2c36" stroke-width="1.2"/><path d="M18 11c2-5 7-6 9-4-1 4-4 6-9 4z" fill="#4f8c4c"/><path d="M18 11c-2 6 0 12 0 21" fill="none" stroke="#e06b79" stroke-width="1.3"/></svg>`,
    hsinchu: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M6 16l12-7 12 7z" fill="#d14a08" stroke="#0d2c36" stroke-width="1.2"/><rect x="8" y="16" width="20" height="5" fill="#f3e3b3" stroke="#0d2c36" stroke-width="1.2"/><path d="M7 21h22v10H22v-5a4 4 0 00-8 0v5H7z" fill="#b8430b" stroke="#0d2c36" stroke-width="1.2"/></svg>`,
    miaoli: `<svg width="36" height="36" viewBox="0 0 36 36"><rect x="4" y="13" width="28" height="4" fill="#c25236" stroke="#0d2c36" stroke-width="1.1"/><path d="M5 17h6v13H5zm10 0h6v13h-6zm10 0h6v13h-6z" fill="#c25236" stroke="#0d2c36" stroke-width="1.1"/><path d="M11 23a2 2 0 014 0v7h-4zm10 0a2 2 0 014 0v7h-4z" fill="#8fbf62" opacity="0.7"/></svg>`,
    taichung: `<svg width="36" height="36" viewBox="0 0 36 36"><line x1="18" y1="14" x2="18" y2="30" stroke="#ffffff" stroke-width="3"/><line x1="18" y1="14" x2="18" y2="30" stroke="#0d2c36" stroke-width="1"/><path d="M18 14L10 6M18 14l10 2M18 14l-4 11" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/><circle cx="18" cy="14" r="2.8" fill="#f0641e" stroke="#0d2c36" stroke-width="1"/><rect x="8" y="29" width="20" height="3" rx="1.5" fill="#6da34f"/></svg>`,
    changhua: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M11 30c0-6 2-10 7-10s7 4 7 10z" fill="#8c6d53" stroke="#0d2c36" stroke-width="1.2"/><circle cx="18" cy="14" r="5" fill="#a88868" stroke="#0d2c36" stroke-width="1.2"/><circle cx="18" cy="8.5" r="2.2" fill="#8c6d53" stroke="#0d2c36" stroke-width="1"/><rect x="8" y="29" width="20" height="4" rx="1" fill="#5e4937"/></svg>`,
    nantou: `<svg width="36" height="36" viewBox="0 0 36 36"><ellipse cx="18" cy="24" rx="14" ry="7" fill="#32a4c7" stroke="#0d2c36" stroke-width="1.2"/><path d="M6 21l6-10 6 7 5-8 7 11z" fill="#4f8c4c" stroke="#0d2c36" stroke-width="1.1"/><circle cx="25" cy="9" r="3.5" fill="#ffc83d"/></svg>`,
    yunlin: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M11 16h14l2 14H9z" fill="#7c3aed" stroke="#0d2c36" stroke-width="1.2"/><path d="M11 18l-5 4 2 4 4-3M25 18l5 4-2 4-4-3" fill="#ffc83d" stroke="#0d2c36" stroke-width="1"/><circle cx="18" cy="11" r="5.5" fill="#f7d5b5" stroke="#0d2c36" stroke-width="1.2"/><path d="M12 8c2-4 10-4 12 0z" fill="#d14a08"/></svg>`,
    chiayi: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M4 27l10-12 7 8 6-9 5 13z" fill="#3a7045" stroke="#0d2c36" stroke-width="1.2"/><circle cx="18" cy="11" r="5.5" fill="#ff7a33"/><path d="M4 27h28v4H4z" fill="#e8f5f5" opacity="0.85"/></svg>`,
    tainan: `<svg width="36" height="36" viewBox="0 0 36 36"><rect x="7" y="19" width="22" height="12" fill="#d96b43" stroke="#0d2c36" stroke-width="1.2"/><rect x="13" y="8" width="10" height="11" fill="#ffffff" stroke="#0d2c36" stroke-width="1.2"/><path d="M11 8h14l-7-5z" fill="#d14a08" stroke="#0d2c36" stroke-width="1.1"/><rect x="16" y="23" width="4" height="8" rx="2" fill="#0d2c36"/></svg>`,
    kaohsiung: `<svg width="36" height="36" viewBox="0 0 36 36"><rect x="7" y="12" width="8" height="18" fill="#f0641e" stroke="#0d2c36" stroke-width="1"/><rect x="21" y="12" width="8" height="18" fill="#ffc83d" stroke="#0d2c36" stroke-width="1"/><path d="M5 12h12l-6-6zm14 0h12l-6-6z" fill="#0c4a8a" stroke="#0d2c36" stroke-width="1"/><path d="M11 26c3-3 11-3 14 0" fill="none" stroke="#d14a08" stroke-width="2.5"/></svg>`,
    pingtung: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M14 29l2-18h4l2 18z" fill="#ffffff" stroke="#0d2c36" stroke-width="1.2"/><rect x="14" y="8" width="8" height="4" fill="#d14a08" stroke="#0d2c36" stroke-width="1"/><path d="M18 5l-5 3h10z" fill="#0d2c36"/><path d="M6 29h24v3H6z" fill="#6da34f"/></svg>`,
    taitung: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M18 4c-7 0-11 5.5-11 11 0 6 6 10 8 11h6c2-1 8-5 8-11 0-5.5-4-11-11-11z" fill="#f0641e" stroke="#0d2c36" stroke-width="1.2"/><path d="M18 4c-3 4-3 18 0 22 3-4 3-18 0-22z" fill="#ffc83d"/><rect x="15" y="28" width="6" height="4" rx="1" fill="#8c6d53" stroke="#0d2c36" stroke-width="1"/></svg>`,
    hualien: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M6 21c0-6 6-10 14-9 5 .5 9 4 9 9 0 3-4 5-9 5H12l-4 4v-5c-1.5-1-2-2.5-2-4z" fill="#0c4a8a" stroke="#0d2c36" stroke-width="1.2"/><circle cx="24" cy="18" r="1.4" fill="#ffffff"/><path d="M22 10c-2-3 1-5 2-2M24 10c1-3 4-3 3 0" fill="none" stroke="#8fd3d6" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    yilan: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M5 24c4-9 14-10 20-3 3 1 6 1 7 3z" fill="#70c965" stroke="#0d2c36" stroke-width="1.5" stroke-linejoin="round"/><path d="M4 26c5-2 10 2 15 0s10 2 13 0" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    penghu: `<svg width="36" height="36" viewBox="0 0 36 36"><path d="M13 11c-4-4-9 1-6 6l6 6 6-6c3-5-2-10-6-6z" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M22 18c-3-3-7 1-4.5 4.5L22 27l4.5-4.5C29 19 25 15 22 18z" fill="none" stroke="#8fd3d6" stroke-width="2.5"/></svg>`,
    kinmen: `<svg width="36" height="36" viewBox="0 0 36 36"><rect x="11" y="16" width="14" height="14" rx="4" fill="#f0641e" stroke="#0d2c36" stroke-width="1.2"/><circle cx="18" cy="12" r="6.5" fill="#ff9e42" stroke="#0d2c36" stroke-width="1.2"/><circle cx="15.5" cy="11" r="1.3" fill="#0d2c36"/><circle cx="20.5" cy="11" r="1.3" fill="#0d2c36"/><path d="M15 15h6" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/></svg>`,
    matsu: `<svg width="36" height="36" viewBox="0 0 36 36"><rect x="7" y="15" width="22" height="14" fill="#d9cbb0" stroke="#0d2c36" stroke-width="1.2"/><path d="M5 16l13-9 13 9z" fill="#b8430b" stroke="#0d2c36" stroke-width="1.2"/><rect x="11" y="19" width="4" height="4" fill="#0c4a8a"/><rect x="21" y="19" width="4" height="4" fill="#0c4a8a"/><rect x="16" y="22" width="4" height="7" fill="#6b4423"/></svg>`
  };

  // All 20 regions with station centers and independent label anchors (600 × 760)
  const REGIONS = [
    { id: "taipei", zh: "台北", en: "Taipei", x: 382, y: 94, lx: 342, ly: 32, anchor: "end", stampZh: "台北 101", stampEn: "Taipei 101", icon: ICONS.taipei },
    { id: "newtaipei", zh: "新北", en: "New Taipei", x: 422, y: 127, lx: 471, ly: 117, anchor: "start", stampZh: "平溪天燈", stampEn: "Pingxi Sky Lantern", icon: ICONS.newtaipei },
    { id: "keelung", zh: "基隆", en: "Keelung", x: 416, y: 82, lx: 464, ly: 56, anchor: "start", stampZh: "基隆港船", stampEn: "Keelung Harbor", icon: ICONS.keelung },
    { id: "taoyuan", zh: "桃園", en: "Taoyuan", x: 337, y: 116, lx: 295, ly: 88, anchor: "end", stampZh: "拉拉山水蜜桃", stampEn: "Lala Mt. Peach", icon: ICONS.taoyuan },
    { id: "hsinchu", zh: "新竹", en: "Hsinchu", x: 302, y: 158, lx: 257, ly: 144, anchor: "end", stampZh: "迎曦東門城", stampEn: "East Gate", icon: ICONS.hsinchu },
    { id: "miaoli", zh: "苗栗", en: "Miaoli", x: 276, y: 204, lx: 231, ly: 199, anchor: "end", stampZh: "龍騰斷橋", stampEn: "Longteng Bridge", icon: ICONS.miaoli },
    { id: "taichung", zh: "台中", en: "Taichung", x: 254, y: 258, lx: 207, ly: 254, anchor: "end", stampZh: "高美濕地", stampEn: "Gaomei Wetlands", icon: ICONS.taichung },
    { id: "changhua", zh: "彰化", en: "Changhua", x: 231, y: 309, lx: 184, ly: 309, anchor: "end", stampZh: "八卦山大佛", stampEn: "Baguashan Buddha", icon: ICONS.changhua },
    { id: "nantou", zh: "南投", en: "Nantou", x: 288, y: 327, lx: 287, ly: 361, anchor: "middle", stampZh: "日月潭", stampEn: "Sun Moon Lake", icon: ICONS.nantou },
    { id: "yunlin", zh: "雲林", en: "Yunlin", x: 216, y: 365, lx: 170, ly: 364, anchor: "end", stampZh: "傳統布袋戲", stampEn: "Glove Puppetry", icon: ICONS.yunlin },
    { id: "chiayi", zh: "嘉義", en: "Chiayi", x: 219, y: 419, lx: 170, ly: 419, anchor: "end", stampZh: "阿里山日出", stampEn: "Alishan Sunrise", icon: ICONS.chiayi },
    { id: "tainan", zh: "台南", en: "Tainan", x: 199, y: 484, lx: 150, ly: 480, anchor: "end", stampZh: "安平古堡", stampEn: "Anping Old Fort", icon: ICONS.tainan },
    { id: "kaohsiung", zh: "高雄", en: "Kaohsiung", x: 217, y: 550, lx: 171, ly: 558, anchor: "end", stampZh: "龍虎塔", stampEn: "Dragon & Tiger", icon: ICONS.kaohsiung },
    { id: "pingtung", zh: "屏東", en: "Pingtung", x: 252, y: 582, lx: 210, ly: 626, anchor: "end", stampZh: "鵝鑾鼻燈塔", stampEn: "Eluanbi Lighthouse", icon: ICONS.pingtung },
    { id: "taitung", zh: "台東", en: "Taitung", x: 330, y: 509, lx: 375, ly: 518, anchor: "start", stampZh: "鹿野熱氣球", stampEn: "Hot-Air Balloon", icon: ICONS.taitung },
    { id: "hualien", zh: "花蓮", en: "Hualien", x: 391, y: 281, lx: 437, ly: 282, anchor: "start", stampZh: "太平洋鯨豚", stampEn: "Whale Watching", icon: ICONS.hualien },
    { id: "yilan", zh: "宜蘭", en: "Yilan", x: 413, y: 184, lx: 465, ly: 187, anchor: "start", stampZh: "龜山島", stampEn: "Turtle Island", icon: ICONS.yilan },
    { id: "penghu", zh: "澎湖", en: "Penghu", x: 49, y: 331, lx: 49, ly: 382, anchor: "middle", stampZh: "雙心石滬", stampEn: "Twin Hearts Weir", icon: ICONS.penghu, offshore: true },
    { id: "kinmen", zh: "金門", en: "Kinmen", x: 63, y: 206, lx: 63, ly: 251, anchor: "middle", stampZh: "風獅爺", stampEn: "Wind Lion God", icon: ICONS.kinmen, offshore: true, inset: true },
    { id: "matsu", zh: "馬祖", en: "Matsu", x: 86, y: 70, lx: 86, ly: 114, anchor: "middle", stampZh: "芹壁石屋", stampEn: "Qinbi Stone Village", icon: ICONS.matsu, offshore: true, inset: true }
  ];

  const REGION_MAP = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

  // Rail routing graphs
  const OFFSHORE = new Set(["penghu", "kinmen", "matsu"]);
  const HSR_LINE = ["taipei", "taoyuan", "hsinchu", "miaoli", "taichung", "changhua", "yunlin", "chiayi", "tainan", "kaohsiung"];
  const TRA_LOOP = ["keelung", "taipei", "taoyuan", "hsinchu", "miaoli", "taichung", "changhua", "yunlin", "chiayi", "tainan", "kaohsiung", "pingtung", "taitung", "hualien", "yilan", "newtaipei"];

  // The map and the vehicle use the same geometry, including both station centers.
  // Bends are schematic control points for this game, not actual track locations.
  const BENDS = {
    "pingtung-taitung": [269, 639],
    "taitung-hualien": [385, 381],
    "hualien-yilan": [388, 226],
    "changhua-nantou": [258, 339]
  };

  function curve(a, b, cx, cy, steps) {
    const points = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, u = 1 - t;
      points.push({
        x: u * u * a.x + 2 * u * t * cx + t * t * b.x,
        y: u * u * a.y + 2 * u * t * cy + t * t * b.y
      });
    }
    return points;
  }

  function railPoints(ids, hsr = false) {
    const start = REGION_MAP[ids[0]];
    const points = [{ x: start.x, y: start.y }];
    for (let i = 1; i < ids.length; i++) {
      const a = REGION_MAP[ids[i - 1]], b = REGION_MAP[ids[i]];
      const bend = BENDS[a.id + "-" + b.id] || BENDS[b.id + "-" + a.id];
      if (HSR_LINE.includes(a.id) && HSR_LINE.includes(b.id)) {
        // Separate the parallel lines between stations, then converge at the platforms.
        const offset = hsr ? -12 : 9;
        const cx = (a.x + b.x) / 2 + offset;
        const cy = (a.y + b.y) / 2 + offset * (a.x - b.x) / (b.y - a.y);
        points.push(...curve(a, b, cx, cy, 12).slice(1));
      } else if (bend) {
        points.push(...curve(a, b, bend[0], bend[1], 16).slice(1));
      } else {
        points.push({ x: b.x, y: b.y });
      }
    }
    return points;
  }

  function flightPoints(a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const length = Math.hypot(dx, dy);
    const lift = Math.min(124, length * 0.42);
    // Bow north for cross-island flights and west for near-vertical flights.
    const sign = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : -Math.sign(dy);
    const cx = Math.max(18, (a.x + b.x) / 2 + sign * dy * lift / length);
    const cy = Math.max(4, (a.y + b.y) / 2 - sign * dx * lift / length);
    return curve(a, b, cx, cy, 48);
  }

  function routeLength(points) {
    return points.slice(1).reduce((sum, p, i) => sum + Math.hypot(p.x - points[i].x, p.y - points[i].y), 0);
  }

  function computeRoute(fromId, toId) {
    const a = REGION_MAP[fromId], b = REGION_MAP[toId];
    if (!a || !b || fromId === toId) {
      return { mode: "stay", labelZh: "已在本地", labelEn: "Already here", points: b ? [{ x: b.x, y: b.y }] : [] };
    }
    if (OFFSHORE.has(fromId) || OFFSHORE.has(toId)) {
      return { mode: "plane", labelZh: "搭飛機", labelEn: "By plane", points: flightPoints(a, b) };
    }

    const i = HSR_LINE.indexOf(fromId), j = HSR_LINE.indexOf(toId);
    if (i >= 0 && j >= 0) {
      const ids = HSR_LINE.slice(Math.min(i, j), Math.max(i, j) + 1);
      return { mode: "hsr", labelZh: "搭高鐵", labelEn: "By HSR", points: railPoints(i < j ? ids : ids.reverse(), true) };
    }

    // Choose the shorter drawn route around the island, including the Nantou branch.
    const start = fromId === "nantou" ? "changhua" : fromId;
    const end = toId === "nantou" ? "changhua" : toId;
    function aroundRing(direction) {
      const ids = fromId === start ? [start] : [fromId, start];
      const n = TRA_LOOP.length;
      let index = TRA_LOOP.indexOf(start);
      for (let step = 0; step < n && TRA_LOOP[index] !== end; step++) {
        index = (index + direction + n) % n;
        ids.push(TRA_LOOP[index]);
      }
      if (end !== toId) ids.push(toId);
      return railPoints(ids);
    }
    const cw = aroundRing(1), ccw = aroundRing(-1);
    const points = routeLength(cw) <= routeLength(ccw) ? cw : ccw;
    return { mode: "tra", labelZh: "搭台鐵", labelEn: "By TRA", points };
  }

  // Hand-drawn coastline shared with the score card. Islands are enlarged for play.
  const TAIWAN_OUTLINE = [
    [393, 40], [402, 46], [404, 53], [416, 58], [414, 65], [423, 64],
    [428, 74], [440, 78], [444, 87], [463, 95], [456, 104], [447, 108],
    [439, 126], [431, 137], [429, 163], [435, 174], [430, 181], [436, 191],
    [427, 209], [423, 222], [414, 240], [405, 265], [409, 278], [403, 286],
    [401, 311], [397, 328], [388, 358], [384, 389], [370, 429], [357, 454],
    [358, 464], [352, 477], [344, 490], [344, 506], [335, 518], [320, 526],
    [310, 545], [304, 568], [291, 589], [284, 617], [276, 632], [271, 655],
    [275, 672], [269, 681], [272, 697], [260, 686], [250, 689], [247, 679],
    [238, 677], [243, 662], [238, 642], [241, 623], [233, 609], [222, 598],
    [208, 590], [201, 577], [190, 570], [181, 551], [176, 530], [179, 521],
    [169, 505], [175, 490], [168, 470], [173, 462], [177, 446], [185, 438],
    [180, 420], [191, 408], [185, 401], [189, 386], [185, 381], [194, 362],
    [190, 344], [199, 331], [199, 315], [211, 298], [213, 277], [224, 261],
    [230, 242], [242, 228], [249, 210], [250, 195], [267, 179], [273, 162],
    [286, 150], [288, 138], [299, 129], [301, 115], [310, 104], [318, 90],
    [339, 82], [353, 70], [361, 71], [367, 64], [368, 54], [381, 51]
  ];

  function pathData(points) {
    return points.map(({ x, y }, i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
  }

  function drawTerrain() {
    const island = "M" + TAIWAN_OUTLINE.map((p) => p.join(" ")).join("L") + "Z";
    const peaks = [
      [342, 200, 0.68], [374, 221, 0.8], [321, 258, 0.91], [361, 272, 1.08],
      [336, 305, 0.72], [362, 344, 0.72], [324, 412, 1], [294, 436, 0.68],
      [309, 465, 0.86], [276, 509, 0.89], [292, 534, 0.6], [264, 561, 0.55]
    ];
    const groves = [
      [324, 143], [344, 155], [389, 173], [289, 226], [303, 211],
      [279, 268], [258, 290], [361, 313], [354, 369], [259, 389], [241, 404],
      [324, 430], [258, 457], [244, 474], [255, 531], [238, 509], [284, 566]
    ];
    return `
      <defs>
        <path id="coast" d="${island}"/>
        <clipPath id="mainland"><use href="#coast"/></clipPath>
        <linearGradient id="lowland" x2="0.32" y2="1">
          <stop stop-color="#c8df83"/><stop offset=".54" stop-color="#a9d971"/><stop offset="1" stop-color="#f5d982"/>
        </linearGradient>
        <g id="summit" stroke-linejoin="round">
          <path d="M-34 0-17-23-11-22 0-48 15-29 20-28 35 0Z" fill="#217560" stroke="#277e60" stroke-width="2"/>
          <path d="M-34 0-17-23-11-22 0-48 4-23-10 0Z" fill="#61b565"/>
          <path d="M-11-22 0-48 15-29 9-31 5-25-1-32-6-24Z" fill="#fff8d4"/>
          <path d="M-19 0-9-13-3-8 5-17 16 0Z" fill="#2b8d59"/>
        </g>
        <g id="pines"><path d="M-10 1-4-11 2 1ZM-1 2 6-15 13 2Z" fill="#237954"/>
          <path d="M-1 2 6-15 6 2Z" fill="#48ae62"/></g>
      </defs>

      <g stroke-linejoin="round" aria-hidden="true">
        <g fill="none" stroke="#81e3dc" stroke-width="1.5">
          <use href="#coast" stroke-width="43" opacity=".12"/>
          <use href="#coast" stroke-width="25" opacity=".25"/>
        </g>
        <use href="#coast" transform="translate(0 6)" stroke="#075c63" stroke-width="13" fill="#075c63" opacity=".72"/>
        <use href="#coast" stroke="#fff1bf" stroke-width="13" fill="#fff1bf"/>
        <use href="#coast" stroke="#f6ca76" stroke-width="4" fill="url(#lowland)"/>
        <g clip-path="url(#mainland)">
          <path fill="#7ac561" d="M367 64Q402 98 449 98L436 205 390 305 384 448 308 567 256 660 233 625 260 536 222 493 257 441 245 421 286 387 265 343 295 303 257 279 301 242 285 216 321 163 303 145 358 124Z"/>
          <path fill="#449e5c" d="M401 102L411 134 399 193 406 208 374 287 384 313 359 387 358 416 312 506 289 570 262 603 266 561 242 512 279 477 263 441 301 404 326 350 291 306 307 265 326 209 356 177 342 144Z"/>
          <path d="M176 464L292 406M176 482L287 428M188 502L257 467M192 422L237 507M219 405L261 486M180 313L254 359M181 327L259 377M199 388L247 295" fill="none" stroke="#f8ee9a" stroke-width="4" opacity=".47"/>
          <path d="M335 278Q301 273 286 295T209 284M307 332C279 347 277 376 244 362S215 347 186 354M306 449C268 460 293 496 253 508S257 579 200 593M367 214Q373 194 389 189T435 161" stroke="#77d6cf" stroke-width="5" fill="none" stroke-linecap="round"/>
          ${peaks.map(([x, y, s]) => `<use href="#summit" transform="translate(${x} ${y}) scale(${s})"/>`).join("")}
          ${groves.map(([x, y]) => `<use href="#pines" x="${x}" y="${y}"/>`).join("")}
          <path d="M271 322q-11-9 2-15l13 1 7-6q21 6 12 18l-7 8-14-5Z" fill="#37b6cc" stroke="#e1f4aa" stroke-width="2"/>
        </g>
        <g stroke="#fff1bf" stroke-width="5" fill="#a4d66f" paint-order="stroke">
          <path d="M66 67l10-8 7 4 10-5 9 11-10 9-15 3-3-8ZM91 49l9-9 9 5-9 8ZM116 65l6-6 4 6-5 6ZM53 79l-5 6-5-4 3-8Z"/>
          <path d="M31 204l7-15 13 1 9 8 12-1 8-11 15 2 4 13-12 7-1 13-12-2-6-8-10 2-11 11-10-6 4-8ZM19 219l-6-8 9-5 4 7Z"/>
          <path d="M31 329l7-12 7 5 9-10 11 6-3 9 7 8-9 13-15-8-8 3ZM20 322l3-16 10-7 3 6-8 5-3 14ZM49 302l9-9 4 10-9 5ZM31 351l5-4 4 6-6 4Z"/>
          <path d="M463 157l10-6 7 7-6 3ZM375 560l7-7 7 3 1 9-11 3ZM359 644l6-10 12-3 4 13-6 6-11 1ZM196 616l7-4 4 6-8 3Z"/>
        </g>
      </g>`;
  }

  function drawLandmarks() {
    return `
      <g aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
        <!-- Taipei 101 -->
        <g transform="translate(373 162)" stroke="#124c55" stroke-width="1.7">
          <path d="M-12 0-8-14H8L12 0Z" fill="#c9eee8"/>
          <path d="M0-39V-57M-4-37V-48H4V-37" fill="#a4e6e2"/>
          ${[0, 1, 2, 3, 4].map((i) => `<g transform="translate(0 ${-13 - i * 6})"><path d="M-7 0-10-7H10L7 0Z" fill="#77d7d1"/><path d="M0 0V-6H9L7 0Z" fill="#148c9b" stroke="none"/></g>`).join("")}
          <path d="M-16 0H16"/>
        </g>
        <!-- Lighthouse at the southern tip -->
        <g transform="translate(258 679)" stroke="#174454" stroke-width="2">
          <path d="M-10 0-6-29H6L10 0Z" fill="#fff"/>
          <path d="M-8-9-7-17H7L8-9Z" fill="#f25837" stroke="none"/>
          <path d="M-6-29V-38H6V-29" fill="#ffd45a"/>
          <path d="M-9-38 0-45 9-38Z" fill="#f25837"/><path d="M-10-29H10M-14 0H14"/>
        </g>
        <!-- East coast balloon -->
        <g transform="translate(393 449)">
          <g class="balloon">
            <path d="M-8 12-5 23H5L8 12" fill="none" stroke="#103c49" stroke-width="2"/>
            <path d="M-7 17C-40-14-18-33 0-33S40-14 7 17Z" fill="#ff7043" stroke="#973c35" stroke-width="2"/>
            <path d="M-3 16C-17-9-11-33 0-33S17-9 3 16Z" fill="#ffdb64"/>
            <path d="M-23-10Q0 1 23-10L21-3Q0 9-21-3Z" fill="#fff5d6"/>
            <rect x="-6" y="21" width="12" height="9" rx="2" fill="#d99849" stroke="#483a2d" stroke-width="2"/>
          </g>
        </g>
        <!-- Whale and spray -->
        <g transform="translate(499 357)">
          <path d="M-39 4C-35-27 1-28 13-9Q31 9 39-10Q32-12 28-22Q40-23 44-16Q49-25 59-23Q55-13 47-10C41 27-21 30-39 4Z" fill="#204c75" stroke="#133f61" stroke-width="2"/>
          <path d="M-38 4Q-22 12-7 2Q-6 15 16 12Q-22 26-38 4Z" fill="#caf5ed"/>
          <circle cx="-19" cy="-5" r="3" fill="white"/><circle cx="-20" cy="-5" r="1.6" fill="#092a47"/>
          <path d="M-16-26q5-10 12-6M-20-26q-4-15-14-10M-47 17h16m7 5h36m6-6h14" stroke="#aff5e8" stroke-width="3" fill="none"/>
        </g>
        <!-- Sailboat -->
        <g transform="translate(75 631)">
          <path d="M-32 0H34L23 13H-20Z" fill="#ff8151" stroke="#153f4a" stroke-width="2.5"/>
          <path d="M0-4V-55L-29-4Z" fill="#fff8db"/><path d="M5-43Q24-33 28-4H5Z" fill="#ffe080"/>
          <path d="M-38 15H16M25 15h10M-13 22H22" stroke="#adf3ec" stroke-width="3"/>
        </g>
        <g transform="translate(497 604)" text-anchor="middle">
          <circle r="33" fill="none" stroke="#cff8ea" stroke-width="1.8" opacity=".65"/>
          <circle r="28" fill="none" stroke="#cff8ea" stroke-width="4" stroke-dasharray="1 6.33" opacity=".6"/>
          <path d="M0-42 9-9 39 0 9 9 0 42-9 9-39 0-9-9Z" fill="#fff9db"/>
          <path d="M0-42 9-9 0 0-9-9Z" fill="#ff8652"/><path d="M0 0 9 9 0 42ZM0 0-39 0-9-9ZM0 0 39 0 9 9Z" fill="#80ccca"/>
          <circle r="4" fill="#12485c"/>
          <text y="-50" font-size="17" fill="#fff9db" font-weight="800">N</text>
        </g>
      </g>`;
  }

  const LEGEND = {
    hsr: { zh: "高鐵", en: "HSR" },
    tra: { zh: "台鐵", en: "TRA" },
    plane: { zh: "航線", en: "Flight" }
  };

  function localize(obj, lang) {
    return lang === "bi" ? `${obj.zh} ${obj.en}` : obj[lang];
  }

  function renderLabelText(r, lang) {
    if (lang !== "bi") return lang === "zh" ? r.zh : r.en;
    return `<tspan x="${r.lx}" dy="-4">${r.zh}</tspan><tspan class="map-en" x="${r.lx}" dy="1.06em">${r.en}</tspan>`;
  }

  function buildMapSVG(lang) {
    const tra = pathData(railPoints([...TRA_LOOP, TRA_LOOP[0]])) + pathData(railPoints(["changhua", "nantou"]));
    const hsr = pathData(railPoints(HSR_LINE, true));
    const flights = [["taipei", "matsu"], ["taipei", "kinmen"], ["kaohsiung", "penghu"]]
      .map(([from, to]) => pathData(flightPoints(REGION_MAP[from], REGION_MAP[to]))).join("");
    const waves = [
      [166, 32], [501, 21], [20, 145], [160, 172], [87, 283], [516, 244],
      [38, 449], [462, 406], [537, 481], [19, 521], [413, 606], [80, 687],
      [168, 673], [332, 700], [502, 682], [115, 340], [534, 155], [163, 126]
    ];
    const stations = REGIONS.map((r) => {
      const dx = r.anchor === "start" ? -8 : 8;
      const leader = r.anchor === "middle" ? "" :
        `<path class="map-leader" d="M${r.x} ${r.y} L${r.lx + 2 * dx} ${r.ly} h${-dx}"/>`;
      return `
        <g class="station-group" data-region="${r.id}" aria-label="${localize(r, lang)}">
          ${leader}
          <circle class="station-hit" cx="${r.x}" cy="${r.y}" r="21" fill="transparent"/>
          <circle class="station-dot" cx="${r.x}" cy="${r.y}" r="6.5"/>
          <path class="station-check" d="M${r.x - 3.4} ${r.y} l2.4 2.6 4.6-5.2"/>
          <text class="map-label" data-label-for="${r.id}" x="${r.lx}" y="${r.ly + (lang === "bi" ? 0 : 6)}" text-anchor="${r.anchor}">${renderLabelText(r, lang)}</text>
        </g>`;
    }).join("");

    return `
      <svg class="map-svg island-map" viewBox="0 0 600 760" role="group" data-lang="${lang}">
        <g aria-hidden="true">
          ${waves.map(([x, y], i) => `<path class="wave w${i % 3}" d="M${x} ${y}q6 7 12 0q6 7 12 0q6 7 12 0"/>`).join("")}
          <path d="M143 576q9-3 14 6 4-11 13-11M116 591q7-3 12 5 4-9 11-9M465 455q9-4 14 5 5-11 14-10" fill="none" stroke="#b9eee6" stroke-width="3" stroke-linecap="round"/>
          <path class="flight-arc" d="${flights}"/>
        </g>
        ${drawTerrain()}
        <g aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round">
          <path class="rail-tra" d="${tra}"/><path class="rail-tra-dash" d="${tra}"/>
          <path class="rail-hsr" d="${hsr}"/><path class="rail-hsr-inner" d="${hsr}"/>
        </g>
        ${drawLandmarks()}
        <g class="map-key" aria-hidden="true" transform="translate(79 736)">
          ${Object.keys(LEGEND).map((id, i) => `
            <g transform="translate(${i * 155} 0)">
              ${id === "plane" ? '<path class="flight-arc" d="M0 0H34"/>' :
                `<path class="rail-${id}" d="M0 0H34"/><path class="rail-${id}-${id === "hsr" ? "inner" : "dash"}" d="M0 0H34"/>`}
              <text data-legend="${id}" x="46" y="6">${localize(LEGEND[id], lang)}</text>
            </g>`).join("")}
        </g>
        <g id="route-history" pointer-events="none"></g>
        <g id="station-layer">${stations}</g>
        <g id="active-pulse" pointer-events="none"></g>
        <g id="vehicle-layer" pointer-events="none"></g>
      </svg>`;
  }

  function updateMapLabels(svgEl, lang) {
    if (!svgEl) return;
    svgEl.dataset.lang = lang;
    svgEl.setAttribute("aria-label", localize({ zh: "台灣環島路線圖", en: "Taiwan travel map" }, lang));
    svgEl.querySelectorAll("[data-label-for]").forEach((el) => {
      const r = REGION_MAP[el.dataset.labelFor];
      el.setAttribute("y", r.ly + (lang === "bi" ? 0 : 6));
      el.innerHTML = renderLabelText(r, lang);
      el.parentNode.setAttribute("aria-label", localize(r, lang));
    });
    svgEl.querySelectorAll("[data-legend]").forEach((el) => {
      el.textContent = localize(LEGEND[el.dataset.legend], lang);
    });
  }

  window.QuizPacks.taiwan = {
    id: "taiwan",
    storagePrefix: "weiya_taiwan_quiz_v1",
    title: { zh: "台灣知識王", en: "Taiwan Trivia King" },
    subtitle: {
      zh: "抽到哪裡，就搭高鐵、台鐵或飛機去哪裡答題！",
      en: "Draw a destination, ride the HSR, train, or plane, and answer Taiwan trivia!"
    },
    eyebrow: { zh: "尾牙雙語版 · 20 縣市 120 題", en: "Weiya Edition · 120 Bilingual Qs" },
    footerNote: { zh: "原創雙語題庫 · 離線可用 · 適用投影大字", en: "Original bilingual bank · Offline-ready · Projector friendly" },
    categories: [
      { id: "geo", zh: "地理自然", en: "Geography", color: "#1c8a6e" },
      { id: "history", zh: "歷史故事", en: "History", color: "#9c4a1e" },
      { id: "food", zh: "美食物產", en: "Food & Crops", color: "#d96b14" },
      { id: "culture", zh: "民俗文化", en: "Culture", color: "#6d429e" },
      { id: "landmark", zh: "景點建設", en: "Landmarks", color: "#0c5a9e" },
      { id: "misc", zh: "什麼都考", en: "Pop & Mix", color: "#be3455" }
    ],
    difficulties: [
      { id: "all", zh: "全部難度", en: "All Levels" },
      { id: "easy", zh: "學校有教", en: "Easy" },
      { id: "medium", zh: "可能聽過", en: "Medium" },
      { id: "hard", zh: "冷知識", en: "Hard" }
    ],
    levelTitles: [
      { lv: 1, xp: 0, zh: "觀光客", en: "First-Time Tourist" },
      { lv: 3, xp: 300, zh: "背包客", en: "Island Backpacker" },
      { lv: 6, xp: 800, zh: "夜市常客", en: "Night Market Regular" },
      { lv: 10, xp: 1500, zh: "環島騎士", en: "Round-Island Rider" },
      { lv: 15, xp: 2400, zh: "在地通", en: "Local Insider" },
      { lv: 20, xp: 3600, zh: "巷口老闆", en: "Neighborhood Host" },
      { lv: 26, xp: 5200, zh: "地頭蛇", en: "Town Maven" },
      { lv: 33, xp: 7200, zh: "里長伯", en: "Village Chief" },
      { lv: 41, xp: 9800, zh: "廟口耆老", en: "Temple Elder" },
      { lv: 50, xp: 13000, zh: "台灣活字典", en: "Taiwan Encyclopedia" }
    ],
    scoreRanks: [
      { minPct: 95, zh: "台灣活字典", en: "Taiwan Grandmaster" },
      { minPct: 80, zh: "環島達人", en: "Island Explorer Pro" },
      { minPct: 60, zh: "夜市老司機", en: "Night Market Guide" },
      { minPct: 40, zh: "自由行旅客", en: "Curious Traveler" },
      { minPct: 0, zh: "觀光新手", en: "Sightseeing Rookie" }
    ],
    regions: REGIONS,
    regionMap: REGION_MAP,
    defaultQuestions: window.TAIWAN_QUESTIONS || [],
    mapViewBox: { w: 600, h: 760 },
    outline: TAIWAN_OUTLINE,
    buildMapSVG,
    updateMapLabels,
    computeRoute
  };
})();
