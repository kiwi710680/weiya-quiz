/* ============================================================================
   Weiya Quiz Engine — Reusable Pack-Based Trivia Engine
   Supports:
   - Live ZH / EN / Bilingual (bi) switching everywhere
   - Daily Challenge (date-seeded), Timed Challenge, Leisure, and Party Stage Mode
   - Animated Location Draw, HSR/TRA/Plane Route Travel, 6-Slice Topic Wheel
   - Web Audio API Sound Effects + Toggleable Pentatonic BGM (zero external files)
   - Pure Canvas 2D 4:5 Shareable Score Card (never taints canvas on file://)
   - Question Bank Viewer / Search / JSON Export & Custom Import
   - Full localStorage persistence (stamps, XP, level, missed review book)
   ============================================================================ */

(function () {
  const TEAM_COLORS = ["#f0641e", "#1d9bf0", "#1c9c78", "#a855f7", "#e11d48", "#eab308"];

  const SVG_ICONS = {
    bgm: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    sfxOn: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    sfxOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
    theme: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>`
  };

  const DEFAULT_UI = {
    home: { zh: "總覽", en: "Hub" },
    startNow: { zh: "開始玩", en: "Play Now" },
    dailyIntro: { zh: "今天大家共用這 5 題，每題 20 秒", en: "5 shared questions today, 20s each" },
    allModesLink: { zh: "我玩過了，看全部玩法與尾牙模式", en: "See all modes & Weiya Party Mode" },
    tabPlay: { zh: "玩遊戲", en: "Play" },
    tabStats: { zh: "紀念章", en: "Stamps" },
    tabBank: { zh: "題庫", en: "Bank" },
    chooseMode: { zh: "選擇玩法", en: "Game Mode" },
    modeDaily: { zh: "每日挑戰", en: "Daily Challenge" },
    modeDailyDesc: { zh: "每日固定 5 題・每題 20 秒", en: "5 seeded Qs/day · 20s timer" },
    modeTimed: { zh: "限時挑戰", en: "Timed Run" },
    modeTimedDesc: { zh: "隨機 10 題・答越快越高分", en: "10 random Qs · Speed bonus" },
    modeLeisure: { zh: "悠閒模式", en: "Leisure Mode" },
    modeLeisureDesc: { zh: "隨機 10 題・不計時每題 +100", en: "10 random Qs · No timer" },
    modeParty: { zh: "尾牙派對", en: "Party Stage" },
    modePartyDesc: { zh: "2–6 隊搶答・投影大字與主持控制", en: "2–6 teams · Host & projector mode" },
    partyBadge: { zh: "尾牙推薦", en: "WEIYA" },
    difficulty: { zh: "題目難度", en: "Difficulty" },
    playerName: { zh: "玩家暱稱", en: "Player Name" },
    playerPlaceholder: { zh: "輸入暱稱（2–16 字）", en: "Nickname (2–16 chars)" },
    startDailyBtn: { zh: "開始今天的挑戰", en: "Start Today's Challenge" },
    startTimedBtn: { zh: "出發限時挑戰", en: "Start Timed Run" },
    startLeisureBtn: { zh: "悠閒環島出發", en: "Start Leisure Trip" },
    startPartyBtn: { zh: "啟動尾牙舞台", en: "Launch Party Stage" },
    reviewMissedBtn: { zh: "複習錯題本", en: "Review Missed Book" },
    teamCount: { zh: "隊伍數量", en: "Teams" },
    roundsCount: { zh: "總題數", en: "Questions" },
    timerSetting: { zh: "每題秒數", en: "Timer" },
    timerOff: { zh: "不限時", en: "Untimed" },
    projectorToggle: { zh: "投影大字模式", en: "Projector Large-Text Mode" },
    drawing: { zh: "抽籤中⋯ 下一站是哪裡？", en: "Drawing the next stop..." },
    preview: { zh: "點地名試乘", en: "Select a stop to preview the ride" },
    arrived: { zh: "抵達本站", en: "Arrived" },
    traveling: { zh: "移動中", en: "Traveling" },
    spinning: { zh: "輪盤轉動中⋯ 抽考哪一類？", en: "Spinning topic wheel..." },
    fastBtn: { zh: "快轉", en: "Fast" },
    fastOn: { zh: "快轉中", en: "Fast ON" },
    fiftyBtn: { zh: "50/50 求助", en: "50/50" },
    leftSuffix: { zh: "次", en: "left" },
    questionProg: { zh: "第 {i} 題，共 {n} 題", en: "Q {i} of {n}" },
    scoreUnit: { zh: "分", en: "pts" },
    correctCount: { zh: "答對 {n} 題", en: "{n} correct" },
    yourAnswer: { zh: "你的答案", en: "Your pick" },
    rightAnswer: { zh: "正確答案", en: "Correct" },
    gotRight: { zh: "答對了！+{pts} 分", en: "Correct! +{pts} pts" },
    gotWrong: { zh: "答錯了", en: "Not quite" },
    timeUp: { zh: "時間到！", en: "Time's up!" },
    streakText: { zh: "連對 {n} 題！", en: "{n} streak!" },
    stampNew: { zh: "收集到新紀念章", en: "New stamp unlocked" },
    nextStop: { zh: "抽下一個地方", en: "Next Stop" },
    seeResults: { zh: "看成績單", en: "See Results" },
    pause: { zh: "暫停計時", en: "Pause" },
    resume: { zh: "繼續計時", en: "Resume" },
    revealAns: { zh: "直接揭曉答案", en: "Reveal Answer" },
    awardLabel: { zh: "本題加分給隊伍：", en: "Award pts to team:" },
    awardedToast: { zh: "已為 {team} +{pts} 分！", en: "+{pts} pts awarded to {team}!" },
    saveCard: { zh: "儲存圖卡 PNG", en: "Save PNG Card" },
    copySummary: { zh: "複製戰報", en: "Copy Summary" },
    copiedToast: { zh: "已複製戰報到剪貼簿！", en: "Summary copied to clipboard!" },
    retryMissed: { zh: "馬上重練答錯的 {n} 題", en: "Retry {n} Missed Qs" },
    playAgain: { zh: "再玩一局", en: "Play Again" },
    backLobby: { zh: "回到首頁", en: "Back to Lobby" },
    partyPodium: { zh: "尾牙分隊排行榜", en: "Team Podium" },
    mistakesTitle: { zh: "答錯與複習清單", en: "Review & Explanations" },
    noMistakes: { zh: "太強了！本局全部答對！", en: "Perfect run! Zero mistakes!" },
    stampsCollected: { zh: "已收集紀念章", en: "Stamps Collected" },
    gamesPlayed: { zh: "完成局數", en: "Games Played" },
    totalCorrect: { zh: "累計答對", en: "Total Correct" },
    searchPlaceholder: { zh: "搜尋題目或解答⋯", en: "Search questions or answers..." },
    exportJson: { zh: "匯出題庫 JSON", en: "Export JSON" },
    importJson: { zh: "匯入自訂 JSON", en: "Import JSON" },
    resetBank: { zh: "還原預設題庫", en: "Reset Default" },
    customActive: { zh: "目前使用自訂題庫（{n} 題）", en: "Using custom bank ({n} Qs)" },
    defaultActive: { zh: "目前使用內建題庫（{n} 題）", en: "Using built-in bank ({n} Qs)" },
    onlineReady: { zh: "離線就緒・{n} 題", en: "Offline Ready · {n} Qs" },
    allRegions: { zh: "全部地區", en: "All Regions" },
    allCats: { zh: "全部分類", en: "All Categories" },
    practiceTag: { zh: "錯題複習", en: "Review Round" },
    noQuestionsMatch: { zh: "目前篩選沒有符合的題目", en: "No questions match these filters." },
    answerLabel: { zh: "答", en: "Ans" }
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rng) {
    const out = arr.slice();
    const r = rng || Math.random;
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function todayStr() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  // ========================================================================
  // Web Audio Synthesizer (SFX + gentle optional pentatonic loop BGM)
  // ========================================================================
  function createAudio() {
    let ctx = null;
    let sfxOn = true;
    let bgmOn = false;
    let bgmTimer = null;
    let bgmStep = 0;

    function ensureCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function beep(freq, dur, type, vol, delay) {
      if (!sfxOn) return;
      const ac = ensureCtx();
      if (!ac) return;
      const t = ac.currentTime + (delay || 0);
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || "triangle";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    const melody = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 392.0];
    function startBgm() {
      stopBgm();
      const ac = ensureCtx();
      if (!ac || !bgmOn) return;
      bgmTimer = setInterval(() => {
        if (!bgmOn || ac.state !== "running") return;
        const f = melody[bgmStep % melody.length];
        bgmStep++;
        const t = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.026, t + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t);
        osc.stop(t + 0.45);
      }, 480);
    }

    function stopBgm() {
      if (bgmTimer) {
        clearInterval(bgmTimer);
        bgmTimer = null;
      }
    }

    return {
      isSfxOn: () => sfxOn,
      isBgmOn: () => bgmOn,
      toggleSfx: () => { sfxOn = !sfxOn; if (sfxOn) beep(660, 0.08, "sine", 0.08); return sfxOn; },
      toggleBgm: () => { bgmOn = !bgmOn; if (bgmOn) startBgm(); else stopBgm(); return bgmOn; },
      tick: () => beep(520, 0.045, "triangle", 0.055),
      warnTick: () => beep(880, 0.06, "square", 0.045),
      whoosh: () => { beep(290, 0.14, "sine", 0.06, 0); beep(410, 0.16, "sine", 0.05, 0.08); },
      correct: () => { beep(523.25, 0.12, "triangle", 0.14, 0); beep(659.25, 0.12, "triangle", 0.14, 0.09); beep(783.99, 0.24, "triangle", 0.16, 0.18); },
      wrong: () => { beep(240, 0.16, "sawtooth", 0.075, 0); beep(185, 0.25, "sawtooth", 0.075, 0.12); },
      finish: () => { [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => beep(f, 0.22, "triangle", 0.12, idx * 0.11)); }
    };
  }

  // ========================================================================
  // Main Mount Function
  // ========================================================================
  function mount(pack, rootEl) {
    const UI = { ...DEFAULT_UI, ...pack.ui };
    const audio = createAudio();
    const storeKey = pack.storagePrefix;
    const customBankKey = storeKey + "_custom_questions";
    const prefKey = storeKey + "_prefs";

    function loadJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    }

    function saveJSON(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }

    const defaultStats = {
      playerName: "",
      xp: 0,
      gamesPlayed: 0,
      totalCorrect: 0,
      totalAnswered: 0,
      stamps: [],
      missedIds: [],
      dailyBest: {}
    };

    const defaultPrefs = {
      lang: "bi", // Default to bilingual for immediate Taiwan+English Weiya usability
      theme: "",
      projector: false,
      mode: "daily",
      difficulty: "all",
      partyTeamCount: 4,
      partyRounds: 10,
      partyTimer: 20,
      partyTeamNames: ["A 隊 Team A", "B 隊 Team B", "C 隊 Team C", "D 隊 Team D", "E 隊 Team E", "F 隊 Team F"]
    };

    const state = {
      stats: Object.assign({}, defaultStats, loadJSON(storeKey, {})),
      prefs: Object.assign({}, defaultPrefs, loadJSON(prefKey, {})),
      questions: loadQuestions(),
      customBank: false,
      view: "lobby", // "lobby" | "play" | "results"
      lobbySimple: true,
      lobbyTab: "play", // "play" | "stats" | "bank"
      fastMode: false,
      // Active round
      session: null,
      // Question bank filter state
      bankFilter: { region: "all", category: "all", difficulty: "all", q: "" },
      // Timers & animation refs
      timerHandle: null,
      animTimers: []
    };

    function loadQuestions() {
      const custom = loadJSON(customBankKey, null);
      if (Array.isArray(custom) && custom.length > 0) {
        return custom;
      }
      return pack.defaultQuestions || [];
    }
    state.customBank = Array.isArray(loadJSON(customBankKey, null)) && loadJSON(customBankKey, null).length > 0;

    // A hub link can carry language and theme even on file:// pages with isolated storage.
    const query = new URLSearchParams(window.location.search);
    if (["zh", "bi", "en"].includes(query.get("lang"))) state.prefs.lang = query.get("lang");
    if (["light", "dark"].includes(query.get("theme"))) state.prefs.theme = query.get("theme");

    function savePrefs() { saveJSON(prefKey, state.prefs); }
    function saveStats() { saveJSON(storeKey, state.stats); }

    // Apply saved theme / projector immediately
    function applyBodyAttrs() {
      if (state.prefs.theme === "dark" || state.prefs.theme === "light") {
        document.documentElement.setAttribute("data-theme", state.prefs.theme);
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      document.body.setAttribute("data-view", state.view);
      updateMapControls();
      document.body.setAttribute("data-projector", state.prefs.projector ? "true" : "false");
      document.documentElement.lang = state.prefs.lang === "en" ? "en" : "zh-Hant-TW";
    }

    // Localization helpers
    function pickText(obj) {
      if (!obj) return "";
      if (state.prefs.lang === "zh") return obj.zh;
      if (state.prefs.lang === "en") return obj.en;
      return `${obj.zh} / ${obj.en}`;
    }

    function biHtml(obj, inline) {
      if (!obj) return "";
      const z = escapeHtml(obj.zh);
      const e = escapeHtml(obj.en);
      if (state.prefs.lang === "zh") return z;
      if (state.prefs.lang === "en") return e;
      if (inline) return `<span>${z}</span> <span class="bi-en">${e}</span>`;
      return `<span class="bi-block"><span>${z}</span><span class="bi-en">${e}</span></span>`;
    }

    function t(key, vars) {
      const entry = UI[key] || { zh: key, en: key };
      const fmt = (s) => {
        if (!vars) return s;
        return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
      };
      const zh = fmt(entry.zh);
      const en = fmt(entry.en);
      if (state.prefs.lang === "zh") return escapeHtml(zh);
      if (state.prefs.lang === "en") return escapeHtml(en);
      return `<span class="bi-block"><span>${escapeHtml(zh)}</span><span class="bi-en">${escapeHtml(en)}</span></span>`;
    }

    function tPlain(key, vars) {
      const entry = UI[key] || { zh: key, en: key };
      const fmt = (s) => {
        if (!vars) return s;
        return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
      };
      if (state.prefs.lang === "zh") return fmt(entry.zh);
      if (state.prefs.lang === "en") return fmt(entry.en);
      return `${fmt(entry.zh)} · ${fmt(entry.en)}`;
    }

    function getLevelInfo(xp) {
      const list = pack.levelTitles || [{ lv: 1, xp: 0, zh: "新手", en: "Rookie" }];
      let current = list[0];
      let next = null;
      for (let i = 0; i < list.length; i++) {
        if (xp >= list[i].xp) {
          current = list[i];
          next = list[i + 1] || null;
        }
      }
      const pct = next ? Math.min(100, Math.round(((xp - current.xp) / (next.xp - current.xp)) * 100)) : 100;
      return { current, next, pct };
    }

    function getScoreRank(score, maxScore) {
      const pct = maxScore > 0 ? (score / maxScore) * 100 : 0;
      for (const band of pack.scoreRanks) {
        if (pct >= band.minPct) return band;
      }
      return pack.scoreRanks[pack.scoreRanks.length - 1];
    }

    function clearTimers() {
      if (state.timerHandle) {
        clearInterval(state.timerHandle);
        state.timerHandle = null;
      }
      state.animTimers.forEach((id) => clearTimeout(id));
      state.animTimers = [];
      if (state.view !== "lobby") stopVehicle();
    }

    function schedule(fn, ms) {
      const id = setTimeout(fn, ms);
      state.animTimers.push(id);
      return id;
    }

    // Build static outer shell once so the SVG map never loses animations or DOM identity
    rootEl.innerHTML = `
      <div class="map-controls" role="toolbar" aria-label="Controls">
        <a class="pill-toggle" href="index.html" aria-label="總覽 / Hub" id="ctl-home">⌂ <span id="ctl-home-label"></span></a>
        <button class="icon-btn" id="ctl-bgm" type="button" aria-pressed="false" title="Music / 音樂">${SVG_ICONS.bgm}</button>
        <button class="icon-btn" id="ctl-sfx" type="button" aria-pressed="true" title="SFX / 音效">${SVG_ICONS.sfxOn}</button>
        <button class="icon-btn" id="ctl-theme" type="button" title="Light/Dark / 明暗主題">${SVG_ICONS.theme}</button>
        <div class="lang-switch" role="group" aria-label="Language">
          <button class="lang-btn" type="button" data-lang="zh">繁中</button>
          <button class="lang-btn" type="button" data-lang="en">EN</button>
          <button class="lang-btn" type="button" data-lang="bi">雙語</button>
        </div>
      </div>

      <div class="quiz-shell">
        <aside class="map-pane" id="map-pane">
          <div class="map-wrap" id="map-wrap">${pack.buildMapSVG(state.prefs.lang)}</div>
          <div class="map-caption" id="preview-text" aria-live="polite"></div>
        </aside>
        <main class="main-pane" id="main-pane">
          <div class="main-inner" id="main-inner"></div>
          <div class="map-status-bar" id="map-status-bar">
            <div class="status-pill"><span class="live-dot"></span><span id="status-text"></span></div>
          </div>
        </main>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    `;

    const svgEl = rootEl.querySelector(".map-svg");
    const mainInner = rootEl.querySelector("#main-inner");
    const toastEl = rootEl.querySelector("#toast");
    const statusText = rootEl.querySelector("#status-text");

    let toastTimer = null;
    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
    }

    function updateControlsChrome() {
      rootEl.querySelector("#ctl-home").href = "index.html?" + new URLSearchParams({ lang: state.prefs.lang, theme: state.prefs.theme });
      rootEl.querySelector("#ctl-home-label").textContent = state.prefs.lang === "en" ? "Hub" : state.prefs.lang === "zh" ? "總覽" : "總覽/Hub";
      rootEl.querySelector("#ctl-bgm").setAttribute("aria-pressed", String(audio.isBgmOn()));
      rootEl.querySelector("#ctl-sfx").setAttribute("aria-pressed", String(audio.isSfxOn()));
      rootEl.querySelector("#ctl-sfx").innerHTML = audio.isSfxOn() ? SVG_ICONS.sfxOn : SVG_ICONS.sfxOff;
      rootEl.querySelectorAll(".lang-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-lang") === state.prefs.lang);
      });
      statusText.textContent = tPlain("onlineReady", { n: state.questions.length });
      pack.updateMapLabels(svgEl, state.prefs.lang);
    }

    // The interactive preview never enters the quiz session or its score history.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mapPane = rootEl.querySelector("#map-pane");
    const previewText = rootEl.querySelector("#preview-text");
    let previewId = null;
    let travelFrame = null;

    function stampName(r) {
      if (r.code && state.prefs.lang === "bi") return `${r.cityZh} / ${r.cityEn} · ${r.code}`;
      return pickText({ zh: r.stampZh, en: r.stampEn });
    }

    function updateMapControls() {
      const enabled = state.view === "lobby";
      svgEl.querySelectorAll(".station-group").forEach((g) => {
        if (enabled) {
          g.setAttribute("role", "button");
          g.setAttribute("tabindex", "0");
          g.setAttribute("aria-pressed", String(g.dataset.region === previewId));
        } else {
          g.removeAttribute("role");
          g.removeAttribute("tabindex");
          g.removeAttribute("aria-pressed");
        }
      });
      previewText.hidden = !enabled;
      const dest = pack.regionMap[previewId];
      previewText.textContent = dest ? pickText(dest) + " · " + stampName(dest) : tPlain("preview");
    }

    function setMapStation(activeId, visitedIds, arrived = false) {
      const visitedSet = new Set(visitedIds || []);
      svgEl.querySelectorAll(".station-group").forEach((g) => {
        const id = g.dataset.region;
        g.classList.toggle("active", id === activeId);
        g.classList.toggle("visited", id !== activeId && visitedSet.has(id));
      });
      svgEl.querySelectorAll("[data-land]").forEach((area) => {
        area.classList.toggle("current-country", area.dataset.land === activeId);
      });
      const p = pack.regionMap[activeId];
      svgEl.querySelector("#active-pulse").innerHTML = p && arrived
        ? `<circle class="pulse-ring" cx="${p.x}" cy="${p.y}" r="12"/>` : "";
    }

    function stopVehicle() {
      if (travelFrame !== null) cancelAnimationFrame(travelFrame);
      travelFrame = null;
      svgEl.querySelector("#vehicle-layer").replaceChildren();
    }

    function clearMapJourney() {
      previewId = null;
      stopVehicle();
      svgEl.querySelector("#route-history").replaceChildren();
      setMapStation(null, []);
      updateMapControls();
    }

    // Top-down silhouettes point along the positive x axis before rotation.
    function vehicleSvg(mode) {
      if (mode === "plane") {
        return `<g stroke="#11394a" stroke-width="1.7" stroke-linejoin="round">
          <path fill="#fffdf2" d="M23 0Q22-4 10-4H5L-6-21H-11L-7-4-15-3-20-10H-23L-21 0-23 10H-20L-15 3-7 4-11 21H-6L5 4H10Q22 4 23 0Z"/>
          <path d="M13-3L16 0 13 3" fill="none"/><path d="M-20-1H-11V1H-20Z" fill="#fd693a" stroke="none"/>
        </g>`;
      }
      const express = mode === "hsr";
      return `<g stroke="#123a49" stroke-width="2" stroke-linejoin="round">
        <path d="${express ? "M-20-8H4Q14-8 22 0Q14 8 4 8H-20Z" : "M-20-9H15Q20-9 20-4V4Q20 9 15 9H-20Z"}" fill="${express ? "#fffef4" : "#1d659e"}"/>
        <path d="M-18-5H5M-18 5H5" stroke="${express ? "#ff5825" : "#ffc440"}" stroke-width="3"/>
        <path d="M7-5Q12-4 14 0Q12 4 7 5Z" fill="${express ? "#155473" : "#ecfbff"}" stroke="none"/>
        <path d="M-12-2V2M-6-2V2M0-2V2" stroke="${express ? "#173e54" : "white"}" stroke-width="3"/>
      </g>`;
    }

    function animateVehicle(route, fast, onDone) {
      stopVehicle();
      const layer = svgEl.querySelector("#vehicle-layer");
      const history = svgEl.querySelector("#route-history");
      const pts = route.points;
      if (!pts || pts.length < 2) {
        onDone();
        return;
      }

      const d = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
      layer.innerHTML = `
        <path class="route-edge" d="${d}"/>
        <path class="route-current" d="${d}"/>
        <g id="moving-v">${vehicleSvg(route.mode)}</g>`;
      const path = layer.querySelector(".route-current");
      const edge = layer.querySelector(".route-edge");
      const mv = layer.querySelector("#moving-v");
      const length = path.getTotalLength();
      const duration = fast ? 265 : Math.min(1450, 620 + length * 1.3);
      const start = performance.now();
      path.style.strokeDasharray = edge.style.strokeDasharray = length;
      const flight = route.mode === "plane";
      let track = mainInner.querySelector(".journey-progress");

      function step(now) {
        const p = reducedMotion.matches ? 1 : Math.max(0, Math.min(1, (now - start) / duration));
        // A short acceleration and braking zone with a steady cruising speed.
        const t = p < 0.2 ? p * p * 3.125 : p > 0.8 ? 1 - (1 - p) ** 2 * 3.125 : (p - 0.1) / 0.8;
        const dist = length * t;
        if (track && !track.isConnected) track = mainInner.querySelector(".journey-progress");
        if (track) track.style.transform = `scaleX(${t})`;
        if (p >= 1) {
          path.removeAttribute("style");
          path.setAttribute("class", "route-trail");
          history.appendChild(path);
          layer.replaceChildren();
          travelFrame = null;
          onDone();
          return;
        }

        path.style.strokeDashoffset = edge.style.strokeDashoffset = length - dist;
        const pos = path.getPointAtLength(dist);
        const back = path.getPointAtLength(Math.max(0, dist - 10));
        const front = path.getPointAtLength(Math.min(length, dist + 10));
        const angle = Math.atan2(front.y - back.y, front.x - back.x) * 180 / Math.PI;
        const scale = flight ? 0.88 + Math.sin(Math.PI * t) * 0.46 : 1;
        mv.setAttribute("transform", `translate(${pos.x},${pos.y}) rotate(${angle}) scale(${scale})`);
        travelFrame = requestAnimationFrame(step);
      }
      step(start);
    }

    function previewStation(event) {
      if (state.view !== "lobby") return;
      const id = event.target.closest(".station-group")?.dataset.region || event.target.dataset.land;
      if (!id || !pack.regionMap[id]) return;
      if (event.type === "keydown") {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        if (event.repeat) return;
      }
      const from = previewId || departureFor(id);
      previewId = id;
      updateMapControls();
      svgEl.querySelector("#route-history").replaceChildren();
      setMapStation(id, [from]);
      animateVehicle(pack.computeRoute(from, id), false, () => setMapStation(id, [from], true));
    }
    svgEl.addEventListener("click", previewStation);
    svgEl.addEventListener("keydown", previewStation);
    const mapVisibility = new IntersectionObserver(([entry]) => {
      mapPane.classList.toggle("offscreen", !entry.isIntersecting);
    });
    mapVisibility.observe(mapPane);

    // Wire persistent header controls
    rootEl.querySelector("#ctl-bgm").addEventListener("click", () => {
      audio.toggleBgm();
      updateControlsChrome();
    });
    rootEl.querySelector("#ctl-sfx").addEventListener("click", () => {
      audio.toggleSfx();
      updateControlsChrome();
    });
    rootEl.querySelector("#ctl-theme").addEventListener("click", () => {
      const isDark = state.prefs.theme === "dark" ||
        (!state.prefs.theme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      state.prefs.theme = isDark ? "light" : "dark";
      savePrefs();
      updateControlsChrome();
      applyBodyAttrs();
    });
    rootEl.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.prefs.lang = btn.getAttribute("data-lang");
        savePrefs();
        applyBodyAttrs();
        updateControlsChrome();
        reRenderCurrentView(true);
      });
    });

    // Global keyboard shortcuts (1-4 answer, Enter/Space next)
    window.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT")) return;
      if (state.view !== "play" || !state.session) return;
      if (state.session.phase === "question" && !state.session.paused) {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const idx = Number(e.key) - 1;
          const btn = mainInner.querySelector(`[data-opt-idx="${idx}"]`);
          if (btn && !btn.disabled) {
            e.preventDefault();
            submitAnswer(idx);
          }
        }
      } else if (state.session.phase === "feedback") {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          advanceQuestion();
        }
      }
    });

    // ======================================================================
    // Rendering Views
    // ======================================================================
    function reRenderCurrentView(preservePhase) {
      applyBodyAttrs();
      if (state.view === "lobby") {
        renderLobby();
      } else if (state.view === "play" && state.session) {
        if (preservePhase && state.session.phase === "question") {
          renderQuestion(true);
        } else if (preservePhase && state.session.phase === "feedback") {
          renderFeedback();
        } else if (preservePhase && state.session.phase === "wheel") {
          renderWheelStage();
        } else if (preservePhase && state.session.phase === "draw") {
          renderDrawStage(state.session.currentRegion);
        } else if (preservePhase && state.session.phase === "travel") {
          renderTravelStage(state.session.currentRoute);
        } else {
          renderQuestion(false);
        }
      } else if (state.view === "results") {
        renderResults();
      }
    }

    function renderHeroHeader() {
      const titleHtml = state.prefs.lang === "bi"
        ? `${escapeHtml(pack.title.zh)}<span class="title-bi">${escapeHtml(pack.title.en)}</span>`
        : escapeHtml(state.prefs.lang === "en" ? pack.title.en : pack.title.zh);
      return `
        <header class="hero-header">
          ${pack.eyebrow ? `<div class="hero-eyebrow">${escapeHtml(pickText(pack.eyebrow))}</div>` : ""}
          <h1 class="hero-title">${titleHtml}</h1>
          <p class="hero-subtitle">${biHtml(pack.subtitle)}</p>
        </header>
      `;
    }

    function renderLobby() {
      clearTimers();
      state.view = "lobby";
      applyBodyAttrs();
      updateControlsChrome();

      if (state.lobbySimple) {
        mainInner.innerHTML = `
          ${renderHeroHeader()}
          <section class="panel quick-play">
            ${pack.boardingPass && !state.customBank ? pack.boardingPass(state.prefs.lang) : ""}
            <button class="btn-go" id="btn-quick-start" type="button">${t("startNow")}</button>
            <p class="simple-note">${t("dailyIntro")}</p>
          </section>
          <div class="center-row">
            <button class="btn-link" id="btn-show-full" type="button">${t("allModesLink")}</button>
          </div>
        `;
        mainInner.querySelector("#btn-quick-start").addEventListener("click", () => startGame("daily"));
        mainInner.querySelector("#btn-show-full").addEventListener("click", () => {
          state.lobbySimple = false;
          renderLobby();
        });
        return;
      }

      const tabBar = `
        <nav class="lobby-nav" role="tablist">
          <button class="tab-btn ${state.lobbyTab === "play" ? "active" : ""}" data-tab="play" type="button">${t("tabPlay")}</button>
          <button class="tab-btn ${state.lobbyTab === "stats" ? "active" : ""}" data-tab="stats" type="button">${t("tabStats")}</button>
          <button class="tab-btn ${state.lobbyTab === "bank" ? "active" : ""}" data-tab="bank" type="button">${t("tabBank")}</button>
        </nav>
      `;

      let tabContent = "";
      if (state.lobbyTab === "play") tabContent = renderPlayTab();
      else if (state.lobbyTab === "stats") tabContent = renderStatsTab();
      else tabContent = renderBankTab();

      mainInner.innerHTML = `${renderHeroHeader()}${tabBar}${tabContent}`;

      mainInner.querySelectorAll("[data-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.lobbyTab = btn.getAttribute("data-tab");
          renderLobby();
        });
      });

      if (state.lobbyTab === "play") bindPlayTab();
      else if (state.lobbyTab === "bank") bindBankTab();
    }

    function teamName(i) {
      const saved = state.prefs.partyTeamNames[i];
      if (!pack.keepPartyLanguage) return saved || `Team ${i+1}`;
      const letter = String.fromCharCode(65 + i);
      if (saved && saved !== `${letter} 隊 Team ${letter}`) return saved;
      return pickText({ zh: letter + " 隊", en: "Team " + letter });
    }

    function renderPlayTab() {
      const lv = getLevelInfo(state.stats.xp);
      const mode = state.prefs.mode;
      const diff = state.prefs.difficulty;
      const missedCount = (state.stats.missedIds || []).filter((id) => state.questions.some((q) => q.id === id)).length;

      const modes = [
        { id: "daily", icon: "📅", title: "modeDaily", desc: "modeDailyDesc" },
        { id: "timed", icon: "⏱️", title: "modeTimed", desc: "modeTimedDesc" },
        { id: "leisure", icon: "🌿", title: "modeLeisure", desc: "modeLeisureDesc" },
        { id: "party", icon: "🎉", title: "modeParty", desc: "modePartyDesc", badge: true }
      ];

      const modeCards = modes.map((m) => `
        <button type="button" class="mode-card ${mode === m.id ? "active" : ""}" data-mode="${m.id}">
          <div class="mode-card-title">
            <span>${m.icon}</span>
            <span>${tPlain(m.title)}</span>
            ${m.badge ? `<span class="party-tag">${escapeHtml(pickText(UI.partyBadge))}</span>` : ""}
          </div>
          <div class="mode-card-desc">${escapeHtml(pickText(UI[m.desc]))}</div>
        </button>
      `).join("");

      const diffChips = pack.difficulties.map((d) => `
        <button type="button" class="chip-btn ${diff === d.id ? "active" : ""}" data-diff="${d.id}">${escapeHtml(pickText(d))}</button>
      `).join("");

      let extraSettings = "";
      if (mode === "timed" || mode === "leisure" || mode === "party") {
        extraSettings += `
          <div class="section-label">${tPlain("difficulty")}</div>
          <div class="chip-row">${diffChips}</div>
        `;
      }

      if (mode === "party") {
        const countChips = [2, 3, 4, 5, 6].map((n) => `
          <button type="button" class="chip-btn ${state.prefs.partyTeamCount === n ? "active" : ""}" data-team-count="${n}">${n}</button>
        `).join("");
        const roundChips = [5, 10, 15, 20].map((n) => `
          <button type="button" class="chip-btn ${state.prefs.partyRounds === n ? "active" : ""}" data-rounds="${n}">${n}</button>
        `).join("");
        const timerChips = [15, 20, 30, 0].map((s) => `
          <button type="button" class="chip-btn ${state.prefs.partyTimer === s ? "active" : ""}" data-ptimer="${s}">${s === 0 ? escapeHtml(pickText(UI.timerOff)) : `${s}s`}</button>
        `).join("");
        const teamInputs = Array.from({ length: state.prefs.partyTeamCount }).map((_, i) => `
          <div class="team-input-wrap">
            <span class="team-swatch" style="background:${TEAM_COLORS[i]}"></span>
            <input class="text-input" type="text" maxlength="14" data-team-name="${i}" value="${escapeHtml(teamName(i))}" aria-label="Team ${i + 1} name"/>
          </div>
        `).join("");

        extraSettings += `
          <div class="panel-soft" style="margin-bottom:14px">
            <div class="section-label">${tPlain("teamCount")}</div>
            <div class="chip-row">${countChips}</div>
            <div class="team-setup-grid">${teamInputs}</div>
            <div class="section-label">${tPlain("roundsCount")}</div>
            <div class="chip-row">${roundChips}</div>
            <div class="section-label">${tPlain("timerSetting")}</div>
            <div class="chip-row" style="margin-bottom:10px">${timerChips}</div>
            <label class="toggle-line" style="margin-bottom:0;cursor:pointer">
              <span>🖥️ ${tPlain("projectorToggle")}</span>
              <input type="checkbox" id="chk-projector" ${state.prefs.projector ? "checked" : ""} style="width:20px;height:20px;accent-color:var(--or)"/>
            </label>
          </div>
        `;
      }

      const startBtnKey = mode === "daily" ? "startDailyBtn" : mode === "timed" ? "startTimedBtn" : mode === "leisure" ? "startLeisureBtn" : "startPartyBtn";

      return `
        <section class="panel panel-tight">
          <div class="profile-bar">
            <div class="level-badge">Lv.${lv.current.lv} · ${escapeHtml(pickText(lv.current))}</div>
            <div class="tabular" style="font-size:0.84rem;font-weight:800;color:var(--soft)">${state.stats.xp} XP</div>
          </div>
          <div class="xp-track"><div class="xp-fill" style="transform:scaleX(${lv.pct / 100})"></div></div>
        </section>

        <section class="panel">
          <div class="section-label">${tPlain("chooseMode")}</div>
          <div class="mode-grid">${modeCards}</div>

          ${extraSettings}

          ${mode !== "party" ? `
            <div class="field-row">
              <label for="player-name-input" class="section-label" style="margin:0;white-space:nowrap">${tPlain("playerName")}</label>
              <input id="player-name-input" class="text-input" type="text" maxlength="16" placeholder="${escapeHtml(pickText(UI.playerPlaceholder))}" value="${escapeHtml(state.stats.playerName || "")}" />
            </div>
          ` : ""}

          <button class="btn-go" id="btn-start-mode" type="button">${t(startBtnKey)}</button>

          ${missedCount > 0 ? `
            <div class="center-row" style="margin-top:12px">
              <button class="btn-ghost btn-sm" id="btn-review-missed" type="button">
                📒 ${tPlain("reviewMissedBtn")} (${missedCount})
              </button>
            </div>
          ` : ""}
        </section>
      `;
    }

    function bindPlayTab() {
      mainInner.querySelectorAll("[data-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.prefs.mode = btn.getAttribute("data-mode");
          if (!pack.keepPartyLanguage && state.prefs.mode === "party" && state.prefs.lang !== "bi") {
            state.prefs.lang = "bi";
            updateControlsChrome();
          }
          savePrefs();
          renderLobby();
        });
      });
      mainInner.querySelectorAll("[data-diff]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.prefs.difficulty = btn.getAttribute("data-diff");
          savePrefs();
          renderLobby();
        });
      });
      mainInner.querySelectorAll("[data-team-count]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.prefs.partyTeamCount = Number(btn.getAttribute("data-team-count"));
          savePrefs();
          renderLobby();
        });
      });
      mainInner.querySelectorAll("[data-rounds]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.prefs.partyRounds = Number(btn.getAttribute("data-rounds"));
          savePrefs();
          renderLobby();
        });
      });
      mainInner.querySelectorAll("[data-ptimer]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.prefs.partyTimer = Number(btn.getAttribute("data-ptimer"));
          savePrefs();
          renderLobby();
        });
      });
      mainInner.querySelectorAll("[data-team-name]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const idx = Number(inp.getAttribute("data-team-name"));
          state.prefs.partyTeamNames[idx] = inp.value;
          savePrefs();
        });
      });
      const proj = mainInner.querySelector("#chk-projector");
      if (proj) {
        proj.addEventListener("change", () => {
          state.prefs.projector = proj.checked;
          savePrefs();
          applyBodyAttrs();
        });
      }
      const nameInp = mainInner.querySelector("#player-name-input");
      if (nameInp) {
        nameInp.addEventListener("input", () => {
          state.stats.playerName = nameInp.value.trim();
          saveStats();
        });
      }
      mainInner.querySelector("#btn-start-mode").addEventListener("click", () => startGame(state.prefs.mode));
      const rev = mainInner.querySelector("#btn-review-missed");
      if (rev) rev.addEventListener("click", () => startReviewRound());
    }

    function renderStatsTab() {
      const owned = new Set(state.stats.stamps || []);
      const stampTiles = pack.regions.map((r) => `
        <div class="stamp-tile ${owned.has(r.id) ? "owned" : ""}">
          <div class="stamp-icon">${r.icon}</div>
          <div class="stamp-county">${escapeHtml(pickText(r))}</div>
          <div class="stamp-name">${escapeHtml(r.code ? stampName(r) : state.prefs.lang === "en" ? r.stampEn : r.stampZh)}</div>
        </div>
      `).join("");

      return `
        <section class="panel">
          <div class="stats-summary">
            <div class="stat-tile">
              <div class="stat-num tabular">${owned.size}/${pack.regions.length}</div>
              <div class="stat-label">${tPlain("stampsCollected")}</div>
            </div>
            <div class="stat-tile">
              <div class="stat-num tabular">${state.stats.gamesPlayed || 0}</div>
              <div class="stat-label">${tPlain("gamesPlayed")}</div>
            </div>
            <div class="stat-tile">
              <div class="stat-num tabular">${state.stats.totalCorrect || 0}</div>
              <div class="stat-label">${tPlain("totalCorrect")}</div>
            </div>
          </div>
          <div class="stamps-grid">${stampTiles}</div>
        </section>
      `;
    }

    function renderBankTab() {
      const f = state.bankFilter;
      const filtered = state.questions.filter((item) => {
        if (f.region !== "all" && item.region !== f.region) return false;
        if (f.category !== "all" && item.category !== f.category) return false;
        if (f.difficulty !== "all" && item.difficulty !== f.difficulty) return false;
        if (f.q) {
          const needle = f.q.toLowerCase();
          const hay = `${item.zh.q} ${item.en.q} ${item.zh.opts[item.ans]} ${item.en.opts[item.ans]}`.toLowerCase();
          if (!hay.includes(needle)) return false;
        }
        return true;
      });

      const regionOpts = `<option value="all">${escapeHtml(pickText(UI.allRegions))}</option>` +
        pack.regions.map((r) => `<option value="${r.id}" ${f.region === r.id ? "selected" : ""}>${escapeHtml(pickText(r))}</option>`).join("");
      const catOpts = `<option value="all">${escapeHtml(pickText(UI.allCats))}</option>` +
        pack.categories.map((c) => `<option value="${c.id}" ${f.category === c.id ? "selected" : ""}>${escapeHtml(pickText(c))}</option>`).join("");
      const diffOpts = pack.difficulties.map((d) => `<option value="${d.id}" ${f.difficulty === d.id ? "selected" : ""}>${escapeHtml(pickText(d))}</option>`).join("");

      const catMap = Object.fromEntries(pack.categories.map((c) => [c.id, c]));
      const itemsHtml = filtered.length === 0
        ? `<div style="padding:20px;text-align:center;color:var(--soft)">${tPlain("noQuestionsMatch")}</div>`
        : filtered.slice(0, 120).map((item) => {
            const reg = pack.regionMap[item.region];
            const cat = catMap[item.category];
            const qText = state.prefs.lang === "en" ? item.en.q : item.zh.q;
            const qSub = state.prefs.lang === "bi" ? `<div class="bi-en" style="margin-top:2px">${escapeHtml(item.en.q)}</div>` : "";
            const ansText = state.prefs.lang === "en" ? item.en.opts[item.ans] : (state.prefs.lang === "zh" ? item.zh.opts[item.ans] : `${item.zh.opts[item.ans]} / ${item.en.opts[item.ans]}`);
            return `
              <div class="bank-item">
                <div class="bank-item-meta">
                  <span>${escapeHtml(reg ? pickText(reg) : item.region)}</span>
                  <span>·</span>
                  <span>${escapeHtml(cat ? pickText(cat) : item.category)}</span>
                  <span>·</span>
                  <span>${escapeHtml(item.difficulty)}</span>
                </div>
                <div class="bank-item-q">${escapeHtml(qText)}${qSub}</div>
                <div class="bank-item-a">✓ ${escapeHtml(pickText(UI.answerLabel))}: ${escapeHtml(ansText)}</div>
              </div>
            `;
          }).join("");

      return `
        <section class="panel">
          <p class="simple-note" style="text-align:left;margin:0 0 12px">
            ${tPlain(state.customBank ? "customActive" : "defaultActive", { n: state.questions.length })}
          </p>
          <div class="bank-filters">
            <select class="select-input" id="bf-region">${regionOpts}</select>
            <select class="select-input" id="bf-cat">${catOpts}</select>
            <select class="select-input" id="bf-diff">${diffOpts}</select>
          </div>
          <div class="field-row">
            <input class="text-input" id="bf-search" type="search" placeholder="${escapeHtml(pickText(UI.searchPlaceholder))}" value="${escapeHtml(f.q)}" />
          </div>
          <div class="bank-list">${itemsHtml}</div>
          <div class="field-row" style="margin-top:14px;margin-bottom:0">
            <button class="btn-blue btn-sm" id="btn-export-json" type="button">⬇ ${tPlain("exportJson")}</button>
            <label class="btn-ghost btn-sm" style="cursor:pointer">
              ⬆ ${tPlain("importJson")}
              <input type="file" id="inp-import-json" accept="application/json,.json" hidden />
            </label>
            ${state.customBank ? `<button class="btn-ghost btn-sm" id="btn-reset-bank" type="button">↺ ${tPlain("resetBank")}</button>` : ""}
          </div>
        </section>
      `;
    }

    function bindBankTab() {
      const bindSelect = (id, key) => {
        mainInner.querySelector(id).addEventListener("change", (e) => {
          state.bankFilter[key] = e.target.value;
          renderLobby();
        });
      };
      bindSelect("#bf-region", "region");
      bindSelect("#bf-cat", "category");
      bindSelect("#bf-diff", "difficulty");
      const search = mainInner.querySelector("#bf-search");
      search.addEventListener("input", () => {
        state.bankFilter.q = search.value;
        const pos = search.selectionStart;
        renderLobby();
        const next = mainInner.querySelector("#bf-search");
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
      mainInner.querySelector("#btn-export-json").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(state.questions, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${pack.id}-questions.json`;
        a.click();
        URL.revokeObjectURL(url);
      });
      mainInner.querySelector("#inp-import-json").addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            const valid = Array.isArray(parsed) && parsed.length > 0 && parsed.every((it) =>
              it && it.region && it.category && Number.isInteger(it.ans) && it.ans >= 0 && it.ans <= 3 &&
              it.zh && Array.isArray(it.zh.opts) && it.zh.opts.length === 4 &&
              it.en && Array.isArray(it.en.opts) && it.en.opts.length === 4
            );
            if (!valid) {
              showToast(state.prefs.lang === "en" ? "Invalid question JSON format." : "JSON 格式不符合題庫規範（需包含 zh/en 4 選項）。");
              return;
            }
            saveJSON(customBankKey, parsed);
            state.questions = parsed;
            state.customBank = true;
            updateControlsChrome();
            showToast(state.prefs.lang === "en" ? `Imported ${parsed.length} questions!` : `已匯入 ${parsed.length} 題自訂題庫！`);
            renderLobby();
          } catch (err) {
            showToast(state.prefs.lang === "en" ? "Could not parse JSON file." : "無法解析 JSON 檔案。");
          }
        };
        reader.readAsText(file);
      });
      const resetBtn = mainInner.querySelector("#btn-reset-bank");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          try { localStorage.removeItem(customBankKey); } catch (e) {}
          state.questions = pack.defaultQuestions;
          state.customBank = false;
          updateControlsChrome();
          renderLobby();
        });
      }
    }

    // ======================================================================
    // Game Session Lifecycle
    // ======================================================================
    function buildQuestionPool(mode, count) {
      let pool = state.questions.slice();
      if (mode !== "daily" && state.prefs.difficulty !== "all") {
        const filtered = pool.filter((q) => q.difficulty === state.prefs.difficulty);
        if (filtered.length >= 3) pool = filtered;
      }
      const rng = mode === "daily" ? mulberry32(hashSeed(`${pack.id}-${todayStr()}`)) : undefined;
      const shuffled = shuffle(pool, rng);
      // Move one matching question to the front without changing the pool size.
      // Custom banks and missed-question reviews keep their own itinerary.
      if (pack.firstStop && !state.customBank) {
        const index = shuffled.findIndex((q) => q.region === pack.firstStop);
        if (index > 0) shuffled.unshift(shuffled.splice(index, 1)[0]);
      }
      return pickDistinctRegions(shuffled, Math.min(count, pool.length));
    }

    function pickDistinctRegions(list, count) {
      const chosen = [];
      const usedRegions = new Set();
      for (const item of list) {
        if (chosen.length >= count) break;
        if (!usedRegions.has(item.region)) {
          chosen.push(item);
          usedRegions.add(item.region);
        }
      }
      for (const item of list) {
        if (chosen.length >= count) break;
        if (!chosen.includes(item)) chosen.push(item);
      }
      return chosen;
    }

    function startGame(mode) {
      clearTimers();
      clearMapJourney();
      let totalQ = mode === "daily" ? 5 : mode === "party" ? state.prefs.partyRounds : 10;
      let timerSec = mode === "leisure" ? 0 : mode === "party" ? state.prefs.partyTimer : 20;
      const qs = buildQuestionPool(mode, totalQ);
      const teams = mode === "party"
        ? Array.from({ length: state.prefs.partyTeamCount }).map((_, i) => ({
            id: i,
            name: teamName(i).trim() || `Team ${i + 1}`,
            color: TEAM_COLORS[i],
            score: 0
          }))
        : null;

      state.session = {
        mode,
        isPractice: false,
        date: todayStr(),
        questions: qs,
        idx: 0,
        score: 0,
        correct: 0,
        streak: 0,
        bestStreak: 0,
        lifelinesLeft: 2,
        timerSec,
        timeLeft: timerSec,
        paused: false,
        phase: "draw", // draw | travel | wheel | question | feedback
        prevRegion: null,
        currentRegion: qs[0].region,
        currentRoute: null,
        visitedRegions: [],
        results: [], // { q, chosenIdx, correct, pts, timedOut, awardedTeam }
        eliminated: [],
        newStamps: [],
        teams,
        wheelAngle: 0
      };
      state.view = "play";
      applyBodyAttrs();
      runQuestionIntro();
    }

    function startReviewRound() {
      const missedSet = new Set(state.stats.missedIds || []);
      const qs = state.questions.filter((q) => missedSet.has(q.id)).slice(0, 10);
      if (!qs.length) return;
      clearTimers();
      clearMapJourney();
      state.session = {
        mode: "review",
        isPractice: true,
        date: todayStr(),
        questions: qs,
        idx: 0,
        score: 0,
        correct: 0,
        streak: 0,
        bestStreak: 0,
        lifelinesLeft: 2,
        timerSec: 0,
        timeLeft: 0,
        paused: false,
        phase: "draw",
        prevRegion: null,
        currentRegion: qs[0].region,
        currentRoute: null,
        visitedRegions: [],
        results: [],
        eliminated: [],
        newStamps: [],
        teams: null,
        wheelAngle: 0
      };
      state.view = "play";
      applyBodyAttrs();
      runQuestionIntro();
    }

    function currentQ() {
      return state.session.questions[state.session.idx];
    }

    function renderGameHeader(showRegion) {
      const s = state.session;
      const q = currentQ();
      const reg = pack.regionMap[q.region];
      const progSegs = s.questions.map((_, i) => {
        if (i < s.results.length) return `<span class="prog-seg ${s.results[i].correct ? "y" : "n"}"></span>`;
        if (i === s.idx) return `<span class="prog-seg cur"></span>`;
        return `<span class="prog-seg"></span>`;
      }).join("");

      const plateLeft = showRegion && reg
        ? (state.prefs.lang === "bi" ? `<span>${escapeHtml(reg.zh)}</span><span class="bi-en">${escapeHtml(reg.en)}</span>` : escapeHtml(pickText(reg)))
        : `<span>?</span>`;
      const progLabel = t("questionProg", { i: s.idx + 1, n: s.questions.length });

      let rightScore = `
        <div class="score-box tabular">
          <div class="score-val">${s.score} ${escapeHtml(pickText(UI.scoreUnit))}</div>
          <div class="score-sub">${escapeHtml(tPlain("correctCount", { n: s.correct }))}</div>
        </div>
      `;
      if (s.mode === "party") {
        rightScore = `
          <button class="pill-toggle" id="btn-fast-top" type="button">
            ⚡ ${escapeHtml(pickText(state.fastMode ? UI.fastOn : UI.fastBtn))}
          </button>
        `;
      }

      let partyBoard = "";
      if (s.mode === "party" && s.teams) {
        const maxS = Math.max(...s.teams.map((tm) => tm.score));
        partyBoard = `<div class="party-board">` + s.teams.map((tm) => `
          <div class="team-pill ${maxS > 0 && tm.score === maxS ? "leading" : ""}">
            <span class="team-pill-left"><span class="team-swatch" style="background:${tm.color}"></span>${escapeHtml(tm.name)}</span>
            <span class="team-pill-score tabular">${tm.score}</span>
          </div>
        `).join("") + `</div>`;
      }

      return `
        <div class="game-top">
          <div class="plate">
            <div class="plate-left">${plateLeft}</div>
            <div class="plate-right">${progLabel}</div>
          </div>
          ${rightScore}
        </div>
        <div class="prog" aria-label="Progress">${progSegs}</div>
        ${partyBoard}
      `;
    }

    function bindHeaderFast() {
      const controls = mainInner.querySelectorAll("#btn-fast-top, #btn-fast-stage, #btn-fast-q");
      controls.forEach((button) => {
        button.setAttribute("aria-pressed", String(state.fastMode));
        button.addEventListener("click", () => {
          state.fastMode = !state.fastMode;
          controls.forEach((el) => {
            el.textContent = `⚡ ${pickText(state.fastMode ? UI.fastOn : UI.fastBtn)}`;
            el.setAttribute("aria-pressed", String(state.fastMode));
          });
        });
      });
    }

    // Step 1: Location Draw
    function runQuestionIntro() {
      clearTimers();
      const s = state.session;
      const q = currentQ();
      s.phase = "draw";
      s.currentRegion = null;
      s.eliminated = [];
      s.arrived = false;
      mapPane.dataset.phase = "draw";
      window.scrollTo({ top: 0, behavior: "instant" });
      renderDrawStage(null);
      let step = 0;
      function tickDraw() {
        if (state.session !== s || state.view !== "play" || s.phase !== "draw") return;
        const fast = state.fastMode;
        const final = reducedMotion.matches || ++step >= (fast ? 3 : 8);
        // Cycle through spaced-out stops; the question pool alone determines the result.
        const candidate = pack.regions[(s.idx + 7 * step) % pack.regions.length];
        s.currentRegion = final ? q.region : candidate.id;
        updateDrawCard(s.currentRegion);
        setMapStation(s.currentRegion, s.visitedRegions);
        if (final) {
          mainInner.querySelector("#draw-sign").classList.add("drawn");
          audio.whoosh();
          schedule(runTravel, fast || reducedMotion.matches ? 100 : 370);
        } else {
          audio.tick();
          schedule(tickDraw, fast ? 60 : 75 + step * 11);
        }
      }
      tickDraw();
    }

    function renderDrawStage(regId) {
      mainInner.innerHTML = `
        ${renderGameHeader(false)}
        <section class="panel stage-card">
          <h2 class="stage-title">${t("drawing")}</h2>
          <div class="big-sign" id="draw-sign">
            <div class="big-sign-zh" id="draw-zh"></div>
            <div class="big-sign-en" id="draw-en"></div>
            <div class="big-sign-stamp" id="draw-stamp"></div>
          </div>
          <div class="center-row">
            <button class="btn-ghost btn-sm" id="btn-fast-stage" type="button">⚡ ${escapeHtml(pickText(state.fastMode ? UI.fastOn : UI.fastBtn))}</button>
          </div>
        </section>
      `;
      updateDrawCard(regId);
      bindHeaderFast();
    }

    function updateDrawCard(regId) {
      const r = pack.regionMap[regId];
      if (!r) return;
      mainInner.querySelector("#draw-zh").textContent = state.prefs.lang === "en" ? r.en : r.zh;
      mainInner.querySelector("#draw-en").textContent = state.prefs.lang === "bi" ? r.en : "";
      mainInner.querySelector("#draw-stamp").textContent = stampName(r);
    }

    // Step 2: Travel Animation (HSR / TRA / Plane)
    function departureFor(id) {
      const first = pack.regions[0].id;
      return id === first && pack.regions[1] ? pack.regions[1].id : first;
    }

    function runTravel() {
      const s = state.session;
      const q = currentQ();
      s.phase = "travel";
      mapPane.dataset.phase = "travel";
      s.departure = s.prevRegion || departureFor(q.region);
      const route = pack.computeRoute(s.departure, q.region);
      s.currentRoute = route;
      renderTravelStage(route);
      animateVehicle(route, state.fastMode, () => {
        s.prevRegion = q.region;
        s.arrived = true;
        if (!s.visitedRegions.includes(q.region)) s.visitedRegions.push(q.region);
        setMapStation(q.region, s.visitedRegions, true);
        const panel = mainInner.querySelector(".journey");
        panel.classList.add("arrived");
        panel.querySelector(".stage-title").innerHTML = t("arrived");
        schedule(runWheel, state.fastMode ? 90 : 410);
      });
    }

    function renderTravelStage(route) {
      const s = state.session;
      const from = pack.regionMap[s.departure];
      const to = pack.regionMap[currentQ().region];
      const label = { zh: route.labelZh, en: route.labelEn };
      const travelLabel = label.zh === label.en ? label.en : pickText(label);
      mainInner.innerHTML = `
        ${renderGameHeader(true)}
        <section class="panel stage-card journey ${s.arrived ? "arrived" : ""}">
          <h2 class="stage-title">${t(s.arrived ? "arrived" : "traveling")}</h2>
          <div class="journey-stops">
            <div>${biHtml(from || label)}</div>
            <svg width="52" height="44" viewBox="-26 -22 52 44" aria-hidden="true">
              ${route.mode === "stay" ? '<circle r="9" fill="var(--or)"/>' : vehicleSvg(route.mode)}
            </svg>
            <div>${biHtml(to || label)}</div>
          </div>
          <div class="journey-track"><div class="journey-progress"></div></div>
          <div class="travel-badge">${escapeHtml(travelLabel)}</div>
        </section>
      `;
      bindHeaderFast();
    }

    // Step 3: 6-Slice SVG Topic Wheel
    function buildWheelSVG() {
      const cats = pack.categories;
      const n = cats.length;
      const sliceDeg = 360 / n;
      const cx = 140, cy = 140, rad = 132;
      const slices = cats.map((cat, i) => {
        const a0 = (i * sliceDeg - 90) * (Math.PI / 180);
        const a1 = ((i + 1) * sliceDeg - 90) * (Math.PI / 180);
        const x0 = cx + rad * Math.cos(a0);
        const y0 = cy + rad * Math.sin(a0);
        const x1 = cx + rad * Math.cos(a1);
        const y1 = cy + rad * Math.sin(a1);
        const mid = ((i + 0.5) * sliceDeg - 90) * (Math.PI / 180);
        const tx = cx + 82 * Math.cos(mid);
        const ty = cy + 82 * Math.sin(mid);
        const label = state.prefs.lang === "en"
          ? `<text class="wheel-label" x="${tx}" y="${ty}" transform="rotate(${(i + 0.5) * sliceDeg} ${tx} ${ty})">${escapeHtml(cat.en)}</text>`
          : state.prefs.lang === "zh"
            ? `<text class="wheel-label" x="${tx}" y="${ty}" transform="rotate(${(i + 0.5) * sliceDeg} ${tx} ${ty})">${escapeHtml(cat.zh)}</text>`
            : `<text class="wheel-label" x="${tx}" y="${ty - 6}" transform="rotate(${(i + 0.5) * sliceDeg} ${tx} ${ty})">${escapeHtml(cat.zh)}</text>
               <text class="wheel-label-en" x="${tx}" y="${ty + 8}" transform="rotate(${(i + 0.5) * sliceDeg} ${tx} ${ty})">${escapeHtml(cat.en)}</text>`;
        return `
          <path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${rad} ${rad} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${cat.color}" stroke="#ffffff" stroke-width="2.5"/>
          ${label}
        `;
      }).join("");
      return `
        <svg class="wheel-svg" id="topic-wheel" viewBox="0 0 280 280" style="transform:rotate(${state.session.wheelAngle}deg)">
          ${slices}
          <circle cx="${cx}" cy="${cy}" r="22" fill="#ffffff" stroke="var(--blue)" stroke-width="4"/>
          <circle cx="${cx}" cy="${cy}" r="8" fill="var(--or)"/>
        </svg>
      `;
    }

    function runWheel() {
      const s = state.session;
      const q = currentQ();
      s.phase = "wheel";
      mapPane.dataset.phase = "wheel";
      const targetIdx = Math.max(0, pack.categories.findIndex((c) => c.id === q.category));
      const sliceDeg = 360 / pack.categories.length;
      const targetMod = (360 - ((targetIdx + 0.5) * sliceDeg)) % 360;
      const baseTurns = state.fastMode ? 1 : 3;
      const delta = baseTurns * 360 + ((targetMod - (s.wheelAngle % 360) + 360) % 360);
      const dur = reducedMotion.matches ? 0 : state.fastMode ? 320 : 1280;
      s.spin = { from: s.wheelAngle, start: performance.now(), duration: dur };
      s.wheelAngle += delta;
      renderWheelStage();
      schedule(() => {
        audio.tick();
        s.phase = "question";
        mapPane.dataset.phase = "question";
        s.timeLeft = s.timerSec;
        s.paused = false;
        renderQuestion(false);
        // Keep all choices within reach when the map is stacked above a timed question.
        if (window.matchMedia("(max-width: 760px)").matches &&
            mainInner.querySelector(".opts-list").getBoundingClientRect().bottom > window.innerHeight) {
          mainInner.scrollIntoView({ block: "start", behavior: "instant" });
        }
        startCountdown();
      }, dur + (state.fastMode ? 120 : 380));
    }

    function renderWheelStage() {
      mainInner.innerHTML = `
        ${renderGameHeader(true)}
        <section class="panel stage-card">
          <h2 class="stage-title">${t("spinning")}</h2>
          <div class="wheel-box">
            <div class="wheel-pointer"></div>
            ${buildWheelSVG()}
          </div>
        </section>
      `;
      // Restore the elapsed spin when changing language mid-animation.
      const { spin, wheelAngle } = state.session;
      const elapsed = performance.now() - spin.start;
      if (!reducedMotion.matches && elapsed < spin.duration) {
        const animation = mainInner.querySelector("#topic-wheel").animate([
          { transform: `rotate(${spin.from}deg)` },
          { transform: `rotate(${wheelAngle}deg)` }
        ], { duration: spin.duration, easing: "cubic-bezier(.18,.67,.22,1)" });
        animation.currentTime = elapsed;
      }
      bindHeaderFast();
    }

    // Step 4: Active Question
    function startCountdown() {
      if (state.timerHandle) clearInterval(state.timerHandle);
      const s = state.session;
      if (!s || s.timerSec <= 0) return;
      let lastTickSec = Math.ceil(s.timeLeft);
      state.timerHandle = setInterval(() => {
        if (!state.session || state.session.phase !== "question" || state.session.paused) return;
        s.timeLeft = Math.max(0, s.timeLeft - 0.1);
        const fill = mainInner.querySelector("#timer-fill");
        const num = mainInner.querySelector("#timer-num");
        const secInt = Math.ceil(s.timeLeft);
        if (fill) {
          fill.style.transform = `scaleX(${s.timeLeft / s.timerSec})`;
          fill.classList.toggle("low", secInt <= 5);
        }
        if (num) {
          num.textContent = String(secInt);
          num.classList.toggle("low", secInt <= 5);
        }
        if (secInt < lastTickSec && secInt <= 5 && secInt > 0) {
          audio.warnTick();
        }
        lastTickSec = secInt;
        if (s.timeLeft <= 0) {
          clearInterval(state.timerHandle);
          state.timerHandle = null;
          submitAnswer(-1); // Timeout
        }
      }, 100);
    }

    function renderQuestion(isRerender) {
      const s = state.session;
      const q = currentQ();
      const cat = pack.categories.find((c) => c.id === q.category) || pack.categories[0];
      const diffObj = pack.difficulties.find((d) => d.id === q.difficulty) || { zh: q.difficulty, en: q.difficulty };

      const timerHtml = s.timerSec > 0 ? `
        <div class="timer-row">
          <div class="timer-track"><div class="timer-fill ${Math.ceil(s.timeLeft) <= 5 ? "low" : ""}" id="timer-fill" style="transform:scaleX(${s.timeLeft / s.timerSec})"></div></div>
          <div class="timer-num tabular ${Math.ceil(s.timeLeft) <= 5 ? "low" : ""}" id="timer-num">${Math.ceil(s.timeLeft)}</div>
        </div>
      ` : "";

      const qTextHtml = state.prefs.lang === "zh"
        ? escapeHtml(q.zh.q)
        : state.prefs.lang === "en"
          ? escapeHtml(q.en.q)
          : `${escapeHtml(q.zh.q)}<span class="bi-en">${escapeHtml(q.en.q)}</span>`;

      const optsHtml = [0, 1, 2, 3].map((i) => {
        const isElim = s.eliminated.includes(i);
        const text = state.prefs.lang === "zh"
          ? escapeHtml(q.zh.opts[i])
          : state.prefs.lang === "en"
            ? escapeHtml(q.en.opts[i])
            : `<span class="bi-block"><span>${escapeHtml(q.zh.opts[i])}</span><span class="bi-en">${escapeHtml(q.en.opts[i])}</span></span>`;
        return `
          <button type="button" class="opt-btn ${isElim ? "eliminated" : ""}" data-opt-idx="${i}" ${isElim ? "disabled" : ""}>
            <span class="opt-num">${i + 1}</span>
            <span class="opt-body">${text}</span>
          </button>
        `;
      }).join("");

      const hostControls = s.mode === "party" ? `
        <span class="host-inline">
          ${s.timerSec > 0 ? `<button type="button" class="btn-ghost btn-sm" id="btn-pause">${s.paused ? "▶ " + tPlain("resume") : "⏸ " + tPlain("pause")}</button>` : ""}
          <button type="button" class="btn-ghost btn-sm" id="btn-reveal">👁 ${tPlain("revealAns")}</button>
        </span>
      ` : "";

      mainInner.innerHTML = `
        ${renderGameHeader(true)}
        <section class="panel">
          ${timerHtml}
          <div class="q-meta">
            <div class="q-chips">
              <span class="cat-chip" style="background:${cat.color}">${escapeHtml(pickText(cat))}</span>
              <span class="diff-chip">${escapeHtml(pickText(diffObj))}</span>
              ${s.isPractice ? `<span class="diff-chip">${escapeHtml(pickText(UI.practiceTag))}</span>` : ""}
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              ${s.streak >= 3 ? `<span class="streak-badge">🔥 ${escapeHtml(tPlain("streakText", { n: s.streak }))}</span>` : ""}
              ${hostControls}
            </div>
          </div>
          <h2 class="q-text">${qTextHtml}</h2>
          <div class="opts-list">${optsHtml}</div>
          <div class="q-actions">
            <button class="btn-ghost btn-sm" id="btn-5050" type="button" ${s.lifelinesLeft <= 0 || s.eliminated.length > 0 ? "disabled" : ""}>
              🎯 ${escapeHtml(pickText(UI.fiftyBtn))} (${s.lifelinesLeft} ${escapeHtml(pickText(UI.leftSuffix))})
            </button>
            <button class="btn-ghost btn-sm" id="btn-fast-q" type="button">
              ⚡ ${escapeHtml(pickText(state.fastMode ? UI.fastOn : UI.fastBtn))}
            </button>
          </div>
        </section>
      `;

      bindHeaderFast();
      mainInner.querySelectorAll("[data-opt-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-opt-idx"));
          if (!btn.disabled) submitAnswer(idx);
        });
      });

      const b50 = mainInner.querySelector("#btn-5050");
      if (b50) {
        b50.addEventListener("click", () => {
          if (s.lifelinesLeft <= 0 || s.eliminated.length > 0) return;
          s.lifelinesLeft--;
          const wrongIndices = shuffle([0, 1, 2, 3].filter((i) => i !== q.ans));
          s.eliminated = wrongIndices.slice(0, 2);
          audio.tick();
          renderQuestion(true);
        });
      }

      const pauseBtn = mainInner.querySelector("#btn-pause");
      if (pauseBtn) {
        pauseBtn.addEventListener("click", () => {
          s.paused = !s.paused;
          pauseBtn.textContent = s.paused ? `▶ ${tPlain("resume")}` : `⏸ ${tPlain("pause")}`;
        });
      }

      const revBtn = mainInner.querySelector("#btn-reveal");
      if (revBtn) {
        revBtn.addEventListener("click", () => submitAnswer(q.ans, true));
      }

      if (isRerender && s.timerSec > 0 && !s.paused) {
        startCountdown();
      }
    }

    function submitAnswer(chosenIdx, isHostReveal) {
      const s = state.session;
      if (!s || s.phase !== "question") return;
      if (state.timerHandle) { clearInterval(state.timerHandle); state.timerHandle = null; }
      s.phase = "feedback";
      const q = currentQ();
      const timedOut = chosenIdx === -1;
      const isCorrect = !timedOut && chosenIdx === q.ans;
      let pts = 0;
      if (isCorrect) {
        pts = s.timerSec > 0 ? 100 + Math.round(5 * s.timeLeft) : 100;
        s.score += pts;
        s.correct++;
        s.streak++;
        s.bestStreak = Math.max(s.bestStreak, s.streak);
        audio.correct();
        // Unlock stamp on first correct answer in this county
        if (!s.isPractice && !state.stats.stamps.includes(q.region)) {
          state.stats.stamps.push(q.region);
          s.newStamps.push(q.region);
        }
        // Remove from missed book if practicing
        if (s.isPractice) {
          state.stats.missedIds = state.stats.missedIds.filter((id) => id !== q.id);
        }
      } else {
        s.streak = 0;
        audio.wrong();
        if (!state.stats.missedIds.includes(q.id)) {
          state.stats.missedIds.push(q.id);
        }
      }
      if (!s.isPractice) saveStats();

      s.results.push({
        q,
        chosenIdx,
        correct: isCorrect,
        pts,
        timedOut,
        isHostReveal: Boolean(isHostReveal),
        awardedTeam: null
      });
      renderFeedback();
    }

    function renderFeedback() {
      const s = state.session;
      const last = s.results[s.results.length - 1];
      const q = last.q;
      const cat = pack.categories.find((c) => c.id === q.category) || pack.categories[0];
      const reg = pack.regionMap[q.region];
      const newlyEarned = s.newStamps.includes(q.region) && last.correct;

      const qTextHtml = state.prefs.lang === "zh"
        ? escapeHtml(q.zh.q)
        : state.prefs.lang === "en"
          ? escapeHtml(q.en.q)
          : `${escapeHtml(q.zh.q)}<span class="bi-en">${escapeHtml(q.en.q)}</span>`;

      const optsHtml = [0, 1, 2, 3].map((i) => {
        const isAns = i === q.ans;
        const isPick = i === last.chosenIdx && !last.isHostReveal;
        let cls = "";
        let tag = "";
        if (isAns) {
          cls = "correct";
          tag = `<span class="opt-tag">${escapeHtml(pickText(UI.rightAnswer))}</span>`;
        } else if (isPick) {
          cls = "wrong";
          tag = `<span class="opt-tag">${escapeHtml(pickText(UI.yourAnswer))}</span>`;
        }
        const text = state.prefs.lang === "zh"
          ? escapeHtml(q.zh.opts[i])
          : state.prefs.lang === "en"
            ? escapeHtml(q.en.opts[i])
            : `<span class="bi-block"><span>${escapeHtml(q.zh.opts[i])}</span><span class="bi-en">${escapeHtml(q.en.opts[i])}</span></span>`;
        return `
          <button type="button" class="opt-btn ${cls}" disabled>
            <span class="opt-num">${i + 1}</span>
            <span class="opt-body">${text}</span>
            ${tag}
          </button>
        `;
      }).join("");

      const expHtml = state.prefs.lang === "zh"
        ? escapeHtml(q.zh.exp)
        : state.prefs.lang === "en"
          ? escapeHtml(q.en.exp)
          : `${escapeHtml(q.zh.exp)}<span class="bi-en">${escapeHtml(q.en.exp)}</span>`;

      const headText = last.timedOut
        ? tPlain("timeUp")
        : last.correct
          ? tPlain("gotRight", { pts: last.pts })
          : tPlain("gotWrong");

      const awardPoints = last.pts > 0 ? last.pts : 100;
      const partyAwardHtml = s.mode === "party" && s.teams ? `
        <div class="host-bar">
          <div class="section-label" style="margin:0">${tPlain("awardLabel")} (+${awardPoints})</div>
          <div class="award-row">
            ${s.teams.map((tm) => `
              <button type="button" class="award-btn" data-award-team="${tm.id}" style="background:${tm.color}">
                + ${escapeHtml(tm.name)}
              </button>
            `).join("")}
          </div>
        </div>
      ` : "";

      const isLast = s.idx + 1 >= s.questions.length;

      mainInner.innerHTML = `
        ${renderGameHeader(true)}
        <section class="panel">
          <div class="q-meta">
            <div class="q-chips">
              <span class="cat-chip" style="background:${cat.color}">${escapeHtml(pickText(cat))}</span>
            </div>
            ${s.streak >= 3 ? `<span class="streak-badge">🔥 ${escapeHtml(tPlain("streakText", { n: s.streak }))}</span>` : ""}
          </div>
          <h2 class="q-text">${qTextHtml}</h2>
          <div class="opts-list">${optsHtml}</div>
          <div class="feedback-card ${last.correct ? "ok" : "no"}">
            <div class="feedback-head">
              <span>${last.correct ? "✅" : last.timedOut ? "⏰" : "❌"} ${escapeHtml(headText)}</span>
            </div>
            <p class="feedback-exp">${expHtml}</p>
            ${newlyEarned && reg ? `<div class="stamp-earned">🏅 ${escapeHtml(pickText(UI.stampNew))}：${escapeHtml(reg.code ? stampName(reg) : state.prefs.lang === "en" ? reg.stampEn : reg.stampZh)}</div>` : ""}
          </div>
          ${partyAwardHtml}
          <div style="margin-top:16px">
            <button class="btn-go" id="btn-next" type="button">${t(isLast ? "seeResults" : "nextStop")} →</button>
          </div>
        </section>
      `;

      bindHeaderFast();
      mainInner.querySelectorAll("[data-award-team]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const teamId = Number(btn.getAttribute("data-award-team"));
          const tm = s.teams.find((x) => x.id === teamId);
          if (tm) {
            tm.score += awardPoints;
            last.awardedTeam = tm.name;
            audio.correct();
            showToast(tPlain("awardedToast", { team: tm.name, pts: awardPoints }));
            renderFeedback();
          }
        });
      });
      const nextBtn = mainInner.querySelector("#btn-next");
      nextBtn.addEventListener("click", advanceQuestion);
    }

    function advanceQuestion() {
      const s = state.session;
      if (!s) return;
      if (s.idx + 1 >= s.questions.length) {
        finishGame();
        return;
      }
      s.idx++;
      runQuestionIntro();
    }

    function finishGame() {
      clearTimers();
      const s = state.session;
      audio.finish();
      if (!s.isPractice) {
        const xpGain = 40 + s.correct * 25 + (s.bestStreak >= 3 ? 25 : 0);
        state.stats.xp += xpGain;
        state.stats.gamesPlayed++;
        state.stats.totalCorrect += s.correct;
        state.stats.totalAnswered += s.questions.length;
        if (s.mode === "daily") {
          state.stats.dailyBest[s.date] = Math.max(state.stats.dailyBest[s.date] || 0, s.score);
        }
        saveStats();
      }
      state.view = "results";
      applyBodyAttrs();
      renderResults();
    }

    // ======================================================================
    // Canvas 2D Shareable 4:5 Score Card (pure vectors — zero CORS taint)
    // ======================================================================
    function buildScoreCardDataURL() {
      const s = state.session;
      const canvas = document.createElement("canvas");
      canvas.width = 800;
      canvas.height = 1000;
      const ctx = canvas.getContext("2d");

      const maxScore = s.questions.length * (s.timerSec > 0 ? 200 : 100);
      const rank = getScoreRank(s.score, maxScore);

      // Ocean background gradient
      const bg = ctx.createLinearGradient(0, 0, 0, 1000);
      bg.addColorStop(0, "#13879b");
      bg.addColorStop(1, "#0b5d6c");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 800, 1000);

      // Decorative wave curves
      ctx.strokeStyle = "rgba(143, 211, 214, 0.25)";
      ctx.lineWidth = 5;
      for (let row = 0; row < 4; row++) {
        ctx.beginPath();
        const y = 140 + row * 240;
        for (let x = -20; x < 840; x += 120) {
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + 30, y - 16, x + 60, y);
        }
        ctx.stroke();
      }

      // Header text
      ctx.fillStyle = "#ffffff";
      ctx.font = '900 50px "Noto Sans TC", "Microsoft JhengHei", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(state.prefs.lang === "en" ? pack.title.en : pack.title.zh, 400, 92);
      if (state.prefs.lang === "bi") {
        ctx.font = '700 24px "Noto Sans TC", sans-serif';
        ctx.fillStyle = "rgba(255,255,255,0.88)";
        ctx.fillText(pack.title.en, 400, 128);
      }

      ctx.font = '700 22px "Noto Sans TC", sans-serif';
      ctx.fillStyle = "#ffc83d";
      const modeName = s.mode === "party" ? tPlain("modeParty") : s.mode === "daily" ? tPlain("modeDaily") : s.mode === "timed" ? tPlain("modeTimed") : tPlain("modeLeisure");
      ctx.fillText(`${modeName} · ${s.date}`, 400, 168);

      // White card container
      roundRect(ctx, 56, 200, 688, 690, 28, "#ffffff");

      // Player / Winning team banner
      let displayName = state.stats.playerName || (state.prefs.lang === "en" ? "Quiz Explorer" : "知識旅人");
      let displayScore = `${s.score}`;
      let displaySub = `${s.correct} / ${s.questions.length} ${state.prefs.lang === "en" ? "correct" : "題答對"}`;
      if (s.mode === "party" && s.teams && s.teams.length) {
        const sorted = s.teams.slice().sort((a, b) => b.score - a.score);
        displayName = `🏆 ${sorted[0].name}`;
        displayScore = `${sorted[0].score}`;
        displaySub = state.prefs.lang === "en" ? "Winning Team" : "本場冠軍隊伍";
      }

      ctx.fillStyle = "#0c4a8a";
      ctx.font = '900 32px "Noto Sans TC", sans-serif';
      ctx.fillText(displayName, 400, 265);

      ctx.fillStyle = "#f0641e";
      ctx.font = '900 94px "Noto Sans TC", sans-serif';
      ctx.fillText(displayScore, 400, 368);

      ctx.fillStyle = "#4a6670";
      ctx.font = '800 24px "Noto Sans TC", sans-serif';
      ctx.fillText(displaySub, 400, 412);

      // Rank pill
      roundRect(ctx, 210, 434, 380, 50, 25, "#fff6d9");
      ctx.strokeStyle = "#ffc83d";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = "#5f4200";
      ctx.font = '900 24px "Noto Sans TC", sans-serif';
      ctx.fillText(state.prefs.lang === "en" ? rank.en : state.prefs.lang === "zh" ? rank.zh : `${rank.zh} · ${rank.en}`, 400, 467);

      if (pack.drawScoreMap) {
        pack.drawScoreMap(ctx, s.results);
      } else {
        // Single-island silhouette and visited trail
        const ox = 110, oy = 520, sc = 0.44;
        if (pack.outline && pack.outline.length) {
          ctx.save();
          ctx.translate(ox - 55, oy - 12);
          ctx.scale(sc, sc);
          ctx.beginPath();
          pack.outline.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p[0], p[1]);
            else ctx.lineTo(p[0], p[1]);
          });
          ctx.closePath();
          ctx.fillStyle = "#8fbf62";
          ctx.fill();
          ctx.lineWidth = 8;
          ctx.strokeStyle = "#6da34f";
          ctx.stroke();

          // Trail
          ctx.beginPath();
          s.results.forEach((res, idx) => {
            const r = pack.regionMap[res.q.region];
            if (!r) return;
            if (idx === 0) ctx.moveTo(r.x, r.y);
            else ctx.lineTo(r.x, r.y);
          });
          ctx.strokeStyle = "#f0641e";
          ctx.lineWidth = 7;
          ctx.setLineDash([14, 10]);
          ctx.stroke();
          ctx.setLineDash([]);

          s.results.forEach((res) => {
            const r = pack.regionMap[res.q.region];
            if (!r) return;
            ctx.beginPath();
            ctx.arc(r.x, r.y, 13, 0, Math.PI * 2);
            ctx.fillStyle = res.correct ? "#4c9a3a" : "#d95338";
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = "#ffffff";
            ctx.stroke();
          });
          ctx.restore();
        }

        // Stop breakdown list (right side of lower card)
        ctx.textAlign = "left";
        ctx.font = '800 20px "Noto Sans TC", sans-serif';
        const showRows = s.results.slice(0, 10);
        showRows.forEach((res, idx) => {
          const y = 550 + idx * 31;
          const r = pack.regionMap[res.q.region];
          const mark = res.correct ? "✓" : "✗";
          ctx.fillStyle = res.correct ? "#2f7d4f" : "#d95338";
          ctx.fillText(mark, 338, y);
          ctx.fillStyle = "#0d2c36";
          const rName = r ? (state.prefs.lang === "en" ? r.en : state.prefs.lang === "zh" ? r.zh : `${r.zh} ${r.en}`) : res.q.region;
          ctx.fillText(`${idx + 1}. ${rName}`, 368, y);
        });
      }

      // Footer
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.font = '700 20px "Noto Sans TC", sans-serif';
      ctx.fillText(state.prefs.lang === "en" ? "Can you beat this score? · Trivia King" : "你能贏過這個分數嗎？· 知識王挑戰", 400, 945);

      return canvas.toDataURL("image/png");
    }

    function roundRect(ctx, x, y, w, h, r, fill) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
    }

    function buildEmojiSummary() {
      const s = state.session;
      const grid = s.results.map((r) => (r.correct ? "🟩" : "🟥")).join("");
      return `${pack.title.zh} ${pack.title.en}\n${s.date} · ${s.score} pts (${s.correct}/${s.questions.length})\n${grid}`;
    }

    function renderResults() {
      const s = state.session;
      if (!s) return;
      const imgUrl = buildScoreCardDataURL();
      const missed = s.results.filter((r) => !r.correct);

      let podiumHtml = "";
      if (s.mode === "party" && s.teams) {
        const sorted = s.teams.slice().sort((a, b) => b.score - a.score);
        podiumHtml = `
          <section class="panel">
            <h2 class="stage-title" style="text-align:left">🏆 ${tPlain("partyPodium")}</h2>
            <div class="podium-list">
              ${sorted.map((tm, i) => `
                <div class="podium-row ${i === 0 ? "rank-1" : ""}">
                  <span style="display:flex;align-items:center;gap:10px">
                    <span class="podium-rank">${i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}</span>
                    <span class="team-swatch" style="background:${tm.color}"></span>
                    <span>${escapeHtml(tm.name)}</span>
                  </span>
                  <span class="tabular">${tm.score} ${escapeHtml(pickText(UI.scoreUnit))}</span>
                </div>
              `).join("")}
            </div>
          </section>
        `;
      }

      const mistakesHtml = missed.length === 0
        ? `<p style="color:var(--ok-ink);font-weight:800;margin:0">🎉 ${tPlain("noMistakes")}</p>`
        : missed.map((m) => {
            const reg = pack.regionMap[m.q.region];
            const ans = state.prefs.lang === "en" ? m.q.en.opts[m.q.ans] : (state.prefs.lang === "zh" ? m.q.zh.opts[m.q.ans] : `${m.q.zh.opts[m.q.ans]} / ${m.q.en.opts[m.q.ans]}`);
            const exp = state.prefs.lang === "en" ? m.q.en.exp : (state.prefs.lang === "zh" ? m.q.zh.exp : `${m.q.zh.exp} / ${m.q.en.exp}`);
            const qLabel = state.prefs.lang === "en"
              ? escapeHtml(m.q.en.q)
              : state.prefs.lang === "zh"
                ? escapeHtml(m.q.zh.q)
                : `${escapeHtml(m.q.zh.q)}<div class="bi-en" style="margin-top:2px;font-weight:700;color:var(--soft)">${escapeHtml(m.q.en.q)}</div>`;
            return `
              <div class="mistake-item">
                <div style="font-size:0.78rem;font-weight:800;color:var(--soft)">${escapeHtml(reg ? pickText(reg) : m.q.region)}</div>
                <div class="mistake-q">${qLabel}</div>
                <div class="mistake-ans">✓ ${escapeHtml(ans)}</div>
                <p class="mistake-exp">${escapeHtml(exp)}</p>
              </div>
            `;
          }).join("");

      mainInner.innerHTML = `
        <div class="results-grid">
          ${podiumHtml}
          <section class="panel" style="text-align:center">
            <img class="score-card-img" src="${imgUrl}" alt="Score card for ${escapeHtml(pack.title.en)}" />
            <div class="result-actions">
              <a class="btn-blue" href="${imgUrl}" download="${pack.id}-score-${s.date}.png">💾 ${tPlain("saveCard")}</a>
              <button class="btn-ghost" id="btn-copy-summary" type="button">📋 ${tPlain("copySummary")}</button>
              <button class="btn-go" id="btn-play-again" type="button">${t("playAgain")}</button>
              <button class="btn-ghost" id="btn-back-lobby" type="button">${t("backLobby")}</button>
            </div>
            ${missed.length > 0 ? `
              <div class="center-row" style="margin-top:12px">
                <button class="btn-ghost btn-sm" id="btn-retry-missed" type="button">🔁 ${tPlain("retryMissed", { n: missed.length })}</button>
              </div>
            ` : ""}
          </section>

          <section class="panel">
            <h2 class="stage-title" style="text-align:left">📒 ${tPlain("mistakesTitle")}</h2>
            ${mistakesHtml}
          </section>
        </div>
      `;

      mainInner.querySelector("#btn-copy-summary").addEventListener("click", () => {
        const text = buildEmojiSummary();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast(tPlain("copiedToast"))).catch(() => showToast(text));
        } else {
          showToast(tPlain("copiedToast"));
        }
      });
      mainInner.querySelector("#btn-play-again").addEventListener("click", () => startGame(s.mode === "review" ? state.prefs.mode : s.mode));
      mainInner.querySelector("#btn-back-lobby").addEventListener("click", () => {
        state.lobbySimple = false;
        state.lobbyTab = "play";
        clearMapJourney();
        renderLobby();
      });
      const retryBtn = mainInner.querySelector("#btn-retry-missed");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          state.session = Object.assign({}, s, {
            isPractice: true,
            questions: missed.map((m) => m.q),
            idx: 0, score: 0, correct: 0, streak: 0, bestStreak: 0,
            lifelinesLeft: 2, timerSec: 0, timeLeft: 0,
            results: [], eliminated: [], visitedRegions: [], prevRegion: null
          });
          clearMapJourney();
          state.view = "play";
          applyBodyAttrs();
          runQuestionIntro();
        });
      }
    }

    // Boot
    applyBodyAttrs();
    updateControlsChrome();
    renderLobby();
  }

  window.QuizEngine = { mount };
})();
