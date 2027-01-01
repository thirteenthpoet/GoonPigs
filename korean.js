// ===================== GOONPIGS KOREAN QUEST ENGINE (korean.js) =====================
// 50-Level Candy-Crush Style Winding Roadmap (TOPIK 1 -> TOPIK 4)
// Built-in: AnkiDroid SRS Flashcards, Korean TTS Audio, Grammar Dojo, Listening/Match Games,
//           Mystery Card Vault (Zero Spoilers), 3D Card Reveal, & Modular Level Registry.
//
// Future levels plug in cleanly via:
//   window.GP_KR_REGISTER_LEVEL(1, { theme: {...}, stages: [...], rewardCard: {...} });
// ====================================================================================
(function () {
  var TOTAL_LEVELS = 50;
  var BOSS_LEVELS = [8, 20, 35, 50];
  var ZONES = [
    { id: 1, name: 'TOPIK 1급', title: 'Neon Seoul Alley',    start: 1,  end: 8,  color: '#ec4899', bg: 'linear-gradient(180deg, rgba(219,39,119,0.16) 0%, rgba(9,9,11,0.2) 100%)', bossLabel: 'TOPIK 1 CHECKPOINT' },
    { id: 2, name: 'TOPIK 2급', title: 'Han River Twilight',  start: 9,  end: 20, color: '#38bdf8', bg: 'linear-gradient(180deg, rgba(56,189,248,0.14) 0%, rgba(9,9,11,0.2) 100%)', bossLabel: 'TOPIK 2 CHECKPOINT' },
    { id: 3, name: 'TOPIK 3급', title: 'Namsan Starlight',    start: 21, end: 35, color: '#a855f7', bg: 'linear-gradient(180deg, rgba(168,85,247,0.16) 0%, rgba(9,9,11,0.2) 100%)', bossLabel: 'TOPIK 3 CHECKPOINT' },
    { id: 4, name: 'TOPIK 4급', title: 'Crown of Seoul',      start: 36, end: 50, color: '#fbbf24', bg: 'linear-gradient(180deg, rgba(251,191,36,0.15) 0%, rgba(9,9,11,0.2) 100%)', bossLabel: 'FINAL BOSS • TOPIK 4' }
  ];

  var STORAGE_PREFIX = 'gp_kr_progress_v1_';
  window.GP_KR_LEVELS = window.GP_KR_LEVELS || {};

  // Public registry for dropping in Level 1, 2, 3... one by one without editing korean.js
  window.GP_KR_REGISTER_LEVEL = function (levelNum, config) {
    window.GP_KR_LEVELS[levelNum] = config || {};
    if (krActive) {
      if (krView === 'level' && activeLevelNum === levelNum) {
        renderLevelHub(levelNum);
      } else if (krView === 'map') {
        renderRoadmap();
      }
    }
  };

  var krActive = false;
  var krView = 'map'; // 'map' | 'level' | 'study' | 'vault' | 'review'
  var activeLevelNum = 1;
  var activeStageIdx = 0;
  var activeStudyMode = 'anki'; // 'anki' | 'grammar' | 'quiz' | 'listen'
  var progress = null;
  var cloudLoaded = false;

  // Active study session state
  var sessionQueue = [];
  var sessionIdx = 0;
  var cardFlipped = false;
  var quizItems = [];
  var quizPos = 0;
  var quizCorrect = 0;
  var quizLocked = false;

  // Master Review Sheet viewer state
  var rsCanvasAnimId = null;
  var rsActiveLevel = 1;
  var rsReturnTo = 'map';
  var rsMoodIdx = 0;
  var rsSelfTest = false;
  var rsFontScale = (function () {
    try { return parseFloat(window.localStorage.getItem('gp_kr_rs_font') || '1') || 1; } catch (e) { return 1; }
  })();

  // ===== 1. INJECT CSS =====
  var style = document.createElement('style');
  style.textContent = [
    /* Launch Button in Main Interface */
    '.kr-launch-btn { padding: 7px 14px; border: none; border-radius: 10px; background: linear-gradient(90deg, #06b6d4, #6366f1, #ec4899); color: #fff; font-size: 12px; font-weight: 900; letter-spacing: 0.4px; cursor: pointer; box-shadow: 0 0 18px rgba(99,102,241,0.45); transition: transform 0.12s, opacity 0.12s; white-space: nowrap; }',
    '.kr-launch-btn:hover { transform: scale(1.04); opacity: 0.94; }',

    /* Fullscreen Korean Quest Shell */
    '#kr-shell { display: none; position: fixed; inset: 0; z-index: 85; flex-direction: column; background: #09090b; color: #f4f4f5; overflow: hidden; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }',
    '#kr-shell.active { display: flex; }',

    /* Top HUD */
    '.kr-topbar { background: rgba(18,18,22,0.96); border-bottom: 1px solid #27272a; padding: 10px 16px; flex-shrink: 0; z-index: 20; backdrop-filter: blur(10px); }',
    '.kr-top-inner { max-width: 1120px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }',
    '.kr-brand { display: flex; align-items: center; gap: 10px; }',
    '.kr-logo { width: 36px; height: 36px; border-radius: 11px; background: linear-gradient(135deg, #06b6d4, #ec4899); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 15px; color: #fff; box-shadow: 0 0 16px rgba(236,72,153,0.4); }',
    '.kr-title { font-size: 15px; font-weight: 900; letter-spacing: 0.6px; background: linear-gradient(90deg, #67e8f9, #f472b6, #fde047); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }',
    '.kr-rank-sub { font-size: 11px; color: #a1a1aa; font-weight: 700; }',

    '.kr-stats-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }',
    '.kr-pill { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 999px; background: #18181b; border: 1px solid #27272a; font-size: 11px; font-weight: 800; color: #e4e4e7; }',
    '.kr-pill strong { color: #fff; }',

    '.kr-nav-row { max-width: 1120px; margin: 10px auto 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }',
    '.kr-tabs { display: flex; gap: 6px; flex-wrap: wrap; }',
    '.kr-tab { padding: 7px 14px; border-radius: 10px; border: 1px solid #27272a; background: #18181b; color: #a1a1aa; font-size: 12px; font-weight: 800; cursor: pointer; transition: all 0.15s; }',
    '.kr-tab:hover { color: #fff; border-color: #3f3f46; }',
    '.kr-tab.active { background: linear-gradient(90deg, #db2777, #7c3aed); border-color: transparent; color: #fff; box-shadow: 0 0 16px rgba(219,39,119,0.4); }',
    '.kr-due-badge { display: inline-block; margin-left: 5px; padding: 1px 6px; border-radius: 999px; background: #fbbf24; color: #09090b; font-size: 10px; font-weight: 900; }',
    '.kr-back-btn { padding: 7px 13px; border: 1px solid #3f3f46; border-radius: 10px; background: #27272a; color: #e4e4e7; font-size: 12px; font-weight: 700; cursor: pointer; }',
    '.kr-back-btn:hover { background: #3f3f46; }',

    /* Scroll Body */
    '.kr-body { flex: 1; overflow-y: auto; position: relative; scroll-behavior: smooth; }',

    /* Zone Quick Jump Bar */
    '.kr-zone-jump { position: sticky; top: 0; z-index: 15; background: rgba(9,9,11,0.9); backdrop-filter: blur(8px); border-bottom: 1px solid #1f1f24; padding: 8px 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; }',
    '.kr-zjump-btn { padding: 5px 11px; border-radius: 999px; border: 1px solid #27272a; background: #18181b; color: #d4d4d8; font-size: 11px; font-weight: 800; cursor: pointer; }',
    '.kr-zjump-btn:hover { border-color: #ec4899; color: #fff; }',

    /* Winding Roadmap */
    '.kr-map-wrap { max-width: 720px; margin: 0 auto; padding: 18px 14px 80px; }',
    '.kr-zone-block { border-radius: 26px; border: 1px solid #27272a; margin-bottom: 26px; padding: 20px 14px 30px; position: relative; overflow: hidden; }',
    '.kr-zone-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 14px; margin-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.08); }',
    '.kr-zone-chip { font-size: 11px; font-weight: 900; letter-spacing: 1.5px; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; color: #09090b; }',
    '.kr-zone-title { font-size: 18px; font-weight: 900; color: #fff; }',
    '.kr-zone-sub { font-size: 11px; color: #a1a1aa; font-weight: 700; }',

    '.kr-path-canvas { position: relative; width: 100%; }',
    '.kr-path-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }',

    /* Roadmap Node */
    '@keyframes krNodePulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(236,72,153,0.7), 0 0 24px rgba(236,72,153,0.5); } 50% { box-shadow: 0 0 0 12px rgba(236,72,153,0), 0 0 36px rgba(236,72,153,0.85); } }',
    '@keyframes krFloatY { 0%, 100% { transform: translate(-50%, 0); } 50% { transform: translate(-50%, -6px); } }',
    '@keyframes krGlowBoss { 0%, 100% { box-shadow: 0 0 16px rgba(251,191,36,0.4); } 50% { box-shadow: 0 0 34px rgba(251,191,36,0.85); } }',

    '.kr-node-wrap { position: absolute; transform: translate(-50%, -50%); z-index: 5; display: flex; flex-direction: column; align-items: center; }',
    '.kr-node-btn { width: 66px; height: 66px; border-radius: 50%; border: 3px solid #3f3f46; background: radial-gradient(circle at 30% 30%, #27272a, #121215); color: #71717a; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; position: relative; transition: transform 0.15s, border-color 0.15s; overflow: hidden; }',
    '.kr-node-btn:hover { transform: scale(1.09); }',
    '.kr-node-btn.boss { width: 82px; height: 82px; border-radius: 22px; border-width: 3px; border-color: rgba(251,191,36,0.55); background: radial-gradient(circle at 30% 25%, #2c1e0c, #121015); }',
    '.kr-node-btn.current { border-color: #ec4899; background: linear-gradient(135deg, #db2777, #7c3aed); color: #fff; animation: krNodePulse 2s infinite; }',
    '.kr-node-btn.current.boss { border-color: #fbbf24; background: linear-gradient(135deg, #f59e0b, #db2777, #7c3aed); animation: krGlowBoss 2s infinite; }',
    '.kr-node-btn.done { border-color: #34d399; background: #18181b; color: #fff; box-shadow: 0 0 18px rgba(52,211,153,0.35); }',
    '.kr-node-btn.done img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }',
    '.kr-node-num { font-size: 16px; font-weight: 900; line-height: 1; z-index: 2; }',
    '.kr-node-sub { font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; margin-top: 2px; z-index: 2; opacity: 0.9; }',
    '.kr-node-label { margin-top: 5px; font-size: 10px; font-weight: 800; color: #a1a1aa; background: rgba(9,9,11,0.85); padding: 2px 8px; border-radius: 999px; border: 1px solid #27272a; white-space: nowrap; }',
    '.kr-node-label.boss-lbl { color: #fbbf24; border-color: rgba(251,191,36,0.45); }',
    '.kr-here-tag { position: absolute; top: -28px; left: 50%; transform: translateX(-50%); background: #ec4899; color: #fff; font-size: 9px; font-weight: 900; letter-spacing: 0.8px; padding: 3px 8px; border-radius: 999px; white-space: nowrap; box-shadow: 0 4px 12px rgba(236,72,153,0.6); animation: krFloatY 1.5s infinite; }',

    /* Level Arena / Dynamic Theme Room */
    '.kr-level-page { min-height: 100%; padding: 22px 16px 60px; position: relative; overflow: hidden; }',
    '.kr-level-inner { max-width: 960px; margin: 0 auto; position: relative; z-index: 3; display: flex; flex-direction: column; gap: 18px; }',
    '.kr-ambient-layer { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 1; }',
    '@keyframes krDrift { 0% { transform: translateY(105%) rotate(0deg); opacity: 0; } 15% { opacity: 0.45; } 85% { opacity: 0.45; } 100% { transform: translateY(-15%) rotate(360deg); opacity: 0; } }',
    '.kr-particle { position: absolute; bottom: -30px; animation: krDrift linear infinite; user-select: none; }',

    '.kr-hero-card { background: rgba(24,24,27,0.88); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); border-radius: 22px; padding: 20px; display: grid; grid-template-columns: 1fr auto; gap: 18px; align-items: center; }',
    '.kr-bloom-track { height: 10px; background: #09090b; border: 1px solid #27272a; border-radius: 999px; overflow: hidden; margin-top: 8px; }',
    '.kr-bloom-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #06b6d4, #ec4899, #fbbf24); transition: width 0.5s ease; }',

    '.kr-mystery-mini { width: 112px; height: 148px; border-radius: 16px; border: 2px solid #ec4899; background: linear-gradient(145deg, #271530, #111115); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 10px; position: relative; overflow: hidden; box-shadow: 0 10px 28px rgba(236,72,153,0.28); }',
    '.kr-mystery-mini img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }',

    /* 10 Stages Grid */
    '.kr-stages-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px; }',
    '.kr-stage-card { background: rgba(24,24,27,0.9); border: 1px solid #27272a; border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 8px; transition: transform 0.14s, border-color 0.14s; }',
    '.kr-stage-card.playable { cursor: pointer; border-color: rgba(236,72,153,0.45); }',
    '.kr-stage-card.playable:hover { transform: translateY(-3px); border-color: #ec4899; box-shadow: 0 10px 25px rgba(236,72,153,0.2); }',
    '.kr-stage-card.cleared { border-color: #10b981; background: rgba(16,185,129,0.08); }',
    '.kr-stage-card.empty { opacity: 0.72; border-style: dashed; }',
    '.kr-stage-top { display: flex; align-items: center; justify-content: space-between; }',
    '.kr-stage-badge { font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.8px; padding: 3px 8px; border-radius: 999px; background: #27272a; color: #d4d4d8; }',
    '.kr-stage-card.cleared .kr-stage-badge { background: rgba(16,185,129,0.2); color: #34d399; }',
    '.kr-stage-card.playable:not(.cleared) .kr-stage-badge { background: rgba(236,72,153,0.2); color: #f9a8d4; }',

    '.kr-empty-banner { background: rgba(24,24,27,0.92); border: 1px dashed rgba(236,72,153,0.5); border-radius: 18px; padding: 20px; text-align: center; }',

    /* Study Session (AnkiDroid Flashcard + Grammar + Quiz) */
    '.kr-study-wrap { max-width: 680px; margin: 22px auto 60px; padding: 0 16px; display: flex; flex-direction: column; gap: 16px; }',
    '.kr-mode-pills { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }',
    '.kr-mode-pill { padding: 8px 14px; border-radius: 11px; border: 1px solid #27272a; background: #18181b; color: #a1a1aa; font-size: 12px; font-weight: 800; cursor: pointer; }',
    '.kr-mode-pill.active { background: linear-gradient(90deg, #06b6d4, #6366f1); color: #fff; border-color: transparent; }',

    '.kr-anki-card { -webkit-tap-highlight-color: transparent; touch-action: manipulation; min-height: 310px; background: linear-gradient(145deg, #1d1d22, #121216); border: 2px solid #27272a; border-radius: 24px; padding: 28px 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; cursor: pointer; position: relative; box-shadow: 0 20px 50px rgba(0,0,0,0.6); transition: border-color 0.2s, transform 0.15s; }',
    '.kr-anki-card:hover { border-color: #ec4899; }',
    '.kr-korean-big { font-size: 46px; font-weight: 900; color: #fff; letter-spacing: 1px; margin-bottom: 8px; }',
    '.kr-tts-btn { padding: 8px 16px; border-radius: 999px; border: 1px solid #3f3f46; background: #27272a; color: #67e8f9; font-size: 12px; font-weight: 800; cursor: pointer; margin-top: 8px; }',
    '.kr-tts-btn:hover { border-color: #67e8f9; background: #1f2937; }',
    '.kr-anki-divider { width: 100%; height: 1px; background: #27272a; margin: 18px 0; }',
    '.kr-anki-btns { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }',
    '.kr-rate-btn { padding: 12px 8px; border: none; border-radius: 12px; color: #fff; font-weight: 900; font-size: 13px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 2px; }',
    '.kr-rate-btn small { font-size: 10px; font-weight: 700; opacity: 0.85; }',
    '.kr-rate-again { background: #dc2626; }',
    '.kr-rate-hard  { background: #d97706; }',
    '.kr-rate-good  { background: #059669; }',
    '.kr-rate-easy  { background: #2563eb; }',

    '.kr-quiz-opt { width: 100%; text-align: left; padding: 14px 16px; border-radius: 14px; border: 1px solid #3f3f46; background: #18181b; color: #f4f4f5; font-size: 15px; font-weight: 700; cursor: pointer; transition: all 0.15s; }',
    '.kr-quiz-opt:hover { border-color: #ec4899; background: #221625; }',
    '.kr-quiz-opt.ok { border-color: #10b981; background: rgba(16,185,129,0.2); color: #34d399; }',
    '.kr-quiz-opt.bad { border-color: #ef4444; background: rgba(239,68,68,0.2); color: #f87171; }',

    /* Card Vault Grid */
    '.kr-vault-wrap { max-width: 1060px; margin: 0 auto; padding: 22px 16px 70px; }',
    '.kr-vault-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 14px; margin-top: 16px; }',
    '.kr-vcard { aspect-ratio: 3 / 4; border-radius: 18px; border: 2px solid #27272a; background: linear-gradient(145deg, #1b1b20, #0f0f12); position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 12px; transition: transform 0.2s, box-shadow 0.2s; }',
    '.kr-vcard.boss-slot { border-color: rgba(251,191,36,0.55); background: linear-gradient(145deg, #271b0d, #111014); }',
    '.kr-vcard.unlocked { cursor: pointer; border-color: #ec4899; box-shadow: 0 12px 30px rgba(236,72,153,0.25); }',
    '.kr-vcard.unlocked:hover { transform: translateY(-5px) scale(1.02); box-shadow: 0 18px 40px rgba(236,72,153,0.45); }',
    '.kr-vcard.unlocked img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }',
    '.kr-vcard-overlay { position: absolute; inset: auto 0 0 0; padding: 10px 8px; background: linear-gradient(0deg, rgba(0,0,0,0.92), transparent); text-align: left; }',

    /* Modal (Locked Teaser & 3D Card Unlock Reveal) */
    '#kr-modal { display: none; position: fixed; inset: 0; z-index: 210; background: rgba(0,0,0,0.86); backdrop-filter: blur(8px); align-items: center; justify-content: center; padding: 16px; }',
    '#kr-modal.open { display: flex; }',
    '@keyframes krCardFlipIn { 0% { transform: perspective(900px) rotateY(180deg) scale(0.6); opacity: 0; } 70% { transform: perspective(900px) rotateY(-12deg) scale(1.05); opacity: 1; } 100% { transform: perspective(900px) rotateY(0deg) scale(1); opacity: 1; } }',
    '.kr-modal-box { background: #18181b; border: 1px solid #3f3f46; border-radius: 24px; max-width: 420px; width: 100%; padding: 26px 22px; text-align: center; box-shadow: 0 25px 70px rgba(0,0,0,0.85); }',
    '.kr-reveal-card { width: 230px; height: 310px; margin: 14px auto 18px; border-radius: 20px; border: 3px solid #fbbf24; overflow: hidden; position: relative; box-shadow: 0 0 45px rgba(251,191,36,0.55); animation: krCardFlipIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards; background: #09090b; }',
    '.kr-reveal-card img { width: 100%; height: 100%; object-fit: cover; display: block; }',

    /* Roadmap Side Review Sheet Button (Appears next to every completed level) */
    '@keyframes krRevGlow { 0%, 100% { box-shadow: 0 0 12px rgba(56,189,248,0.45), inset 0 0 10px rgba(56,189,248,0.18); } 50% { box-shadow: 0 0 24px rgba(56,189,248,0.85), inset 0 0 14px rgba(56,189,248,0.32); } }',
    '.kr-node-review-btn { position: absolute; top: 50%; transform: translateY(-60%); z-index: 8; display: inline-flex; align-items: center; gap: 5px; padding: 6px 11px; border-radius: 999px; border: 1.5px solid #38bdf8; background: linear-gradient(135deg, rgba(8,24,48,0.94), rgba(15,35,68,0.96)); color: #e0f2fe; font-size: 10px; font-weight: 900; letter-spacing: 0.7px; text-transform: uppercase; white-space: nowrap; cursor: pointer; transition: transform 0.15s, background 0.15s, border-color 0.15s; animation: krRevGlow 2.4s infinite; }',
    '.kr-node-review-btn.side-right { left: calc(100% + 12px); }',
    '.kr-node-review-btn.side-left { right: calc(100% + 12px); }',
    '.kr-node-review-btn::before { content: ""; position: absolute; top: 50%; width: 12px; height: 2px; background: rgba(56,189,248,0.7); pointer-events: none; }',
    '.kr-node-review-btn.side-right::before { right: 100%; }',
    '.kr-node-review-btn.side-left::before { left: 100%; }',
    '.kr-node-review-btn:hover { transform: translateY(-60%) scale(1.07); border-color: #fff; background: linear-gradient(135deg, #0284c7, #2563eb); color: #fff; }',
    '.kr-node-review-btn.pending { border-color: rgba(148,163,184,0.45); background: rgba(24,24,27,0.88); color: #94a3b8; animation: none; }',
    '.kr-node-review-btn.pending::before { background: rgba(148,163,184,0.35); }',

    /* ===================== INTERACTIVE MASTER REVIEW SHEET (PDF-STYLE DOSSIER) ===================== */
    '.kr-rs-root { --rs-accent: #38bdf8; --rs-accent2: #f5efe6; --rs-glow: rgba(56,189,248,0.42); --rs-bg: radial-gradient(circle at 75% 15%, rgba(2,132,199,0.28), transparent 55%), radial-gradient(circle at 18% 85%, rgba(245,158,11,0.12), transparent 50%), linear-gradient(165deg, #030b1b 0%, #06142e 48%, #020611 100%); position: relative; min-height: 100%; padding: 0 0 80px !important; background: var(--rs-bg); color: #e2e8f0; font-family: "Noto Sans Bengali", "Plus Jakarta Sans", "Noto Sans KR", -apple-system, sans-serif; }',
    '#kr-rs-canvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; opacity: 0.92; }',
    '.kr-rs-scanlines { position: fixed; inset: 0; pointer-events: none; z-index: 2; background: repeating-linear-gradient(0deg, rgba(255,255,255,0.014) 0px, rgba(255,255,255,0.014) 1px, transparent 1px, transparent 3px); }',

    /* Sticky Reading Progress + Chapter Nav */
    '.kr-rs-sticky { position: sticky; top: 0; z-index: 30; background: rgba(4, 10, 22, 0.88); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid color-mix(in srgb, var(--rs-accent) 35%, transparent); }',
    '.kr-rs-prog-track { height: 3px; width: 100%; background: rgba(255,255,255,0.07); }',
    '.kr-rs-prog-fill { height: 100%; width: 0%; background: linear-gradient(90deg, var(--rs-accent), var(--rs-accent2)); box-shadow: 0 0 12px var(--rs-glow); transition: width 0.1s linear; }',
    '.kr-rs-toolbar { max-width: 920px; margin: 0 auto; padding: 9px 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }',
    '.kr-rs-jumps { display: flex; gap: 6px; overflow-x: auto; max-width: 100%; padding-bottom: 2px; scrollbar-width: none; }',
    '.kr-rs-jumps::-webkit-scrollbar { display: none; }',
    '.kr-rs-jbtn { padding: 5px 11px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.14); background: rgba(12,22,42,0.85); color: #cbd5e1; font-size: 11px; font-weight: 800; cursor: pointer; white-space: nowrap; transition: all 0.15s; }',
    '.kr-rs-jbtn:hover, .kr-rs-jbtn.active { border-color: var(--rs-accent); color: #fff; background: color-mix(in srgb, var(--rs-accent) 26%, #061020); box-shadow: 0 0 12px var(--rs-glow); }',
    '.kr-rs-tools { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }',
    '.kr-rs-tbtn { padding: 5px 9px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.16); background: rgba(15,23,42,0.88); color: #e2e8f0; font-size: 11px; font-weight: 800; cursor: pointer; transition: all 0.14s; white-space: nowrap; }',
    '.kr-rs-tbtn:hover, .kr-rs-tbtn.active { border-color: var(--rs-accent); color: #fff; background: color-mix(in srgb, var(--rs-accent) 26%, #071124); }',

    /* Document Page Container */
    '.kr-rs-doc { position: relative; z-index: 6; max-width: 900px; margin: 20px auto 0; padding: 0 14px; display: flex; flex-direction: column; gap: 20px; font-size: calc(15px * var(--rs-font, 1)); line-height: 1.72; }',

    /* Cover Sheet Header (PDF Title Card) */
    '.kr-rs-cover { position: relative; overflow: hidden; border-radius: 22px; padding: 24px 24px 22px; background: linear-gradient(140deg, rgba(10, 22, 46, 0.9), rgba(5, 11, 24, 0.94)); border: 1.5px solid color-mix(in srgb, var(--rs-accent) 55%, transparent); box-shadow: 0 24px 65px rgba(0,0,0,0.68), inset 0 0 38px color-mix(in srgb, var(--rs-accent) 12%, transparent); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }',
    '.kr-rs-cover-grid { display: grid; grid-template-columns: 1fr auto; gap: 18px; align-items: center; }',
    '.kr-rs-badge { display: inline-flex; align-items: center; gap: 7px; padding: 4px 12px; border-radius: 999px; background: color-mix(in srgb, var(--rs-accent) 20%, rgba(0,0,0,0.5)); border: 1px solid color-mix(in srgb, var(--rs-accent) 60%, transparent); color: var(--rs-accent2); font-size: 11px; font-weight: 900; letter-spacing: 1.2px; text-transform: uppercase; }',
    '.kr-rs-h1 { font-size: 1.7em; font-weight: 900; color: #fff; margin: 10px 0 8px; line-height: 1.25; text-shadow: 0 0 22px var(--rs-glow); }',
    '.kr-rs-intro { color: #cbd5e1; font-size: 0.95em; line-height: 1.72; }',
    '.kr-rs-stat-chips { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 14px; }',
    '.kr-rs-stat-chip { padding: 4px 11px; border-radius: 999px; background: rgba(2,6,18,0.75); border: 1px solid color-mix(in srgb, var(--rs-accent) 40%, transparent); color: #e0f2fe; font-size: 12px; font-weight: 800; }',
    '.kr-rs-cover-thumb { width: 98px; height: 132px; border-radius: 14px; overflow: hidden; border: 2px solid var(--rs-accent); box-shadow: 0 12px 28px rgba(0,0,0,0.65), 0 0 20px var(--rs-glow); flex-shrink: 0; cursor: pointer; }',
    '.kr-rs-cover-thumb img { width: 100%; height: 100%; object-fit: cover; object-position: center 15%; display: block; }',
    '.kr-rs-mood-bar { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.09); }',

    /* Section Sheet Card (Like a Crisp Frosted PDF Page) */
    '.kr-rs-sec { position: relative; border-radius: 20px; padding: 22px 22px 24px; background: rgba(9, 17, 34, 0.86); border: 1px solid color-mix(in srgb, var(--rs-accent) 32%, rgba(255,255,255,0.08)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 18px 50px rgba(0,0,0,0.52); scroll-margin-top: 76px; }',
    '.kr-rs-sec::before { content: ""; position: absolute; top: 0; left: 22px; right: 22px; height: 2px; background: linear-gradient(90deg, var(--rs-accent), transparent); opacity: 0.75; }',
    '.kr-rs-sec-head { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.09); }',
    '.kr-rs-sec-num { width: 36px; height: 36px; border-radius: 11px; flex-shrink: 0; background: linear-gradient(135deg, var(--rs-accent), color-mix(in srgb, var(--rs-accent) 45%, #1e1b4b)); color: #020617; font-weight: 900; font-size: 16px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 16px var(--rs-glow); }',
    '.kr-rs-sec-title { font-size: 1.25em; font-weight: 900; color: #fff; line-height: 1.3; }',
    '.kr-rs-sec-sub { font-size: 0.85em; color: #94a3b8; margin-top: 3px; }',

    /* Callout & Formula Strip */
    '.kr-rs-callout { padding: 12px 15px; border-radius: 13px; border-left: 3.5px solid var(--rs-accent); background: rgba(2, 8, 22, 0.72); color: #e2e8f0; margin-bottom: 14px; font-size: 0.96em; }',
    '.kr-rs-callout.warn { border-left-color: #fbbf24; background: rgba(245, 158, 11, 0.1); color: #fef3c7; }',
    '.kr-rs-callout.tip { border-left-color: #34d399; background: rgba(16, 185, 129, 0.1); color: #d1fae5; }',

    /* Grammar Family Cards */
    '.kr-rs-fam-grid { display: flex; flex-direction: column; gap: 14px; }',
    '.kr-rs-fam { border-radius: 15px; padding: 16px 17px; background: rgba(4, 10, 24, 0.78); border: 1px solid rgba(148,163,184,0.2); transition: border-color 0.18s; }',
    '.kr-rs-fam:hover { border-color: color-mix(in srgb, var(--rs-accent) 65%, transparent); }',
    '.kr-rs-fam-head { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; margin-bottom: 10px; }',
    '.kr-rs-fam-tag { padding: 3px 10px; border-radius: 999px; background: color-mix(in srgb, var(--rs-accent) 22%, #09090b); border: 1px solid var(--rs-accent); color: #fff; font-weight: 900; font-size: 0.85em; }',
    '.kr-rs-fam-title { font-size: 1.08em; font-weight: 900; color: #fff; }',
    '.kr-rs-ul { list-style: none; display: flex; flex-direction: column; gap: 8px; padding: 0; margin: 0; }',
    '.kr-rs-ul li { position: relative; padding-left: 16px; color: #dbeafe; }',
    '.kr-rs-ul li::before { content: "\\25B8"; position: absolute; left: 0; top: 0; color: var(--rs-accent); font-weight: 900; }',
    '.kr-rs-sub-ul { list-style: none; display: flex; flex-direction: column; gap: 6px; padding: 6px 0 2px 14px; margin: 4px 0 0; border-left: 2px solid rgba(148,163,184,0.22); }',
    '.kr-rs-sub-ul li { padding-left: 14px; font-size: 0.94em; color: #cbd5e1; }',
    '.kr-rs-sub-ul li::before { content: "\\2022"; color: #fde047; }',

    /* Interactive Tap-to-Speak Korean Chip */
    '.kr-ko-chip { display: inline-flex; align-items: center; gap: 4px; padding: 1px 8px; margin: 1px 2px; border-radius: 8px; border: 1px solid color-mix(in srgb, var(--rs-accent) 45%, rgba(255,255,255,0.18)); background: rgba(14, 30, 58, 0.88); color: #f8fafc; font-family: "Noto Sans KR", sans-serif; font-weight: 800; font-size: 0.94em; cursor: pointer; vertical-align: baseline; transition: transform 0.12s, background 0.12s, border-color 0.12s; touch-action: manipulation; }',
    '.kr-ko-chip:hover { border-color: #fde047; background: color-mix(in srgb, var(--rs-accent) 30%, #0f172a); transform: translateY(-1px); }',
    '.kr-ko-chip:active { transform: scale(0.95); }',
    '.kr-ko-chip .kr-ko-spk { font-size: 0.78em; opacity: 0.78; }',
    '.kr-ko-hl { display: inline-block; padding: 0 6px; border-radius: 6px; background: rgba(250, 204, 21, 0.15); border: 1px solid rgba(250, 204, 21, 0.35); color: #fde047; font-family: "Noto Sans KR", sans-serif; font-weight: 800; font-size: 0.93em; }',

    /* Conversion Mechanics Table + Self-Test Blur Mode */
    '.kr-rs-tbl-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin: 14px 0 10px; }',
    '.kr-rs-tbl-wrap { width: 100%; overflow-x: auto; border-radius: 14px; border: 1px solid color-mix(in srgb, var(--rs-accent) 35%, rgba(255,255,255,0.1)); background: rgba(2, 6, 18, 0.82); }',
    '.kr-rs-tbl { width: 100%; border-collapse: collapse; min-width: 620px; font-size: 0.88em; }',
    '.kr-rs-tbl th { padding: 11px 12px; text-align: left; background: color-mix(in srgb, var(--rs-accent) 18%, #071224); color: #fff; font-weight: 900; border-bottom: 1.5px solid color-mix(in srgb, var(--rs-accent) 45%, transparent); }',
    '.kr-rs-tbl td { padding: 10px 12px; border-bottom: 1px solid rgba(255,255,255,0.07); vertical-align: middle; color: #e2e8f0; }',
    '.kr-rs-tbl tr:last-child td { border-bottom: none; }',
    '.kr-rs-tbl tr:nth-child(even) td { background: rgba(255,255,255,0.025); }',
    '.kr-rs-tbl td.c-type { font-weight: 900; color: var(--rs-accent2); white-space: nowrap; }',
    '.kr-rs-tbl td.c-fixed { color: #7dd3fc; font-family: "Noto Sans KR", "Noto Sans Bengali", sans-serif; }',
    '.kr-rs-tbl td.c-polite { color: #fde047; font-family: "Noto Sans KR", "Noto Sans Bengali", sans-serif; font-weight: 700; }',
    '.kr-rs-tbl td.c-formal { color: #34d399; font-family: "Noto Sans KR", "Noto Sans Bengali", sans-serif; font-weight: 800; }',
    '.kr-rs-tbl.self-test td.c-mask { filter: blur(6px); cursor: pointer; user-select: none; transition: filter 0.2s; }',
    '.kr-rs-tbl.self-test td.c-mask.peek { filter: none; }',

    /* Numbered Cards + Twin Showdown + Golden Pronunciation */
    '.kr-rs-num-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 11px; margin-top: 12px; }',
    '.kr-rs-num-card { padding: 14px; border-radius: 14px; background: rgba(4, 10, 24, 0.8); border: 1px solid rgba(148,163,184,0.22); }',
    '.kr-rs-twin-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; margin-bottom: 14px; }',
    '.kr-rs-twin-card { padding: 14px 16px; border-radius: 15px; background: linear-gradient(135deg, rgba(14,30,58,0.85), rgba(30,14,42,0.85)); border: 1px solid color-mix(in srgb, var(--rs-accent) 45%, transparent); display: flex; align-items: center; justify-content: space-between; gap: 10px; }',
    '.kr-rs-twin-vs { width: 32px; height: 32px; border-radius: 50%; background: var(--rs-accent); color: #020617; font-weight: 900; font-size: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }',
    '.kr-rs-pron-card { padding: 14px 16px; border-radius: 15px; background: linear-gradient(135deg, rgba(245,158,11,0.12), rgba(4,10,24,0.88)); border: 1px solid rgba(251,191,36,0.45); margin-top: 10px; }',
    '.kr-rs-phonetic { display: inline-block; padding: 1px 7px; border-radius: 6px; background: rgba(52,211,153,0.18); border: 1px solid rgba(52,211,153,0.45); color: #6ee7b7; font-family: "Noto Sans KR", sans-serif; font-weight: 900; }',

    /* Print / Save PDF Clean Styles */
    '@media print {',
    '  body * { visibility: hidden !important; }',
    '  #kr-shell, #kr-shell .kr-body, .kr-rs-root, .kr-rs-doc, .kr-rs-doc * { visibility: visible !important; }',
    '  #kr-shell { position: static !important; height: auto !important; overflow: visible !important; background: #fff !important; }',
    '  .kr-topbar, .kr-rs-sticky, #kr-rs-canvas, .kr-rs-scanlines, .kr-rs-mood-bar, .kr-ko-spk { display: none !important; }',
    '  .kr-rs-root { background: #fff !important; color: #111 !important; padding: 0 !important; }',
    '  .kr-rs-cover, .kr-rs-sec, .kr-rs-fam, .kr-rs-callout, .kr-rs-num-card, .kr-rs-twin-card, .kr-rs-pron-card, .kr-rs-tbl-wrap { background: #fff !important; color: #111 !important; border-color: #cbd5e1 !important; box-shadow: none !important; break-inside: avoid; }',
    '  .kr-rs-h1, .kr-rs-sec-title, .kr-rs-fam-title, .kr-rs-ul li, .kr-rs-sub-ul li, .kr-rs-intro, .kr-rs-tbl th, .kr-rs-tbl td, .kr-ko-chip, .kr-ko-hl { color: #111 !important; background: #f8fafc !important; text-shadow: none !important; }',
    '}',

    '@media (max-width: 720px) {',
    '  .kr-hero-card { grid-template-columns: 1fr; text-align: center; }',
    '  .kr-mystery-mini { margin: 0 auto; }',
    '  .kr-anki-btns { grid-template-columns: repeat(2, 1fr); }',
    '  .kr-korean-big { font-size: 36px; }',
    '  .kr-rs-cover-grid { grid-template-columns: 1fr; }',
    '  .kr-rs-cover-thumb { width: 76px; height: 102px; }',
    '  .kr-rs-sec { padding: 16px 14px 18px; }',
    '  .kr-node-review-btn { padding: 5px 8px; font-size: 9px; }',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  // ===== 2. HELPERS =====
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function myEmail() {
    return (typeof currentEmail !== 'undefined' && currentEmail) ? currentEmail.toLowerCase() : 'guest';
  }

  function isBossLevel(lvl) {
    return BOSS_LEVELS.indexOf(lvl) !== -1;
  }

  function getZoneForLevel(lvl) {
    for (var i = 0; i < ZONES.length; i++) {
      if (lvl >= ZONES[i].start && lvl <= ZONES[i].end) return ZONES[i];
    }
    return ZONES[0];
  }

  function getRankTitle(highestUnlocked) {
    if (highestUnlocked >= 50) return 'TOPIK IV Legend';
    if (highestUnlocked >= 36) return 'TOPIK IV Challenger';
    if (highestUnlocked >= 21) return 'TOPIK III Explorer';
    if (highestUnlocked >= 9)  return 'TOPIK II Voyager';
    return 'TOPIK I Apprentice';
  }

  function defaultProgress() {
    return {
      unlocked_level: 1,
      xp: 0,
      streak: 0,
      last_study_day: '',
      stages_done: {},     // e.g. { "1": [0,1,2] }
      unlocked_cards: {},  // e.g. { "1": { name: "...", image: "...", unlockedAt: "..." } }
      srs: {}              // e.g. { "w_id": { ko, en, bn, ex, exTrans, intervalDays, dueAt, reps } }
    };
  }

  function loadLocalProgress() {
    var key = STORAGE_PREFIX + myEmail();
    try {
      var raw = window.localStorage.getItem(key);
      if (raw) {
        var parsed = JSON.parse(raw);
        return Object.assign(defaultProgress(), parsed);
      }
    } catch (e) {}
    return defaultProgress();
  }

  function saveProgress() {
    if (!progress) return;
    var key = STORAGE_PREFIX + myEmail();
    try { window.localStorage.setItem(key, JSON.stringify(progress)); } catch (e) {}

    // Cloud sync to Supabase if table exists
    var em = myEmail();
    if (em && em !== 'guest' && typeof currentToken !== 'undefined' && currentToken) {
      fetch(SUPABASE_URL + '/rest/v1/korean_progress?on_conflict=email', {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + currentToken,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify({
          email: em,
          unlocked_level: progress.unlocked_level,
          xp: progress.xp,
          streak: progress.streak,
          data: progress,
          updated_at: new Date().toISOString()
        })
      }).catch(function () {});
    }
  }

  function loadCloudProgress() {
    var em = myEmail();
    if (!em || em === 'guest' || typeof currentToken === 'undefined' || !currentToken) {
      return Promise.resolve();
    }
    return fetch(SUPABASE_URL + '/rest/v1/korean_progress?email=eq.' + encodeURIComponent(em) + '&select=*', {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken
      }
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) {
        cloudLoaded = true;
        if (rows && rows[0] && rows[0].data) {
          var cloud = Object.assign(defaultProgress(), rows[0].data);
          // Keep whichever has higher XP / progress
          if ((cloud.xp || 0) >= (progress.xp || 0) && (cloud.unlocked_level || 1) >= (progress.unlocked_level || 1)) {
            progress = cloud;
            try { window.localStorage.setItem(STORAGE_PREFIX + em, JSON.stringify(progress)); } catch (e) {}
          }
        }
      }).catch(function () {});
  }

  function touchStreak(xpGain) {
    var today = new Date().toISOString().slice(0, 10);
    if (progress.last_study_day !== today) {
      var yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      progress.streak = (progress.last_study_day === yest) ? ((progress.streak || 0) + 1) : 1;
      progress.last_study_day = today;
    }
    if (xpGain) progress.xp = (progress.xp || 0) + xpGain;
    saveProgress();
    updateTopHUD();
  }

  function getDueSrsCards() {
    if (!progress || !progress.srs) return [];
    var now = Date.now();
    var due = [];
    for (var k in progress.srs) {
      if (Object.prototype.hasOwnProperty.call(progress.srs, k)) {
        var item = progress.srs[k];
        if (!item.dueAt || item.dueAt <= now) {
          due.push(Object.assign({ id: k }, item));
        }
      }
    }
    return due;
  }

  function countMasteredWords() {
    if (!progress || !progress.srs) return 0;
    var c = 0;
    for (var k in progress.srs) {
      if (Object.prototype.hasOwnProperty.call(progress.srs, k)) c++;
    }
    return c;
  }

  function countUnlockedCards() {
    if (!progress || !progress.unlocked_cards) return 0;
    return Object.keys(progress.unlocked_cards).length;
  }

  // Universal Korean Audio Engine v4 (Full-Sentence & Word Reliable on Phone, Tablet & Laptop)
  // Fixes:
  //  1. Stops cutting off Android OS TTS at 750ms (gives slow mobile sentences 2.6s to start)
  //  2. Replaces Youdao (dictionary-only) as #1 Cloud MP3 with StreamElements Seoyeon (full Korean TTS)
  //  3. Shows honest button state: Loading -> Speaking (only when audio actually plays) or Failed
  var KR_TTS_MODE_KEY = 'gp_kr_tts_mode';
  var krVoices = [];
  var krWatchdogTimer = null;
  var krAudioEl = null;
  var krSpeakSeq = 0;
  var krAudioUnlocked = false;
  var krTtsMode = (function () {
    try { return window.localStorage.getItem(KR_TTS_MODE_KEY) || 'auto'; } catch (e) { return 'auto'; }
  })();

  window.gpKrGetTtsMode = function () { return krTtsMode; };
  window.gpKrCycleTtsMode = function () {
    var order = ['auto', 'os', 'mp3'];
    var next = order[(order.indexOf(krTtsMode) + 1) % order.length];
    krTtsMode = next;
    try { window.localStorage.setItem(KR_TTS_MODE_KEY, krTtsMode); } catch (e) {}
    return krTtsMode;
  };

  function loadKrVoices() {
    if (!('speechSynthesis' in window)) return [];
    try {
      var list = window.speechSynthesis.getVoices() || [];
      if (list.length > 0) krVoices = list;
    } catch (e) {}
    return krVoices;
  }

  if ('speechSynthesis' in window) {
    loadKrVoices();
    try {
      window.speechSynthesis.onvoiceschanged = loadKrVoices;
    } catch (e) {}
  }

  function pickKoreanVoice() {
    var list = loadKrVoices();
    var koList = [];
    for (var i = 0; i < list.length; i++) {
      var lang = (list[i].lang || '').toLowerCase();
      if (lang === 'ko-kr' || lang === 'ko_kr' || lang.indexOf('ko') === 0) {
        koList.push(list[i]);
      }
    }
    if (koList.length === 0) return null;
    for (var j = 0; j < koList.length; j++) {
      if (koList[j].localService) return koList[j];
    }
    return koList[0];
  }

  function getKrAudio() {
    if (!krAudioEl) {
      krAudioEl = document.createElement('audio');
      krAudioEl.preload = 'auto';
      krAudioEl.setAttribute('playsinline', '');
    }
    return krAudioEl;
  }

  // Unlock <audio> synchronously inside user tap so mobile browsers allow async fallback playback
  function unlockKrAudio() {
    if (krAudioUnlocked) return;
    try {
      var a = getKrAudio();
      a.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      a.volume = 0.01;
      var p = a.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          krAudioUnlocked = true;
          a.pause();
          a.volume = 1.0;
        }).catch(function () {});
      }
    } catch (e) {}
  }

  function getSpeakBtn(ev) {
    try {
      return ev && (ev.currentTarget || (ev.target && ev.target.closest && ev.target.closest('button')));
    } catch (e) { return null; }
  }

  function setSpeakBtnState(btn, state) {
    if (!btn) return;
    try {
      if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
      clearTimeout(btn._flashT);
      if (state === 'loading') {
        btn.style.boxShadow = '0 0 12px rgba(251,191,36,0.6)';
        btn.style.borderColor = '#fbbf24';
        btn.innerHTML = '\u23F3 Loading...';
      } else if (state === 'playing') {
        btn.style.boxShadow = '0 0 18px rgba(52,211,153,0.85)';
        btn.style.borderColor = '#34d399';
        btn.innerHTML = '\uD83D\uDD0A Speaking';
      } else if (state === 'error') {
        btn.style.boxShadow = '0 0 14px rgba(244,63,94,0.7)';
        btn.style.borderColor = '#f43f5e';
        btn.innerHTML = '\u26A0\uFE0F No Audio';
        btn._flashT = setTimeout(function () { setSpeakBtnState(btn, 'idle'); }, 1800);
      } else {
        btn.style.boxShadow = '';
        btn.style.borderColor = '';
        if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
      }
    } catch (e) {}
  }

  function buildKoreanMp3Urls(cleanText) {
    var trimmed = cleanText.slice(0, 180);
    var qFull = encodeURIComponent(trimmed);
    // Strip punctuation for dictionary fallback
    var noPunct = trimmed.replace(/[.,!?;:~()\[\]"']/g, ' ').replace(/\s+/g, ' ').trim();
    var qPlain = encodeURIComponent(noPunct);
    var isShortWord = noPunct.indexOf(' ') === -1 && noPunct.length <= 8;

    var urls = [
      // 1. StreamElements Polly Korean (Seoyeon) — handles full Korean sentences & conjugated words
      'https://api.streamelements.com/kappa/v2/speech?voice=Seoyeon&text=' + qFull,
      // 2. Google Translate TTS (works whenever browser does not block Referer)
      'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=ko&q=' + qFull,
      'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ko&q=' + qFull
    ];
    // 3. Youdao only as last fallback for single dictionary words (fails on full sentences)
    if (isShortWord) {
      urls.push('https://dict.youdao.com/dictvoice?audio=' + qPlain + '&le=ko');
    }
    return urls;
  }

  function playKoreanMp3(cleanText, seqId, fallbackToOs, btn) {
    var urls = buildKoreanMp3Urls(cleanText);
    var audio = getKrAudio();
    var idx = 0;

    function tryNext() {
      if (seqId !== krSpeakSeq) return;
      if (idx >= urls.length) {
        if (fallbackToOs) {
          runNativeKoreanSpeech(cleanText, seqId, false, btn);
        } else {
          setSpeakBtnState(btn, 'error');
        }
        return;
      }
      var srcUrl = urls[idx++];
      var sourceTimer = setTimeout(function () {
        if (seqId === krSpeakSeq && audio.paused) {
          tryNext();
        }
      }, 3200);

      audio.onplaying = function () {
        clearTimeout(sourceTimer);
        if (seqId === krSpeakSeq) setSpeakBtnState(btn, 'playing');
      };
      audio.onended = function () {
        clearTimeout(sourceTimer);
        audio.onerror = null;
        if (seqId === krSpeakSeq) setSpeakBtnState(btn, 'idle');
      };
      audio.onerror = function () {
        clearTimeout(sourceTimer);
        if (seqId !== krSpeakSeq) return;
        tryNext();
      };

      try {
        audio.pause();
        audio.src = srcUrl;
        audio.currentTime = 0;
        audio.volume = 1.0;
        var p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {
            clearTimeout(sourceTimer);
            if (seqId !== krSpeakSeq) return;
            tryNext();
          });
        }
      } catch (e) {
        clearTimeout(sourceTimer);
        tryNext();
      }
    }

    tryNext();
  }

  function runNativeKoreanSpeech(cleanText, seqId, allowMp3Fallback, btn) {
    if (!('speechSynthesis' in window)) {
      if (allowMp3Fallback) playKoreanMp3(cleanText, seqId, false, btn);
      else setSpeakBtnState(btn, 'error');
      return;
    }
    var synth = window.speechSynthesis;
    try {
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
      if (synth.paused) synth.resume();

      var u = new SpeechSynthesisUtterance(cleanText);
      u.lang = 'ko-KR';
      u.rate = 0.88;
      u.volume = 1.0;

      var v = pickKoreanVoice();
      if (v) u.voice = v;

      window._gpActiveUtterance = u;

      var started = false;
      u.onstart = function () {
        started = true;
        if (krWatchdogTimer) { clearTimeout(krWatchdogTimer); krWatchdogTimer = null; }
        if (seqId === krSpeakSeq) setSpeakBtnState(btn, 'playing');
      };
      u.onend = function () {
        if (krWatchdogTimer) { clearTimeout(krWatchdogTimer); krWatchdogTimer = null; }
        if (seqId === krSpeakSeq) setSpeakBtnState(btn, 'idle');
      };
      u.onerror = function () {
        if (krWatchdogTimer) { clearTimeout(krWatchdogTimer); krWatchdogTimer = null; }
        if (seqId !== krSpeakSeq) return;
        if (!started && allowMp3Fallback) {
          playKoreanMp3(cleanText, seqId, false, btn);
        } else if (!started) {
          setSpeakBtnState(btn, 'error');
        }
      };

      synth.speak(u);
      if (synth.paused) synth.resume();

      if (allowMp3Fallback) {
        if (krWatchdogTimer) clearTimeout(krWatchdogTimer);
        // Generous 2400ms window so Android/Tablet OS TTS has time to initialize long sentences
        krWatchdogTimer = setTimeout(function () {
          if (seqId === krSpeakSeq && !started) {
            try { synth.cancel(); } catch (e) {}
            playKoreanMp3(cleanText, seqId, false, btn);
          }
        }, 2400);
      } else {
        if (krWatchdogTimer) clearTimeout(krWatchdogTimer);
        krWatchdogTimer = setTimeout(function () {
          if (seqId === krSpeakSeq && !started) {
            setSpeakBtnState(btn, 'error');
          }
        }, 2800);
      }
    } catch (e) {
      if (allowMp3Fallback) playKoreanMp3(cleanText, seqId, false, btn);
      else setSpeakBtnState(btn, 'error');
    }
  }

  window.gpKrSpeak = function (text, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    if (ev && ev.preventDefault) ev.preventDefault();
    var cleanText = String(text || '').trim();
    if (!cleanText) return;

    var btn = getSpeakBtn(ev);
    setSpeakBtnState(btn, 'loading');

    krSpeakSeq++;
    var mySeq = krSpeakSeq;

    if (krWatchdogTimer) { clearTimeout(krWatchdogTimer); krWatchdogTimer = null; }
    try { if (krAudioEl) krAudioEl.pause(); } catch (e) {}

    if (krTtsMode === 'mp3') {
      playKoreanMp3(cleanText, mySeq, true, btn);
      return;
    }
    if (krTtsMode === 'os') {
      runNativeKoreanSpeech(cleanText, mySeq, false, btn);
      return;
    }

    // AUTO mode:
    // If device has a Korean OS voice, use native OS speech (with 2.4s fallback to Cloud MP3).
    // If device has NO Korean OS voice, play Cloud MP3 (Seoyeon) directly.
    var hasKoVoice = !!pickKoreanVoice();
    if (hasKoVoice) {
      unlockKrAudio();
      runNativeKoreanSpeech(cleanText, mySeq, true, btn);
    } else {
      playKoreanMp3(cleanText, mySeq, true, btn);
    }
  };

  // ===== 3. MOUNT LAUNCH BUTTON & SHELL =====
  function mountKoreanUI() {
    // 1. Prominent Launch Button in Desktop Battle Header (fallback to Chat Actions)
    var bHeader = document.querySelector('#battle-shell .battle-header');
    if (bHeader && !document.getElementById('kr-open-btn')) {
      var btn = document.createElement('button');
      btn.id = 'kr-open-btn';
      btn.className = 'kr-launch-btn';
      btn.textContent = '\uD83C\uDDF0\uD83C\uDDF7 Korean Quest';
      btn.onclick = function () { window.gpOpenKorean(); };
      bHeader.appendChild(btn);
    } else if (!document.getElementById('kr-open-btn')) {
      var cAct = document.querySelector('.chat-actions');
      if (cAct) {
        var cBtn = document.createElement('button');
        cBtn.id = 'kr-open-btn';
        cBtn.className = 'kr-launch-btn';
        cBtn.textContent = '\uD83C\uDDF0\uD83C\uDDF7 Korean';
        cBtn.onclick = function () { window.gpOpenKorean(); };
        cAct.insertBefore(cBtn, cAct.firstChild);
      }
    }

    // 2. Mobile Tab Bar Button
    var mTabs = document.querySelector('.gp-mobile-tabs');
    if (mTabs && !document.getElementById('mtab-kr')) {
      var mBtn = document.createElement('button');
      mBtn.id = 'mtab-kr';
      mBtn.className = 'gp-mobile-tab-btn';
      mBtn.textContent = '\uD83C\uDDF0\uD83C\uDDF7 Korean';
      mBtn.onclick = function () { window.gpOpenKorean(); };
      mTabs.appendChild(mBtn);
    }

    // 3. Fullscreen Shell
    if (!document.getElementById('kr-shell')) {
      var shell = document.createElement('div');
      shell.id = 'kr-shell';
      shell.innerHTML = ''
        + '<div class="kr-topbar">'
        + '  <div class="kr-top-inner">'
        + '    <div class="kr-brand">'
        + '      <div class="kr-logo">\uD55C</div>'
        + '      <div>'
        + '        <div class="kr-title">SEOUL QUEST &bull; TOPIK I &rarr; IV</div>'
        + '        <div id="kr-rank-sub" class="kr-rank-sub">TOPIK I Apprentice</div>'
        + '      </div>'
        + '    </div>'
        + '    <div class="kr-stats-bar">'
        + '      <span class="kr-pill">\uD83D\uDD25 <strong id="kr-stat-streak">0d</strong></span>'
        + '      <span class="kr-pill">\u26A1 <strong id="kr-stat-xp">0</strong> XP</span>'
        + '      <span class="kr-pill">\uD83C\uDCCF <strong id="kr-stat-cards">0</strong>/50</span>'
        + '      <span class="kr-pill">\uD83D\uDCDA <strong id="kr-stat-words">0</strong>/5000</span>'
        + '      <button class="kr-back-btn" onclick="window.gpCloseKorean()">&larr; Back</button>'
        + '    </div>'
        + '  </div>'
        + '  <div class="kr-nav-row">'
        + '    <div class="kr-tabs">'
        + '      <button id="kr-tab-map" class="kr-tab active" onclick="window.gpKrSwitchView(\'map\')">\uD83D\uDDFA\uFE0F 50-Level Roadmap</button>'
        + '      <button id="kr-tab-vault" class="kr-tab" onclick="window.gpKrSwitchView(\'vault\')">\uD83C\uDCCF Card Vault</button>'
        + '      <button id="kr-tab-review" class="kr-tab" onclick="window.gpKrSwitchView(\'review\')">\uD83E\uDDE0 Anki Review <span id="kr-due-badge" class="kr-due-badge" style="display:none;">0</span></button>'
        + '    </div>'
        + '    <div id="kr-nav-right"></div>'
        + '  </div>'
        + '</div>'
        + '<div id="kr-body" class="kr-body"></div>';
      document.body.appendChild(shell);
    }

    // 4. Modal for Locked Teasers & 3D Card Reveal
    if (!document.getElementById('kr-modal')) {
      var modal = document.createElement('div');
      modal.id = 'kr-modal';
      modal.onclick = function (e) { if (e.target === modal) window.gpKrCloseModal(); };
      modal.innerHTML = '<div id="kr-modal-box" class="kr-modal-box"></div>';
      document.body.appendChild(modal);
    }
  }

  function updateTopHUD() {
    if (!progress) return;
    var rEl = document.getElementById('kr-rank-sub');
    var sEl = document.getElementById('kr-stat-streak');
    var xEl = document.getElementById('kr-stat-xp');
    var cEl = document.getElementById('kr-stat-cards');
    var wEl = document.getElementById('kr-stat-words');
    var dEl = document.getElementById('kr-due-badge');

    if (rEl) rEl.textContent = getRankTitle(progress.unlocked_level || 1) + ' \u2022 Level ' + (progress.unlocked_level || 1) + ' of 50';
    if (sEl) sEl.textContent = (progress.streak || 0) + 'd';
    if (xEl) xEl.textContent = progress.xp || 0;
    if (cEl) cEl.textContent = countUnlockedCards();
    if (wEl) wEl.textContent = countMasteredWords();

    var dueCount = getDueSrsCards().length;
    if (dEl) {
      dEl.textContent = dueCount;
      dEl.style.display = dueCount > 0 ? 'inline-block' : 'none';
    }

    ['map', 'vault', 'review'].forEach(function (t) {
      var b = document.getElementById('kr-tab-' + t);
      if (b) b.classList.toggle('active', krView === t || (t === 'map' && (krView === 'level' || krView === 'study')));
    });
  }

  // ===== 4. RENDER: 50-LEVEL CANDY CRUSH WINDING ROADMAP =====
  function renderRoadmap() {
    krView = 'map';
    updateTopHUD();
    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (navR) {
      navR.innerHTML = '<button class="kr-zjump-btn" onclick="window.gpKrJumpCurrent()">\uD83D\uDCCD Jump to Level ' + (progress.unlocked_level || 1) + '</button>';
    }
    if (!body) return;

    var jumpBar = '<div class="kr-zone-jump">'
      + ZONES.map(function (z) {
          return '<button class="kr-zjump-btn" onclick="window.gpKrScrollZone(' + z.id + ')">'
            + '<span style="color:' + z.color + ';">\u25CF</span> ' + esc(z.name) + ' (Lv ' + z.start + '-' + z.end + ')</button>';
        }).join('')
      + '</div>';

    var zonesHtml = '';
    var stepY = 108;
    var padTop = 64;
    var padBot = 58;
    // Smooth winding X percentages (left -> center -> right -> center -> left)
    var xWave = [50, 74, 80, 62, 34, 20, 28, 52];

    for (var zi = 0; zi < ZONES.length; zi++) {
      var z = ZONES[zi];
      var count = (z.end - z.start) + 1;
      var canvasH = padTop + (count - 1) * stepY + padBot;
      var pts = [];
      var nodesHtml = '';

      for (var i = 0; i < count; i++) {
        var lvl = z.start + i;
        var boss = isBossLevel(lvl);
        var xPct = boss ? 50 : xWave[(lvl - 1) % xWave.length];
        var yPx = padTop + i * stepY;
        pts.push({ x: xPct, y: yPx, lvl: lvl });

        var unlocked = lvl <= (progress.unlocked_level || 1);
        var cardObj = progress.unlocked_cards && progress.unlocked_cards[String(lvl)];
        var doneStages = (progress.stages_done && progress.stages_done[String(lvl)]) ? progress.stages_done[String(lvl)].length : 0;
        var isDone = !!cardObj || doneStages >= 10 || (progress.unlocked_level || 1) > lvl;
        var isCurrent = (lvl === (progress.unlocked_level || 1)) && !isDone;
        var hasContent = !!(window.GP_KR_LEVELS[lvl] && window.GP_KR_LEVELS[lvl].stages && window.GP_KR_LEVELS[lvl].stages.length > 0);
        var hasReview = !!(window.GP_KR_LEVELS[lvl] && window.GP_KR_LEVELS[lvl].reviewSheet);

        var cls = 'kr-node-btn'
          + (boss ? ' boss' : '')
          + (isDone ? ' done' : (isCurrent ? ' current' : ''));

        var inner = '';
        if (isDone && cardObj && cardObj.image) {
          inner = '<img src="' + esc(cardObj.image) + '" alt="Unlocked" />'
            + '<span style="position:relative;z-index:2;background:rgba(0,0,0,0.68);padding:2px 6px;border-radius:8px;font-size:11px;font-weight:900;color:#34d399;">\u2605 ' + lvl + '</span>';
        } else if (unlocked) {
          inner = '<span class="kr-node-num">' + lvl + '</span>'
            + '<span class="kr-node-sub">' + (boss ? 'BOSS' : (doneStages + '/10')) + '</span>';
        } else {
          // ZERO SPOILERS on locked nodes
          inner = '<span class="kr-node-num" style="font-size:15px;">' + (boss ? '\uD83D\uDC51' : '\uD83D\uDD12') + '</span>'
            + '<span class="kr-node-sub">Lv ' + lvl + '</span>';
        }

        var labelText = isDone
          ? ('\u2605 ' + esc((cardObj && cardObj.name) ? cardObj.name : ('Level ' + lvl)))
          : (boss ? z.bossLabel : (isCurrent ? (hasContent ? 'Tap to Play' : 'Ready for Content') : ('Mystery #' + lvl)));

        var revSideCls = (xPct > 55) ? 'side-left' : 'side-right';
        var reviewSideHtml = isDone
          ? ('  <button class="kr-node-review-btn ' + revSideCls + (hasReview ? '' : ' pending') + '" title="Open Level ' + lvl + ' Master Review Sheet" onclick="event.stopPropagation(); window.gpKrOpenReviewSheet(' + lvl + ', \'map\')">\uD83D\uDCD8 ' + (hasReview ? 'Review' : 'Sheet') + '</button>')
          : '';

        nodesHtml += ''
          + '<div id="kr-node-' + lvl + '" class="kr-node-wrap" style="left:' + xPct + '%;top:' + yPx + 'px;">'
          + (isCurrent ? '<div class="kr-here-tag">YOU ARE HERE</div>' : '')
          + '  <button class="' + cls + '" onclick="window.gpKrClickNode(' + lvl + ')">' + inner + '</button>'
          +    reviewSideHtml
          + '  <div class="kr-node-label' + (boss ? ' boss-lbl' : '') + '">' + labelText + '</div>'
          + '</div>';
      }

      // Build smooth SVG Bezier path connecting all nodes in this Zone (viewBox width 1000 x canvasH)
      var pathD = '';
      for (var p = 0; p < pts.length; p++) {
        var px = pts[p].x * 10;
        var py = pts[p].y;
        if (p === 0) {
          pathD += 'M ' + px + ' ' + py;
        } else {
          var prevX = pts[p - 1].x * 10;
          var prevY = pts[p - 1].y;
          var midY = (prevY + py) / 2;
          pathD += ' C ' + prevX + ' ' + midY + ', ' + px + ' ' + midY + ', ' + px + ' ' + py;
        }
      }

      zonesHtml += ''
        + '<div id="kr-zone-' + z.id + '" class="kr-zone-block" style="background:' + z.bg + ';border-color:' + z.color + '44;">'
        + '  <div class="kr-zone-head">'
        + '    <div>'
        + '      <span class="kr-zone-chip" style="background:' + z.color + ';">' + esc(z.name) + '</span>'
        + '      <div class="kr-zone-title" style="margin-top:6px;">' + esc(z.title) + '</div>'
        + '    </div>'
        + '    <div class="kr-zone-sub">Levels ' + z.start + ' &ndash; ' + z.end + ' &bull; ' + (count * 100) + ' Words</div>'
        + '  </div>'
        + '  <div class="kr-path-canvas" style="height:' + canvasH + 'px;">'
        + '    <svg class="kr-path-svg" viewBox="0 0 1000 ' + canvasH + '" preserveAspectRatio="none">'
        + '      <path d="' + pathD + '" fill="none" stroke="' + z.color + '" stroke-opacity="0.22" stroke-width="18" stroke-linecap="round" />'
        + '      <path d="' + pathD + '" fill="none" stroke="' + z.color + '" stroke-opacity="0.65" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round" />'
        + '    </svg>'
        +      nodesHtml
        + '  </div>'
        + '</div>';
    }

    body.innerHTML = jumpBar + '<div class="kr-map-wrap">' + zonesHtml + '</div>';
  }

  window.gpKrScrollZone = function (zId) {
    var el = document.getElementById('kr-zone-' + zId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.gpKrJumpCurrent = function () {
    var el = document.getElementById('kr-node-' + (progress.unlocked_level || 1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  window.gpKrClickNode = function (lvl) {
    var unlocked = lvl <= (progress.unlocked_level || 1);
    if (!unlocked) {
      var z = getZoneForLevel(lvl);
      var boss = isBossLevel(lvl);
      openModal(''
        + '<div style="font-size:44px;margin-bottom:8px;">' + (boss ? '\uD83D\uDC51' : '\uD83D\uDD12') + '</div>'
        + '<div style="font-size:11px;font-weight:900;letter-spacing:2px;color:' + z.color + ';text-transform:uppercase;">' + esc(z.name) + (boss ? ' &bull; CHECKPOINT BOSS' : '') + '</div>'
        + '<h3 style="font-size:24px;font-weight:900;color:#fff;margin:6px 0 8px;">Level ' + lvl + ' Sealed</h3>'
        + '<p style="font-size:13px;color:#a1a1aa;line-height:1.6;margin-bottom:18px;">'
        +   'Complete <strong style="color:#fff;">Level ' + (lvl - 1) + '</strong> to break the seal and enter this Mystery Realm. '
        +   (boss ? 'A special Checkpoint Boss Card is hidden behind this gate!' : 'An unknown collectible card is waiting at 100% completion.')
        + '</p>'
        + '<button class="kr-tab active" style="padding:10px 24px;" onclick="window.gpKrCloseModal()">Got it</button>'
      );
      return;
    }
    renderLevelHub(lvl);
  };

  // ===== 5. RENDER: LEVEL HUB (DYNAMIC THEME + 10 STAGES + ZERO SPOILERS) =====
  function renderLevelHub(lvl) {
    krView = 'level';
    activeLevelNum = lvl;
    updateTopHUD();

    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (navR) {
      navR.innerHTML = '<button class="kr-back-btn" onclick="window.gpKrSwitchView(\'map\')">&larr; Back to Roadmap</button>';
    }
    if (!body) return;

    var z = getZoneForLevel(lvl);
    var boss = isBossLevel(lvl);
    var cfg = window.GP_KR_LEVELS[lvl] || null;
    var theme = (cfg && cfg.theme) ? cfg.theme : {
      bg: 'radial-gradient(circle at top right, ' + z.color + '26 0%, #09090b 62%)',
      accent: z.color,
      particles: boss ? ['\u2728', '\uD83D\uDC51', '\u2B50'] : ['\u2728', '\u25C7', '\u2022'],
      subtitle: boss ? 'Checkpoint Boss Realm • Defeat all stages to unlock the Boss Card' : 'Mystery Realm • Complete all 10 missions to unveil the hidden card'
    };

    var doneList = (progress.stages_done && progress.stages_done[String(lvl)]) ? progress.stages_done[String(lvl)] : [];
    var pct = Math.min(100, Math.round((doneList.length / 10) * 100));
    var unlockedCard = progress.unlocked_cards && progress.unlocked_cards[String(lvl)];

    // Ambient floating particles (subtle thematic hints bloom as pct rises!)
    var particlesHtml = '';
    var pList = theme.particles || ['\u2728'];
    var pCount = Math.max(8, Math.round(8 + (pct / 10)));
    for (var pi = 0; pi < pCount; pi++) {
      var sym = pList[pi % pList.length];
      var left = ((pi * 17 + 7) % 94) + 3;
      var dur = 9 + (pi % 7) * 2;
      var delay = -(pi * 1.4);
      var size = 14 + (pi % 4) * 5;
      particlesHtml += '<span class="kr-particle" style="left:' + left + '%;font-size:' + size + 'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's;color:' + (theme.accent || z.color) + ';">' + sym + '</span>';
    }

    // Subtle aesthetic relic unlocks (only if provided in level config — never spoils name!)
    var relicsHtml = '';
    if (theme.relics && theme.relics.length > 0) {
      relicsHtml = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">'
        + theme.relics.map(function (r, idx) {
            var reqPct = (idx + 1) * 25;
            var shown = pct >= reqPct || !!unlockedCard;
            return '<span style="font-size:11px;font-weight:800;padding:4px 10px;border-radius:999px;background:' + (shown ? 'rgba(255,255,255,0.1)' : '#111114') + ';border:1px solid ' + (shown ? (theme.accent || z.color) : '#27272a') + ';color:' + (shown ? '#fff' : '#52525b') + ';">'
              + (shown ? (r.icon + ' ' + esc(r.label)) : ('\uD83D\uDD12 Motif at ' + reqPct + '%')) + '</span>';
          }).join('')
        + '</div>';
    }

    // Mystery Card Preview Box
    var mysteryCardHtml = unlockedCard
      ? '<div class="kr-mystery-mini" style="border-color:#34d399;cursor:pointer;" onclick="window.gpKrInspectCard(' + lvl + ')">'
        + (unlockedCard.image ? '<img src="' + esc(unlockedCard.image) + '" alt="' + esc(unlockedCard.name) + '" />' : '')
        + '<div class="kr-vcard-overlay"><div style="font-size:11px;font-weight:900;color:#fff;">' + esc(unlockedCard.name) + '</div><div style="font-size:9px;color:#34d399;font-weight:800;">UNLOCKED</div></div>'
        + '</div>'
      : '<div class="kr-mystery-mini" style="border-color:' + (theme.accent || z.color) + ';">'
        + '  <div style="font-size:34px;font-weight:900;color:' + (theme.accent || z.color) + ';">?</div>'
        + '  <div style="font-size:10px;font-weight:900;letter-spacing:1px;color:#e4e4e7;margin-top:6px;">' + (boss ? 'BOSS CARD' : 'MYSTERY CARD') + '</div>'
        + '  <div style="font-size:10px;color:#a1a1aa;margin-top:4px;">Unlocks at 100%</div>'
        + '</div>';

    // 10 Mission Stages
    var hasStages = !!(cfg && cfg.stages && cfg.stages.length > 0);
    var stagesHtml = '';
    for (var s = 0; s < 10; s++) {
      var stData = (hasStages && cfg.stages[s]) ? cfg.stages[s] : null;
      var isCleared = doneList.indexOf(s) !== -1;

      if (stData) {
        var vocabCount = stData.vocab ? stData.vocab.length : 0;
        var gramCount = stData.grammar ? stData.grammar.length : 0;
        stagesHtml += ''
          + '<div class="kr-stage-card playable' + (isCleared ? ' cleared' : '') + '" onclick="window.gpKrStartStage(' + lvl + ',' + s + ')">'
          + '  <div class="kr-stage-top">'
          + '    <span class="kr-stage-badge">' + (isCleared ? '\u2713 CLEARED' : ('MISSION ' + (s + 1))) + '</span>'
          + '    <span style="font-size:11px;color:#a1a1aa;font-weight:800;">' + vocabCount + 'W' + (gramCount ? ' + ' + gramCount + 'G' : '') + '</span>'
          + '  </div>'
          + '  <div style="font-size:14px;font-weight:900;color:#fff;">' + esc(stData.title || ('Stage ' + (s + 1))) + '</div>'
          + '  <div style="font-size:11px;color:#a1a1aa;">Anki Cards &bull; Grammar &bull; Quiz</div>'
          + '</div>';
      } else {
        stagesHtml += ''
          + '<div class="kr-stage-card empty">'
          + '  <div class="kr-stage-top">'
          + '    <span class="kr-stage-badge">STAGE ' + (s + 1) + '</span>'
          + '    <span style="font-size:11px;color:#52525b;font-weight:700;">10 Words</span>'
          + '  </div>'
          + '  <div style="font-size:13px;font-weight:800;color:#71717a;">Awaiting Content</div>'
          + '  <div style="font-size:11px;color:#52525b;">Vocab + Grammar slot ready</div>'
          + '</div>';
      }
    }

    var emptyNote = !hasStages
      ? '<div class="kr-empty-banner">'
        + '  <div style="font-size:15px;font-weight:900;color:#fff;margin-bottom:6px;">Level ' + lvl + ' Interface Ready &mdash; Content Empty</div>'
        + '  <div style="font-size:13px;color:#a1a1aa;line-height:1.6;max-width:560px;margin:0 auto;">'
        + '    এই লেভেলের ভোকাবুলারি আর গ্রামার তুমি যখনই দেবে, তখনই এই ১০টা স্টেজে কাস্টম থিম, Anki ফ্ল্যাশকার্ড, কোরিয়ান অডিও, মিনি-গেম আর সিক্রেট রিওয়ার্ড কার্ড বসে যাবে।'
        + '  </div>'
        + '</div>'
      : '';

    var claimBtn = (hasStages && pct >= 100 && !unlockedCard)
      ? '<div style="text-align:center;"><button class="kr-tab active" style="padding:14px 30px;font-size:15px;" onclick="window.gpKrClaimLevelCard(' + lvl + ')">\u2728 UNLOCK LEVEL ' + lvl + ' MYSTERY CARD!</button></div>'
      : '';
    if (cfg && cfg.reviewSheet && (unlockedCard || pct >= 100)) {
      claimBtn += '<div style="text-align:center;"><button class="kr-tab active" style="padding:12px 26px;font-size:13px;background:linear-gradient(90deg,#0284c7,#2563eb);" onclick="window.gpKrOpenReviewSheet(' + lvl + ', \'level\')">\uD83D\uDCD8 OPEN LEVEL ' + lvl + ' MASTER REVIEW SHEET</button></div>';
    }

    body.innerHTML = ''
      + '<div class="kr-level-page" style="background:' + theme.bg + ';">'
      + '  <div class="kr-ambient-layer">' + particlesHtml + '</div>'
      + '  <div class="kr-level-inner">'
      + '    <div class="kr-hero-card" style="border-color:' + (theme.accent || z.color) + '55;">'
      + '      <div>'
      + '        <span class="kr-zone-chip" style="background:' + (theme.accent || z.color) + ';">' + esc(z.name) + ' &bull; LEVEL ' + lvl + (boss ? ' BOSS' : '') + '</span>'
      + '        <h2 style="font-size:26px;font-weight:900;color:#fff;margin-top:10px;">' + esc((cfg && cfg.title) ? cfg.title : ('Level ' + lvl + ' • Mystery Realm')) + '</h2>'
      + '        <p style="font-size:13px;color:#a1a1aa;margin-top:4px;">' + esc(theme.subtitle || '') + '</p>'
      + '        <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#d4d4d8;margin-top:14px;"><span>Theme Bloom &amp; Stage Progress</span><span style="color:' + (theme.accent || z.color) + ';">' + pct + '% (' + doneList.length + '/10)</span></div>'
      + '        <div class="kr-bloom-track"><div class="kr-bloom-fill" style="width:' + pct + '%;"></div></div>'
      +          relicsHtml
      + '      </div>'
      +        mysteryCardHtml
      + '    </div>'
      +      claimBtn
      +      emptyNote
      + '    <div class="kr-stages-grid">' + stagesHtml + '</div>'
      + '  </div>'
      + '</div>';
  }

  // ===== 6. BUILT-IN STUDY ENGINE (ANKIDROID SRS + GRAMMAR + LISTENING/QUIZ) =====
  window.gpKrStartStage = function (lvl, stageIdx) {
    var cfg = window.GP_KR_LEVELS[lvl];
    if (!cfg || !cfg.stages || !cfg.stages[stageIdx]) return;

    krView = 'study';
    activeLevelNum = lvl;
    activeStageIdx = stageIdx;
    activeStudyMode = 'anki';

    var st = cfg.stages[stageIdx];
    sessionQueue = (st.vocab || []).map(function (v, idx) {
      return Object.assign({ id: 'lv' + lvl + '_s' + stageIdx + '_w' + idx }, v);
    });
    sessionIdx = 0;
    cardFlipped = false;

    renderStudyView();
  };

  window.gpKrSetStudyMode = function (mode) {
    activeStudyMode = mode;
    if (mode === 'quiz' || mode === 'listen') {
      prepareQuiz(mode);
    }
    renderStudyView();
  };

  function renderStudyView() {
    updateTopHUD();
    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (navR) {
      navR.innerHTML = '<button class="kr-back-btn" onclick="window.gpKrClickNode(' + activeLevelNum + ')">&larr; Back to Level ' + activeLevelNum + '</button>';
    }
    if (!body) return;

    var cfg = window.GP_KR_LEVELS[activeLevelNum];
    var st = cfg && cfg.stages ? cfg.stages[activeStageIdx] : null;
    if (!st) return;

    var pills = ''
      + '<div class="kr-mode-pills">'
      + '  <button class="kr-mode-pill' + (activeStudyMode === 'anki' ? ' active' : '') + '" onclick="window.gpKrSetStudyMode(\'anki\')">\uD83C\uDCCF Anki Flashcards</button>'
      + '  <button class="kr-mode-pill' + (activeStudyMode === 'grammar' ? ' active' : '') + '" onclick="window.gpKrSetStudyMode(\'grammar\')">\uD83D\uDCD8 Grammar</button>'
      + '  <button class="kr-mode-pill' + (activeStudyMode === 'quiz' ? ' active' : '') + '" onclick="window.gpKrSetStudyMode(\'quiz\')">\u26A1 Speed Quiz</button>'
      + '  <button class="kr-mode-pill' + (activeStudyMode === 'listen' ? ' active' : '') + '" onclick="window.gpKrSetStudyMode(\'listen\')">\uD83C\uDFA7 Listening</button>'
      + '</div>';

    var contentHtml = '';
    if (activeStudyMode === 'anki') contentHtml = buildAnkiHtml(false);
    else if (activeStudyMode === 'grammar') contentHtml = buildGrammarHtml(st.grammar || []);
    else contentHtml = buildQuizHtml(activeStudyMode === 'listen');

    body.innerHTML = ''
      + '<div class="kr-study-wrap">'
      + '  <div style="text-align:center;">'
      + '    <div style="font-size:11px;font-weight:900;letter-spacing:1.5px;color:#f472b6;text-transform:uppercase;">LEVEL ' + activeLevelNum + ' &bull; MISSION ' + (activeStageIdx + 1) + '</div>'
      + '    <h2 style="font-size:22px;font-weight:900;color:#fff;margin-top:4px;">' + esc(st.title || ('Stage ' + (activeStageIdx + 1))) + '</h2>'
      + '  </div>'
      +    pills
      +    contentHtml
      + '</div>';
  }

  function buildAnkiHtml(isGlobalReview) {
    if (!sessionQueue || sessionQueue.length === 0) {
      return '<div class="kr-empty-banner"><p style="color:#a1a1aa;">No flashcards in this stage yet.</p></div>';
    }
    if (sessionIdx >= sessionQueue.length) {
      if (isGlobalReview) {
        return ''
          + '<div class="kr-empty-banner" style="border-style:solid;border-color:#10b981;">'
          + '  <div style="font-size:36px;margin-bottom:8px;">\uD83C\uDF89</div>'
          + '  <h3 style="font-size:22px;font-weight:900;color:#34d399;">Daily Anki Review Complete!</h3>'
          + '  <p style="font-size:13px;color:#a1a1aa;margin:8px 0 16px;">All due cards reviewed. Come back later for the next spaced repetition wave.</p>'
          + '  <button class="kr-tab active" onclick="window.gpKrSwitchView(\'map\')">Back to Roadmap</button>'
          + '</div>';
      }
      return ''
        + '<div class="kr-empty-banner" style="border-style:solid;border-color:#10b981;">'
        + '  <div style="font-size:36px;margin-bottom:8px;">\u2728</div>'
        + '  <h3 style="font-size:22px;font-weight:900;color:#34d399;">Flashcards Done!</h3>'
        + '  <p style="font-size:13px;color:#a1a1aa;margin:8px 0 18px;">Check the Grammar or pass the Speed Quiz to clear this Mission.</p>'
        + '  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">'
        + '    <button class="kr-tab active" onclick="window.gpKrSetStudyMode(\'quiz\')">Take Speed Quiz &rarr;</button>'
        + '    <button class="kr-back-btn" onclick="window.gpKrMarkStageClear(' + activeLevelNum + ',' + activeStageIdx + ')">Mark Mission Cleared</button>'
        + '  </div>'
        + '</div>';
    }

    var card = sessionQueue[sessionIdx];
    var backHtml = cardFlipped
      ? '<div class="kr-anki-divider"></div>'
        + '<div style="font-size:24px;font-weight:900;color:#f472b6;">' + esc(card.en || card.meaning || '') + '</div>'
        + (card.bn ? '<div style="font-size:18px;font-weight:700;color:#fde047;margin-top:4px;">' + esc(card.bn) + '</div>' : '')
        + (card.rom ? '<div style="font-size:12px;color:#a1a1aa;margin-top:4px;">[' + esc(card.rom) + ']</div>' : '')
        + (card.ex ? '<div style="margin-top:14px;background:#09090b;border:1px solid #27272a;border-radius:12px;padding:10px 14px;width:100%;"><div style="font-size:15px;color:#fff;font-weight:700;">' + esc(card.ex) + '</div><div style="font-size:12px;color:#a1a1aa;margin-top:4px;">' + esc(card.exTrans || '') + '</div></div>' : '')
      : '<div style="margin-top:26px;font-size:12px;color:#71717a;font-weight:700;">Tap card to flip &amp; reveal meaning</div>';

    var ratingRow = cardFlipped
      ? '<div class="kr-anki-btns">'
        + '  <button class="kr-rate-btn kr-rate-again" onclick="window.gpKrRateAnki(0,' + (isGlobalReview ? 'true' : 'false') + ')">Again<small>Repeat now</small></button>'
        + '  <button class="kr-rate-btn kr-rate-hard"  onclick="window.gpKrRateAnki(1,' + (isGlobalReview ? 'true' : 'false') + ')">Hard<small>12 hrs</small></button>'
        + '  <button class="kr-rate-btn kr-rate-good"  onclick="window.gpKrRateAnki(2,' + (isGlobalReview ? 'true' : 'false') + ')">Good<small>2 days</small></button>'
        + '  <button class="kr-rate-btn kr-rate-easy"  onclick="window.gpKrRateAnki(3,' + (isGlobalReview ? 'true' : 'false') + ')">Easy<small>5 days</small></button>'
        + '</div>'
      : '';

    return ''
      + '<div style="display:flex;justify-content:space-between;font-size:12px;color:#a1a1aa;font-weight:700;"><span>Card ' + (sessionIdx + 1) + ' of ' + sessionQueue.length + '</span><span>Anki SRS Mode</span></div>'
      + '<div class="kr-anki-card" onclick="window.gpKrFlipCard(' + (isGlobalReview ? 'true' : 'false') + ', event)">'
      + '  <div class="kr-korean-big">' + esc(card.ko) + '</div>'
      + '  <button class="kr-tts-btn" onclick="window.gpKrSpeak(\'' + esc(card.ko) + '\', event)">\uD83D\uDD0A Listen</button>'
      +    backHtml
      + '</div>'
      + ratingRow;
  }

  window.gpKrFlipCard = function (isGlobalReview, ev) {
    if (ev && ev.target && ev.target.closest && ev.target.closest('button')) return;
    cardFlipped = !cardFlipped;
    if (isGlobalReview) renderAnkiReviewHub(true);
    else renderStudyView();
  };

  window.gpKrRateAnki = function (quality, isGlobalReview) {
    var card = sessionQueue[sessionIdx];
    if (!card) return;

    var prev = progress.srs[card.id] || { intervalDays: 0, reps: 0 };
    var nextDays = 1;
    if (quality === 0) {
      nextDays = 0;
      sessionQueue.push(card); // Again -> show again in this same session
    } else if (quality === 1) {
      nextDays = 0.5;
    } else if (quality === 2) {
      nextDays = prev.intervalDays ? Math.min(30, Math.round(prev.intervalDays * 2)) : 2;
    } else {
      nextDays = prev.intervalDays ? Math.min(45, Math.round(prev.intervalDays * 2.8)) : 5;
    }

    progress.srs[card.id] = {
      ko: card.ko,
      en: card.en || card.meaning || '',
      bn: card.bn || '',
      rom: card.rom || '',
      ex: card.ex || '',
      exTrans: card.exTrans || '',
      intervalDays: nextDays,
      reps: (prev.reps || 0) + 1,
      dueAt: Date.now() + Math.round(nextDays * 86400000)
    };

    touchStreak(quality === 0 ? 1 : 5);
    sessionIdx++;
    cardFlipped = false;

    if (isGlobalReview) renderAnkiReviewHub(true);
    else renderStudyView();
  };

  function buildGrammarHtml(gramList) {
    if (!gramList || gramList.length === 0) {
      return '<div class="kr-empty-banner"><p style="color:#a1a1aa;">No grammar notes in this mission yet.</p></div>';
    }
    return gramList.map(function (g) {
      var exHtml = (g.examples || []).map(function (ex) {
        return '<div style="background:#09090b;border:1px solid #27272a;border-radius:12px;padding:10px 12px;margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:10px;">'
          + '<div><div style="font-size:15px;font-weight:800;color:#fff;">' + esc(ex.ko) + '</div><div style="font-size:12px;color:#a1a1aa;margin-top:2px;">' + esc(ex.trans) + '</div></div>'
          + '<button class="kr-tts-btn" style="margin:0;" onclick="window.gpKrSpeak(\'' + esc(ex.ko) + '\', event)">\uD83D\uDD0A</button>'
          + '</div>';
      }).join('');

      return '<div style="background:#18181b;border:1px solid #27272a;border-radius:18px;padding:18px;">'
        + '  <div style="font-size:20px;font-weight:900;color:#67e8f9;">' + esc(g.pattern) + '</div>'
        + '  <div style="font-size:13px;color:#e4e4e7;margin-top:6px;line-height:1.55;">' + esc(g.explain) + '</div>'
        +    exHtml
        + '</div>';
    }).join('');
  }

  function prepareQuiz(mode) {
    var cfg = window.GP_KR_LEVELS[activeLevelNum];
    var st = cfg && cfg.stages ? cfg.stages[activeStageIdx] : null;
    var vocab = (st && st.vocab) ? st.vocab : [];
    quizPos = 0;
    quizCorrect = 0;
    quizLocked = false;
    quizItems = vocab.slice().sort(function () { return Math.random() - 0.5; }).map(function (item) {
      var distractors = vocab.filter(function (v) { return v.ko !== item.ko; })
        .sort(function () { return Math.random() - 0.5; }).slice(0, 3);
      var opts = [item].concat(distractors).sort(function () { return Math.random() - 0.5; });
      return { target: item, opts: opts, listen: mode === 'listen' };
    });
  }

  function buildQuizHtml(isListen) {
    if (!quizItems || quizItems.length === 0) {
      return '<div class="kr-empty-banner"><p style="color:#a1a1aa;">Need vocabulary in this stage to start quiz.</p></div>';
    }
    if (quizPos >= quizItems.length) {
      var pct = Math.round((quizCorrect / quizItems.length) * 100);
      var passed = pct >= 70;
      return ''
        + '<div class="kr-empty-banner" style="border-style:solid;border-color:' + (passed ? '#10b981' : '#f59e0b') + ';">'
        + '  <div style="font-size:38px;">' + (passed ? '\uD83C\uDFC6' : '\uD83D\uDD25') + '</div>'
        + '  <h3 style="font-size:24px;font-weight:900;color:#fff;margin:6px 0;">Score: ' + quizCorrect + ' / ' + quizItems.length + ' (' + pct + '%)</h3>'
        + '  <p style="font-size:13px;color:#a1a1aa;margin-bottom:18px;">' + (passed ? 'Mission Passed! Lock in your progress.' : 'Score 70%+ to clear this mission. Try once more!') + '</p>'
        + '  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">'
        + (passed ? '<button class="kr-tab active" onclick="window.gpKrMarkStageClear(' + activeLevelNum + ',' + activeStageIdx + ')">Claim Mission Clear &rarr;</button>' : '')
        + '    <button class="kr-back-btn" onclick="window.gpKrSetStudyMode(\'' + (isListen ? 'listen' : 'quiz') + '\')">Retry</button>'
        + '  </div>'
        + '</div>';
    }

    var q = quizItems[quizPos];
    if (isListen) {
      setTimeout(function () { window.gpKrSpeak(q.target.ko); }, 120);
    }

    var optsHtml = q.opts.map(function (o, i) {
      var label = isListen ? (o.ko + ' — ' + (o.en || o.meaning || '')) : ((o.en || o.meaning || '') + (o.bn ? ' (' + o.bn + ')' : ''));
      return '<button id="kr-qopt-' + i + '" class="kr-quiz-opt" onclick="window.gpKrAnswerQuiz(' + i + ')">' + esc(label) + '</button>';
    }).join('');

    return ''
      + '<div style="display:flex;justify-content:space-between;font-size:12px;color:#a1a1aa;font-weight:700;"><span>Question ' + (quizPos + 1) + ' / ' + quizItems.length + '</span><span>Correct: ' + quizCorrect + '</span></div>'
      + '<div class="kr-anki-card" style="min-height:190px;cursor:default;">'
      + (isListen
          ? '<div style="font-size:13px;color:#a1a1aa;margin-bottom:10px;">Listen &amp; pick the matching word</div><button class="kr-tab active" style="padding:14px 26px;font-size:16px;" onclick="window.gpKrSpeak(\'' + esc(q.target.ko) + '\')">\uD83D\uDD0A Play Audio Again</button>'
          : '<div class="kr-korean-big">' + esc(q.target.ko) + '</div><button class="kr-tts-btn" onclick="window.gpKrSpeak(\'' + esc(q.target.ko) + '\')">\uD83D\uDD0A Listen</button>')
      + '</div>'
      + '<div style="display:flex;flex-direction:column;gap:9px;">' + optsHtml + '</div>';
  }

  window.gpKrAnswerQuiz = function (optIdx) {
    if (quizLocked) return;
    quizLocked = true;
    var q = quizItems[quizPos];
    var picked = q.opts[optIdx];
    var isRight = picked && picked.ko === q.target.ko;

    for (var i = 0; i < q.opts.length; i++) {
      var b = document.getElementById('kr-qopt-' + i);
      if (!b) continue;
      if (q.opts[i].ko === q.target.ko) b.classList.add('ok');
      else if (i === optIdx) b.classList.add('bad');
    }
    if (isRight) {
      quizCorrect++;
      touchStreak(10);
    }
    setTimeout(function () {
      quizPos++;
      quizLocked = false;
      renderStudyView();
    }, 850);
  };

  window.gpKrMarkStageClear = function (lvl, stageIdx) {
    var k = String(lvl);
    progress.stages_done[k] = progress.stages_done[k] || [];
    if (progress.stages_done[k].indexOf(stageIdx) === -1) {
      progress.stages_done[k].push(stageIdx);
      touchStreak(40);
    }
    if (progress.stages_done[k].length >= 10 && (!progress.unlocked_cards || !progress.unlocked_cards[k])) {
      window.gpKrClaimLevelCard(lvl);
    } else {
      renderLevelHub(lvl);
    }
  };

  window.gpKrClaimLevelCard = function (lvl) {
    var cfg = window.GP_KR_LEVELS[lvl] || {};
    var reward = cfg.rewardCard || {
      name: 'Level ' + lvl + ' Champion Card',
      image: '',
      rarity: isBossLevel(lvl) ? 'LEGENDARY BOSS' : 'COLLECTIBLE'
    };

    progress.unlocked_cards[String(lvl)] = {
      name: reward.name,
      image: reward.image || '',
      rarity: reward.rarity || (isBossLevel(lvl) ? 'LEGENDARY BOSS' : 'COLLECTIBLE'),
      unlockedAt: new Date().toISOString()
    };
    if ((progress.unlocked_level || 1) <= lvl && lvl < TOTAL_LEVELS) {
      progress.unlocked_level = lvl + 1;
    }
    touchStreak(150);

    openModal(''
      + '<div style="font-size:11px;font-weight:900;letter-spacing:2.5px;color:#fbbf24;text-transform:uppercase;">\u2728 NEW CARD UNLOCKED! \u2728</div>'
      + '<div class="kr-reveal-card">'
      + (reward.image
          ? '<img src="' + esc(reward.image) + '" alt="' + esc(reward.name) + '" />'
          : '<div style="height:100%;display:flex;align-items:center;justify-content:center;font-size:48px;color:#fbbf24;">\u2605</div>')
      + '  <div class="kr-vcard-overlay">'
      + '    <div style="font-size:10px;font-weight:900;color:#fbbf24;">LEVEL ' + lvl + ' &bull; ' + esc(reward.rarity) + '</div>'
      + '    <div style="font-size:18px;font-weight:900;color:#fff;">' + esc(reward.name) + '</div>'
      + '  </div>'
      + '</div>'
      + '<p style="font-size:13px;color:#d4d4d8;margin-bottom:16px;">Added to your Card Vault! Level ' + Math.min(TOTAL_LEVELS, lvl + 1) + ' is now unlocked on the Roadmap.</p>'
      + '<button class="kr-tab active" style="padding:11px 28px;font-size:14px;" onclick="window.gpKrCloseModal(); window.gpKrSwitchView(\'map\');">Continue Journey &rarr;</button>'
    );
  };

  // ===== 7. RENDER: 50-CARD MYSTERY VAULT (ZERO SPOILERS) =====
  function renderCardVault() {
    krView = 'vault';
    updateTopHUD();
    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (navR) navR.innerHTML = '';
    if (!body) return;

    var unlockedCount = countUnlockedCards();
    var cardsHtml = '';
    for (var lvl = 1; lvl <= TOTAL_LEVELS; lvl++) {
      var boss = isBossLevel(lvl);
      var z = getZoneForLevel(lvl);
      var c = progress.unlocked_cards && progress.unlocked_cards[String(lvl)];
      if (c) {
        cardsHtml += ''
          + '<div class="kr-vcard unlocked' + (boss ? ' boss-slot' : '') + '" onclick="window.gpKrInspectCard(' + lvl + ')">'
          + (c.image ? '<img src="' + esc(c.image) + '" alt="' + esc(c.name) + '" />' : '<div style="font-size:36px;color:#fbbf24;">\u2605</div>')
          + '  <div class="kr-vcard-overlay">'
          + '    <div style="font-size:9px;font-weight:900;color:' + z.color + ';">LV ' + lvl + (boss ? ' BOSS' : '') + '</div>'
          + '    <div style="font-size:13px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(c.name) + '</div>'
          + '  </div>'
          + '</div>';
      } else {
        cardsHtml += ''
          + '<div class="kr-vcard' + (boss ? ' boss-slot' : '') + '">'
          + '  <div style="font-size:28px;font-weight:900;color:' + (boss ? '#fbbf24' : '#3f3f46') + ';">' + (boss ? '\uD83D\uDC51' : '?') + '</div>'
          + '  <div style="font-size:11px;font-weight:900;color:' + (boss ? '#fbbf24' : '#71717a') + ';margin-top:8px;">#' + (lvl < 10 ? '0' : '') + lvl + '</div>'
          + '  <div style="font-size:10px;color:#52525b;font-weight:700;margin-top:3px;">' + (boss ? z.bossLabel : 'Locked Mystery') + '</div>'
          + '</div>';
      }
    }

    body.innerHTML = ''
      + '<div class="kr-vault-wrap">'
      + '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px;">'
      + '    <div>'
      + '      <h2 style="font-size:24px;font-weight:900;color:#fff;">Celebrity Card Vault</h2>'
      + '      <p style="font-size:13px;color:#a1a1aa;margin-top:3px;">All 50 cards stay hidden until you conquer each level. Zero spoilers.</p>'
      + '    </div>'
      + '    <div class="kr-pill" style="font-size:13px;padding:7px 14px;">Unlocked: <strong style="color:#f472b6;">' + unlockedCount + ' / 50</strong></div>'
      + '  </div>'
      + '  <div class="kr-vault-grid">' + cardsHtml + '</div>'
      + '</div>';
  }

  window.gpKrInspectCard = function (lvl) {
    var c = progress.unlocked_cards && progress.unlocked_cards[String(lvl)];
    if (!c) return;
    openModal(''
      + '<div style="font-size:11px;font-weight:900;letter-spacing:2px;color:#f472b6;text-transform:uppercase;">LEVEL ' + lvl + ' &bull; ' + esc(c.rarity || 'COLLECTIBLE') + '</div>'
      + '<div class="kr-reveal-card">'
      + (c.image ? '<img src="' + esc(c.image) + '" alt="' + esc(c.name) + '" />' : '<div style="height:100%;display:flex;align-items:center;justify-content:center;font-size:48px;color:#fbbf24;">\u2605</div>')
      + '  <div class="kr-vcard-overlay"><div style="font-size:18px;font-weight:900;color:#fff;">' + esc(c.name) + '</div></div>'
      + '</div>'
      + '<button class="kr-back-btn" onclick="window.gpKrCloseModal()">Close</button>'
    );
  };

  // ===== 8. RENDER: DAILY ANKI REVIEW HUB =====
  function renderAnkiReviewHub(keepQueue) {
    krView = 'review';
    updateTopHUD();
    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (navR) navR.innerHTML = '';
    if (!body) return;

    if (!keepQueue) {
      sessionQueue = getDueSrsCards();
      sessionIdx = 0;
      cardFlipped = false;
    }

    if (sessionQueue.length === 0) {
      body.innerHTML = ''
        + '<div class="kr-study-wrap">'
        + '  <div class="kr-empty-banner">'
        + '    <div style="font-size:38px;margin-bottom:8px;">\uD83E\uDDE0</div>'
        + '    <h3 style="font-size:20px;font-weight:900;color:#fff;">Anki Review Queue Empty</h3>'
        + '    <p style="font-size:13px;color:#a1a1aa;margin:8px 0 18px;line-height:1.6;">'
        + '      যে শব্দগুলো তুমি লেভেলের ভেতরে পড়বে, সেগুলো এখানে অটোমেটিক Spaced Repetition রিভিউয়ের জন্য জমা হবে যাতে কখনো ভুলে না যাও।'
        + '    </p>'
        + '    <button class="kr-tab active" onclick="window.gpKrSwitchView(\'map\')">Go to Roadmap</button>'
        + '  </div>'
        + '</div>';
      return;
    }

    body.innerHTML = '<div class="kr-study-wrap">' + buildAnkiHtml(true) + '</div>';
  }

  // ===== 8B. UNIVERSAL INTERACTIVE MASTER REVIEW SHEET VIEWER (ALL 50 LEVELS) =====
  function stopReviewCanvas() {
    if (rsCanvasAnimId) {
      cancelAnimationFrame(rsCanvasAnimId);
      rsCanvasAnimId = null;
    }
    window.removeEventListener('mousemove', onRsPointerMove);
    window.removeEventListener('touchstart', onRsTouchRipple);
    window.removeEventListener('touchmove', onRsTouchRipple);
  }

  var rsPointer = { x: -9999, y: -9999 };
  var rsRipples = [];
  var rsLastRippleTs = 0;

  function spawnRsRipple(x, y, maxR) {
    var now = Date.now();
    if (now - rsLastRippleTs < 90) return;
    rsLastRippleTs = now;
    rsRipples.push({ x: x, y: y, r: 8, max: maxR || 150, a: 0.55 });
    if (rsRipples.length > 10) rsRipples.shift();
  }

  function onRsPointerMove(e) {
    rsPointer.x = e.clientX;
    rsPointer.y = e.clientY;
    if (Math.random() < 0.08) spawnRsRipple(e.clientX, e.clientY, 130);
  }

  function onRsTouchRipple(e) {
    if (e.touches && e.touches[0]) {
      var t = e.touches[0];
      rsPointer.x = t.clientX;
      rsPointer.y = t.clientY;
      spawnRsRipple(t.clientX, t.clientY, 165);
    }
  }

  function startReviewCanvas(palette) {
    stopReviewCanvas();
    var canvas = document.getElementById('kr-rs-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var pRgb = (palette && palette.primary) ? palette.primary : '56, 189, 248';
    var sRgb = (palette && palette.secondary) ? palette.secondary : '251, 191, 36';

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();

    rsRipples = [
      { x: canvas.width * 0.82, y: canvas.height * 0.25, r: 24, max: 300, a: 0.32, ambient: true },
      { x: canvas.width * 0.16, y: canvas.height * 0.72, r: 80, max: 260, a: 0.24, ambient: true }
    ];

    var dots = [];
    var count = window.innerWidth < 720 ? 34 : 58;
    for (var i = 0; i < count; i++) {
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1.1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.42,
        vy: -0.18 - Math.random() * 0.42,
        alt: i % 4 === 0,
        a: 0.28 + Math.random() * 0.55
      });
    }

    window.addEventListener('mousemove', onRsPointerMove, { passive: true });
    window.addEventListener('touchstart', onRsTouchRipple, { passive: true });
    window.addEventListener('touchmove', onRsTouchRipple, { passive: true });

    function tick() {
      if (!document.getElementById('kr-rs-canvas')) { stopReviewCanvas(); return; }
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) resize();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Interactive & ambient Force-Field rings
      for (var ri = rsRipples.length - 1; ri >= 0; ri--) {
        var rp = rsRipples[ri];
        rp.r += rp.ambient ? 0.55 : 2.1;
        if (rp.r > rp.max) {
          if (rp.ambient) rp.r = 16;
          else { rsRipples.splice(ri, 1); continue; }
        }
        var alpha = Math.max(0, (1 - rp.r / rp.max) * rp.a);
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + pRgb + ', ' + alpha.toFixed(3) + ')';
        ctx.lineWidth = rp.ambient ? 1.4 : 1.9;
        ctx.stroke();
      }

      // Drifting cosmic particles + interactive constellation links
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        // Subtle force-field deflection around pointer/finger
        var dxp = d.x - rsPointer.x;
        var dyp = d.y - rsPointer.y;
        var distP = Math.sqrt(dxp * dxp + dyp * dyp);
        if (distP > 1 && distP < 120) {
          var push = (1 - distP / 120) * 0.9;
          d.x += (dxp / distP) * push;
          d.y += (dyp / distP) * push;
        }

        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -10) { d.y = canvas.height + 10; d.x = Math.random() * canvas.width; }
        if (d.x < -10) d.x = canvas.width + 10;
        if (d.x > canvas.width + 10) d.x = -10;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + (d.alt ? sRgb : pRgb) + ', ' + d.a + ')';
        ctx.fill();

        for (var j = i + 1; j < dots.length; j++) {
          var d2 = dots[j];
          var dx = d.x - d2.x;
          var dy = d.y - d2.y;
          var dSq = dx * dx + dy * dy;
          if (dSq < 12500) {
            var lineA = (1 - dSq / 12500) * 0.16;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d2.x, d2.y);
            ctx.strokeStyle = 'rgba(' + pRgb + ', ' + lineA.toFixed(3) + ')';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rsCanvasAnimId = requestAnimationFrame(tick);
    }
    tick();
  }

  // Format inline tokens: [[Korean|speakText]] -> clickable TTS chip, {{highlight}} -> gold pill, **bold** -> strong
  function formatRsRich(str) {
    var s = esc(str || '');
    // [[display|speak]] or [[Korean]]
    s = s.replace(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g, function (_, disp, spk) {
      var toSpeak = spk || disp;
      var safeSpk = toSpeak.replace(/&#39;/g, '').replace(/&quot;/g, '');
      return '<button type="button" class="kr-ko-chip" title="Tap to listen" onclick="window.gpKrSpeak(\'' + safeSpk + '\', event)">'
        + disp + '<span class="kr-ko-spk">\uD83D\uDD0A</span></button>';
    });
    // {{highlight}}
    s = s.replace(/\{\{([^}]+)\}\}/g, '<span class="kr-ko-hl">$1</span>');
    // **bold**
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong style="color:#fff;">$1</strong>');
    return s;
  }

  function renderRsBlock(b, bIdx) {
    if (!b) return '';
    if (b.type === 'callout') {
      return '<div class="kr-rs-callout' + (b.tone ? (' ' + esc(b.tone)) : '') + '">' + formatRsRich(b.text) + '</div>';
    }
    if (b.type === 'families') {
      return '<div class="kr-rs-fam-grid">'
        + (b.items || []).map(function (fam) {
            var bulletsHtml = (fam.bullets || []).map(function (item) {
              if (typeof item === 'string') return '<li>' + formatRsRich(item) + '</li>';
              var sub = (item.sub || []).map(function (si) { return '<li>' + formatRsRich(si) + '</li>'; }).join('');
              return '<li>' + formatRsRich(item.text) + (sub ? '<ul class="kr-rs-sub-ul">' + sub + '</ul>' : '') + '</li>';
            }).join('');
            return ''
              + '<div class="kr-rs-fam">'
              + '  <div class="kr-rs-fam-head">'
              + '    <span class="kr-rs-fam-tag">' + esc(fam.tag) + '</span>'
              + '    <div class="kr-rs-fam-title">' + formatRsRich(fam.title) + '</div>'
              + '  </div>'
              + '  <ul class="kr-rs-ul">' + bulletsHtml + '</ul>'
              + (fam.note ? ('<div class="kr-rs-callout ' + esc(fam.noteTone || 'tip') + '" style="margin:10px 0 0;">' + formatRsRich(fam.note) + '</div>') : '')
              + '</div>';
          }).join('')
        + '</div>';
    }
    if (b.type === 'bullets') {
      var listHtml = (b.items || []).map(function (item) {
        if (typeof item === 'string') return '<li>' + formatRsRich(item) + '</li>';
        var sub = (item.sub || []).map(function (si) { return '<li>' + formatRsRich(si) + '</li>'; }).join('');
        return '<li>' + formatRsRich(item.text) + (sub ? '<ul class="kr-rs-sub-ul">' + sub + '</ul>' : '') + '</li>';
      }).join('');
      return (b.heading ? '<div style="font-weight:900;color:#fff;margin:12px 0 8px;font-size:1.04em;">' + formatRsRich(b.heading) + '</div>' : '')
        + '<ul class="kr-rs-ul" style="margin-bottom:10px;">' + listHtml + '</ul>';
    }
    if (b.type === 'table') {
      var headers = (b.headers || []).map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('');
      var rows = (b.rows || []).map(function (row) {
        return '<tr>'
          + '<td class="c-type">' + formatRsRich(row[0]) + '</td>'
          + '<td class="c-fixed">' + formatRsRich(row[1]) + '</td>'
          + '<td class="c-polite">' + formatRsRich(row[2]) + '</td>'
          + '<td class="c-formal c-mask" onclick="this.classList.toggle(\'peek\')">' + formatRsRich(row[3]) + '</td>'
          + '<td class="c-mask" onclick="this.classList.toggle(\'peek\')">' + formatRsRich(row[4]) + '</td>'
          + '</tr>';
      }).join('');
      return ''
        + '<div class="kr-rs-tbl-head">'
        + '  <div>'
        + (b.heading ? '<div style="font-weight:900;color:#fff;font-size:1.05em;">' + formatRsRich(b.heading) + '</div>' : '')
        + (b.desc ? '<div style="font-size:0.88em;color:#94a3b8;margin-top:2px;">' + formatRsRich(b.desc) + '</div>' : '')
        + '  </div>'
        + '  <button type="button" id="kr-rs-selftest-btn" class="kr-rs-tbtn' + (rsSelfTest ? ' active' : '') + '" onclick="window.gpKrRsToggleSelfTest()">'
        + (rsSelfTest ? '\uD83D\uDC41\uFE0F Self-Test: ON (Tap blurred cell)' : '\uD83D\uDC41\uFE0F Self-Test Mask')
        + '  </button>'
        + '</div>'
        + '<div class="kr-rs-tbl-wrap">'
        + '  <table id="kr-rs-conv-tbl" class="kr-rs-tbl' + (rsSelfTest ? ' self-test' : '') + '">'
        + '    <thead><tr>' + headers + '</tr></thead>'
        + '    <tbody>' + rows + '</tbody>'
        + '  </table>'
        + '</div>';
    }
    if (b.type === 'numberedCards') {
      return (b.heading ? '<div style="font-weight:900;color:#fff;margin:14px 0 8px;font-size:1.04em;">' + formatRsRich(b.heading) + '</div>' : '')
        + '<div class="kr-rs-num-grid">'
        + (b.items || []).map(function (it, idx) {
            return '<div class="kr-rs-num-card">'
              + '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">'
              + '  <span style="width:24px;height:24px;border-radius:50%;background:var(--rs-accent);color:#020617;font-weight:900;font-size:12px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">' + (idx + 1) + '</span>'
              + '  <strong style="color:#fff;font-size:0.96em;">' + formatRsRich(it.title) + '</strong>'
              + '</div>'
              + '<div style="font-size:0.91em;color:#cbd5e1;line-height:1.62;">' + formatRsRich(it.body) + '</div>'
              + '</div>';
          }).join('')
        + '</div>';
    }
    if (b.type === 'twins') {
      return (b.heading ? '<div style="font-weight:900;color:#fff;margin:4px 0 10px;font-size:1.04em;">' + formatRsRich(b.heading) + '</div>' : '')
        + '<div class="kr-rs-twin-grid">'
        + (b.pairs || []).map(function (p) {
            return '<div class="kr-rs-twin-card">'
              + '<div style="flex:1;text-align:center;">'
              + '  <div>' + formatRsRich('[[' + p.aWord + ']]') + ' <span class="kr-ko-hl">' + esc(p.aKey) + '</span></div>'
              + '  <div style="font-size:0.86em;color:#cbd5e1;margin-top:4px;">' + esc(p.aMean) + '</div>'
              + '</div>'
              + '<div class="kr-rs-twin-vs">VS</div>'
              + '<div style="flex:1;text-align:center;">'
              + '  <div>' + formatRsRich('[[' + p.bWord + ']]') + ' <span class="kr-ko-hl">' + esc(p.bKey) + '</span></div>'
              + '  <div style="font-size:0.86em;color:#cbd5e1;margin-top:4px;">' + esc(p.bMean) + '</div>'
              + '</div>'
              + '</div>';
          }).join('')
        + '</div>';
    }
    if (b.type === 'pronunciation') {
      return (b.heading ? '<div style="font-weight:900;color:#fde047;margin:14px 0 6px;font-size:1.04em;">' + formatRsRich(b.heading) + '</div>' : '')
        + (b.rules || []).map(function (r, idx) {
            var exHtml = (r.examples || []).map(function (ex) {
              return '<span style="display:inline-flex;align-items:center;gap:5px;margin:4px 8px 0 0;">'
                + formatRsRich('[[' + ex.ko + ']]')
                + ' <span style="color:#94a3b8;font-size:0.88em;">শোনায়</span> '
                + '<span class="kr-rs-phonetic">' + esc(ex.sound) + '</span>'
                + '</span>';
            }).join('');
            return '<div class="kr-rs-pron-card">'
              + '<div style="font-weight:900;color:#fff;margin-bottom:6px;">' + (idx + 1) + '. ' + formatRsRich(r.rule) + '</div>'
              + '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px;">' + exHtml + '</div>'
              + '</div>';
          }).join('');
    }
    if (b.type === 'html') return b.html || '';
    return '';
  }

  window.gpKrOpenReviewSheet = function (lvl, returnTo) {
    var cfg = window.GP_KR_LEVELS[lvl] || null;
    if (!cfg || !cfg.reviewSheet) {
      openModal(''
        + '<div style="font-size:44px;margin-bottom:8px;">\uD83D\uDCD8</div>'
        + '<div style="font-size:11px;font-weight:900;letter-spacing:2px;color:#38bdf8;text-transform:uppercase;">LEVEL ' + lvl + ' REVIEW SHEET</div>'
        + '<h3 style="font-size:21px;font-weight:900;color:#fff;margin:8px 0;">Review Sheet Slot Ready</h3>'
        + '<p style="font-size:13px;color:#a1a1aa;line-height:1.6;margin-bottom:18px;">এই লেভেলের মাস্টার রিভিউ শিট এখনো যোগ করা হয়নি। তুমি যখনই লেভেল ' + lvl + '-এর রিভিউ পিডিএফ দেবে, এখানে ক্লিক করলেই সেটা ওপেন হবে!</p>'
        + '<button class="kr-tab active" style="padding:10px 24px;" onclick="window.gpKrCloseModal()">ঠিক আছে</button>'
      );
      return;
    }

    rsActiveLevel = lvl;
    rsReturnTo = returnTo || 'map';
    rsSelfTest = false;
    try {
      if (window.history && window.history.pushState) {
        window.history.pushState({ gpApp: true, view: 'kr-review-sheet', ts: Date.now() }, '');
      }
    } catch (e) {}
    renderReviewSheet();
  };

  window.gpKrRsSetMood = function (idx) {
    rsMoodIdx = idx;
    renderReviewSheet();
  };

  window.gpKrRsFont = function (delta) {
    rsFontScale = Math.max(0.85, Math.min(1.3, +(rsFontScale + delta).toFixed(2)));
    try { window.localStorage.setItem('gp_kr_rs_font', String(rsFontScale)); } catch (e) {}
    var doc = document.getElementById('kr-rs-doc');
    if (doc) doc.style.setProperty('--rs-font', String(rsFontScale));
  };

  window.gpKrRsToggleSelfTest = function () {
    rsSelfTest = !rsSelfTest;
    var tbl = document.getElementById('kr-rs-conv-tbl');
    var btn = document.getElementById('kr-rs-selftest-btn');
    if (tbl) {
      tbl.classList.toggle('self-test', rsSelfTest);
      if (!rsSelfTest) {
        var peeks = tbl.querySelectorAll('.peek');
        for (var i = 0; i < peeks.length; i++) peeks[i].classList.remove('peek');
      }
    }
    if (btn) {
      btn.classList.toggle('active', rsSelfTest);
      btn.textContent = rsSelfTest ? '\uD83D\uDC41\uFE0F Self-Test: ON (Tap blurred cell)' : '\uD83D\uDC41\uFE0F Self-Test Mask';
    }
  };

  window.gpKrRsJump = function (secId, btnEl) {
    var el = document.getElementById(secId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (btnEl) {
      var all = document.querySelectorAll('.kr-rs-jbtn');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
      btnEl.classList.add('active');
    }
  };

  window.gpKrRsBack = function () {
    stopReviewCanvas();
    if (rsReturnTo === 'level') {
      window.gpKrClickNode(rsActiveLevel);
    } else {
      window.gpKrSwitchView('map');
    }
  };

  function renderReviewSheet() {
    krView = 'level';
    updateTopHUD();

    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (!body) return;

    var cfg = window.GP_KR_LEVELS[rsActiveLevel] || {};
    var rs = cfg.reviewSheet;
    if (!rs) return;
    var z = getZoneForLevel(rsActiveLevel);

    var moods = (rs.moods && rs.moods.length > 0) ? rs.moods : [
      {
        label: z.name,
        accent: z.color,
        accent2: '#f8fafc',
        glow: z.color + '77',
        bg: 'radial-gradient(circle at 75% 15%, ' + z.color + '33, transparent 55%), linear-gradient(165deg, #060914 0%, #0b1122 50%, #03050a 100%)',
        primary: '56, 189, 248',
        secondary: '251, 191, 36'
      }
    ];
    if (rsMoodIdx >= moods.length) rsMoodIdx = 0;
    var activeMood = moods[rsMoodIdx];

    if (navR) {
      navR.innerHTML = '<button class="kr-back-btn" onclick="window.gpKrRsBack()">&larr; ' + (rsReturnTo === 'level' ? ('Back to Level ' + rsActiveLevel) : 'Back to Roadmap') + '</button>';
    }

    var jumpBtnsHtml = (rs.sections || []).map(function (sec, idx) {
      var sid = 'kr-rs-sec-' + idx;
      return '<button type="button" class="kr-rs-jbtn' + (idx === 0 ? ' active' : '') + '" onclick="window.gpKrRsJump(\'' + sid + '\', this)">' + esc(sec.tabLabel || sec.title) + '</button>';
    }).join('');

    var moodBarHtml = (moods.length > 1)
      ? '<div class="kr-rs-mood-bar">'
        + '<span style="font-size:10px;font-weight:900;letter-spacing:1.2px;color:#94a3b8;text-transform:uppercase;margin-right:4px;">THEME:</span>'
        + moods.map(function (m, mi) {
            return '<button type="button" class="kr-rs-tbtn' + (mi === rsMoodIdx ? ' active' : '') + '" onclick="window.gpKrRsSetMood(' + mi + ')">' + esc(m.label) + '</button>';
          }).join('')
        + '<span style="margin-left:auto;font-size:11px;color:#7dd3fc;">\uD83D\uDD0A যেকোনো কোরিয়ান শব্দে ট্যাপ করলে উচ্চারণ শোনাবে</span>'
        + '</div>'
      : '<div style="margin-top:10px;font-size:11px;color:#7dd3fc;">\uD83D\uDD0A যেকোনো কোরিয়ান শব্দে ট্যাপ করলে উচ্চারণ শোনাবে</div>';

    var thumbImg = (rs.coverImage) || (cfg.rewardCard && cfg.rewardCard.image) || '';
    var thumbHtml = thumbImg
      ? '<div class="kr-rs-cover-thumb" title="Inspect Level ' + rsActiveLevel + ' Card" onclick="window.gpKrInspectCard(' + rsActiveLevel + ')"><img src="' + esc(thumbImg) + '" alt="Level ' + rsActiveLevel + '" onerror="this.parentNode.style.display=\'none\';" /></div>'
      : '';

    var statsHtml = (rs.stats || []).map(function (st) {
      return '<span class="kr-rs-stat-chip">' + esc(st) + '</span>';
    }).join('');

    var sectionsHtml = (rs.sections || []).map(function (sec, idx) {
      var sid = 'kr-rs-sec-' + idx;
      var blocksHtml = (sec.blocks || []).map(function (bl, bi) { return renderRsBlock(bl, bi); }).join('');
      return ''
        + '<section id="' + sid + '" class="kr-rs-sec">'
        + '  <div class="kr-rs-sec-head">'
        + '    <div class="kr-rs-sec-num">' + esc(sec.num || String(idx + 1)) + '</div>'
        + '    <div>'
        + '      <h2 class="kr-rs-sec-title">' + esc(sec.title) + '</h2>'
        + (sec.subtitle ? '<div class="kr-rs-sec-sub">' + esc(sec.subtitle) + '</div>' : '')
        + '    </div>'
        + '  </div>'
        +    blocksHtml
        + '</section>';
    }).join('');

    var rootStyle = '--rs-accent:' + activeMood.accent
      + ';--rs-accent2:' + (activeMood.accent2 || '#f5efe6')
      + ';--rs-glow:' + (activeMood.glow || 'rgba(56,189,248,0.45)')
      + ';--rs-bg:' + activeMood.bg + ';';

    body.innerHTML = ''
      + '<div class="kr-level-page kr-rs-root" style="' + rootStyle + '">'
      + '  <canvas id="kr-rs-canvas"></canvas>'
      + '  <div class="kr-rs-scanlines"></div>'
      + '  <div class="kr-rs-sticky">'
      + '    <div class="kr-rs-prog-track"><div id="kr-rs-prog-fill" class="kr-rs-prog-fill"></div></div>'
      + '    <div class="kr-rs-toolbar">'
      + '      <div class="kr-rs-jumps">' + jumpBtnsHtml + '</div>'
      + '      <div class="kr-rs-tools">'
      + '        <button type="button" class="kr-rs-tbtn" title="Smaller Text" onclick="window.gpKrRsFont(-0.08)">A-</button>'
      + '        <button type="button" class="kr-rs-tbtn" title="Larger Text" onclick="window.gpKrRsFont(0.08)">A+</button>'
      + '        <button type="button" class="kr-rs-tbtn" title="Print or Save as PDF" onclick="window.print()">\uD83D\uDDA8\uFE0F PDF</button>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '  <article id="kr-rs-doc" class="kr-rs-doc" style="--rs-font:' + rsFontScale + ';">'
      + '    <header class="kr-rs-cover">'
      + '      <div class="kr-rs-cover-grid">'
      + '        <div>'
      + '          <div class="kr-rs-badge">\uD83D\uDCD8 ' + esc(rs.badge || ('LEVEL ' + rsActiveLevel + ' MASTER REVIEW SHEET')) + '</div>'
      + '          <h1 class="kr-rs-h1">' + esc(rs.title) + '</h1>'
      + '          <p class="kr-rs-intro">' + formatRsRich(rs.intro || '') + '</p>'
      + (statsHtml ? '<div class="kr-rs-stat-chips">' + statsHtml + '</div>' : '')
      + '        </div>'
      +          thumbHtml
      + '      </div>'
      +        moodBarHtml
      + '    </header>'
      +      sectionsHtml
      + '    <div style="text-align:center;padding:12px 0 8px;">'
      + '      <button type="button" class="kr-tab active" style="padding:11px 26px;" onclick="window.gpKrRsBack()">&larr; রিভিশন শেষ &bull; ফিরে যাও</button>'
      + '    </div>'
      + '  </article>'
      + '</div>';

    body.scrollTop = 0;
    body.onscroll = function () {
      var fill = document.getElementById('kr-rs-prog-fill');
      if (!fill) return;
      var maxScroll = body.scrollHeight - body.clientHeight;
      var p = maxScroll > 0 ? Math.min(100, Math.round((body.scrollTop / maxScroll) * 100)) : 100;
      fill.style.width = p + '%';
    };

    startReviewCanvas(activeMood);
  }

  // ===== 9. MODAL & OPEN/CLOSE CONTROLS =====
  function openModal(html) {
    var m = document.getElementById('kr-modal');
    var b = document.getElementById('kr-modal-box');
    if (b) b.innerHTML = html;
    if (m) m.classList.add('open');
  }

  window.gpKrCloseModal = function () {
    var m = document.getElementById('kr-modal');
    if (m) m.classList.remove('open');
  };

  window.gpKrSwitchView = function (view) {
    stopReviewCanvas();
    var body = document.getElementById('kr-body');
    if (body) body.onscroll = null;
    if (view === 'map') renderRoadmap();
    else if (view === 'vault') renderCardVault();
    else if (view === 'review') renderAnkiReviewHub(false);
  };

  window.gpOpenKorean = function () {
    krActive = true;
    progress = loadLocalProgress();
    var shell = document.getElementById('kr-shell');
    if (shell) shell.classList.add('active');
    renderRoadmap();

    if (!cloudLoaded) {
      loadCloudProgress().then(function () {
        if (krActive && krView === 'map') renderRoadmap();
        updateTopHUD();
      });
    }
  };

  window.gpCloseKorean = function () {
    stopReviewCanvas();
    krActive = false;
    window.gpKrCloseModal();
    var shell = document.getElementById('kr-shell');
    if (shell) shell.classList.remove('active');
  };

  // Close Korean Quest cleanly on logout
  var prevLogout = window.gpLogout;
  window.gpLogout = function () {
    window.gpCloseKorean();
    cloudLoaded = false;
    if (typeof prevLogout === 'function') prevLogout();
  };

  mountKoreanUI();
})();
