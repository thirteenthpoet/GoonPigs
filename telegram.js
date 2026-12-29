// ============================================================================
//  GOONPIGS HOME HUB, TELEGRAM DM, NOTIFICATIONS & LINK EMBEDS (telegram.js v3.1)
//  - 1-on-1 Telegram Private DMs by @username (text, photos, videos)
//  - Full 120-Emoji Reaction Picker + Specific Message Reply & Highlight
//  - Fixed Sticky Partner Profile Header (clickable -> full Banner Profile)
//  - "I Cummed" (+10 Diamonds) Button in Chat + Live Diamond Economy
//  - Discord-style Nameplates & Profile Banners ("Israel Event" 5 Exclusive Banners)
//  - Native Phone & Browser Back Button Support (SPA History API)
// ============================================================================
(function () {
  var USERNAME_KEY = 'gp_username';
  var MOBILE_BG  = './6167801065919681859.jpg';
  var DESKTOP_BG = './6167801065919681862.jpg';

  var ALL_EMOJIS = ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "🥲", "🥹", "☺️", "😊", "😇", "🙂", "🙃", "🙄", "😏", "😌", "😍", "🥰", "😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐", "🤓", "😎", "🥸", "🤩", "🥳", "😒", "😞", "😔", "😟", "😕", "🙁", "☹️", "😣", "😖", "😫", "😩", "🥺", "😢", "😭", "😤", "😠", "😡", "🤬", "🤯", "😳", "🥵", "🥶", "😶‍🌫️", "😨", "😰", "😥", "😓", "🤗", "🤔", "🫣", "🤭", "🫢", "🫡", "🤫", "🤥", "😶", "😐", "😑", "😬", "🫨", "🫠", "😮", "😯", "😲", "🥱", "😴", "🤤", "😪", "😵", "😵‍💫", "🫥", "🤐", "🥴", "🤢", "🤮", "🤧", "😷", "🤒", "🤕", "🤑", "🤠", "😈", "👿", "👹", "👺", "💀", "☠️", "💩", "🤡", "👻", "👽", "👾", "🤖", "🎃", "🫤", "🫩", "🫶", "❤️‍🔥", "❤️‍🩹", "❤️", "🔥", "👍", "💦", "💎"];
  var EVENT_BANNERS = [
  {
    "id": "israel_olivia",
    "name": "Olivia Rodrigo",
    "subtitle": "Strength, Passion & Glamour",
    "price": 50,
    "tier": "EXCLUSIVE",
    "file": "./6167801065919681901.jpg",
    "npPos": "50% 18%",
    "profPos": "50% 20%",
    "c1": "#0b1a36",
    "c2": "#1d4ed8",
    "accent": "#93c5fd",
    "nameGrad": "linear-gradient(90deg, #ffffff, #bfdbfe, #e2e8f0)"
  },
  {
    "id": "israel_mckenna",
    "name": "McKenna Grace",
    "subtitle": "New Era of Israeli Fashion",
    "price": 60,
    "tier": "RARE",
    "file": "./6167801065919681903.jpg",
    "npPos": "50% 12%",
    "profPos": "50% 15%",
    "c1": "#0c1e3d",
    "c2": "#2563eb",
    "accent": "#e0f2fe",
    "nameGrad": "linear-gradient(90deg, #ffffff, #93c5fd, #ffffff)"
  },
  {
    "id": "israel_indila",
    "name": "Indila",
    "subtitle": "Silver Star Noir",
    "price": 70,
    "tier": "EPIC",
    "file": "./6167801065919681902.jpg",
    "npPos": "50% 24%",
    "profPos": "50% 24%",
    "c1": "#0f172a",
    "c2": "#334155",
    "accent": "#cbd5e1",
    "nameGrad": "linear-gradient(90deg, #ffffff, #cbd5e1, #93c5fd)"
  },
  {
    "id": "israel_sabrina",
    "name": "Sabrina Carpenter",
    "subtitle": "Born to Dominate",
    "price": 80,
    "tier": "ULTRA",
    "file": "./6167801065919681900.jpg",
    "npPos": "44% 18%",
    "profPos": "45% 18%",
    "c1": "#0d1633",
    "c2": "#312e81",
    "accent": "#a5b4fc",
    "nameGrad": "linear-gradient(90deg, #ffffff, #c7d2fe, #fde68a)"
  },
  {
    "id": "israel_dua",
    "name": "Dua Lipa",
    "subtitle": "The Art of Israeli Style",
    "price": 100,
    "tier": "MYTHIC",
    "file": "./6167801065919681899.jpg",
    "npPos": "50% 22%",
    "profPos": "50% 22%",
    "c1": "#0a1733",
    "c2": "#1e3a8a",
    "accent": "#fbbf24",
    "nameGrad": "linear-gradient(90deg, #fde68a, #ffffff, #fbbf24)"
  }
];

  var homeActive = false;
  var tgActive = false;
  var battleModeActive = false;
  var cleanWallpaperMode = false;

  var allUsers = [];
  var usersByEmail = {};
  var myUserRecord = null;
  var pendingSetupUsername = '';

  var allDMs = [];
  var activePartnerEmail = '';
  var renderedMsgSig = '';
  var lastDmPollTimer = null;
  var clockTimer = null;

  var pendingFile = null;
  var pendingPreviewUrl = '';
  var isSendingDm = false;
  var searchQuery = '';

  // Reply & Reaction state
  var replyTarget = null;
  var openReactPickerId = null;

  // Profile & Shop modal state
  var viewingProfileEmail = '';
  var handlingPopState = false;

  // Notification & Service Worker state
  var swRegistration = null;
  var dmBootstrapped = false;
  var knownDmIds = {};
  var toastTimer = null;
  var notifAudioCtx = null;

  // Link Preview & FxTwitter Embed cache
  var linkPreviewCache = {}; // url -> { status: 'loading'|'done'|'none', html: '' }

  function getBannerById(id) {
    if (!id) return null;
    for (var i = 0; i < EVENT_BANNERS.length; i++) {
      if (EVENT_BANNERS[i].id === id) return EVENT_BANNERS[i];
    }
    return null;
  }

  // ===== SPA BROWSER & PHONE BACK BUTTON SUPPORT =====
  function pushNavState(viewName) {
    if (handlingPopState) return;
    try {
      window.history.pushState({ gpApp: true, view: viewName, ts: Date.now() }, '');
    } catch (e) {}
  }

  function hasAnyOpenOverlay() {
    if (openReactPickerId !== null) return true;
    var ids = ['tg-lightbox', 'tg-uname-modal', 'tg-shop-modal', 'tg-user-profile-modal', 'gp-profile-modal', 's4-card-modal', 'kr-modal'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.classList.contains('open')) return true;
    }
    var kr = document.getElementById('kr-shell');
    if (kr && kr.classList.contains('active')) return true;
    var ffa = document.getElementById('ffa-shell');
    if (ffa && ffa.classList.contains('active')) return true;
    if (battleModeActive) return true;
    var tg = document.getElementById('tg-shell');
    if (tg && tg.classList.contains('active')) return true;
    return false;
  }

  function closeTopmostOverlay() {
    if (openReactPickerId !== null) {
      closeReactionPicker();
      return true;
    }
    var lb = document.getElementById('tg-lightbox');
    if (lb && lb.classList.contains('open')) {
      window.gpTgCloseLightbox();
      return true;
    }
    var um = document.getElementById('tg-uname-modal');
    if (um && um.classList.contains('open')) {
      window.gpCloseUsernameModal();
      return true;
    }
    var sh = document.getElementById('tg-shop-modal');
    if (sh && sh.classList.contains('open')) {
      window.gpCloseBannerShop();
      return true;
    }
    var up = document.getElementById('tg-user-profile-modal');
    if (up && up.classList.contains('open')) {
      window.gpCloseUserProfile();
      return true;
    }
    var pm = document.getElementById('gp-profile-modal');
    if (pm && pm.classList.contains('open')) {
      if (typeof window.gpCloseProfile === 'function') window.gpCloseProfile();
      else pm.classList.remove('open');
      return true;
    }
    var s4 = document.getElementById('s4-card-modal');
    if (s4 && s4.classList.contains('open')) {
      if (typeof window.gpLv1CloseCardSlab === 'function') window.gpLv1CloseCardSlab();
      else s4.classList.remove('open');
      return true;
    }
    var km = document.getElementById('kr-modal');
    if (km && km.classList.contains('open')) {
      if (typeof window.gpKrCloseModal === 'function') window.gpKrCloseModal();
      else km.classList.remove('open');
      return true;
    }
    var kr = document.getElementById('kr-shell');
    if (kr && kr.classList.contains('active')) {
      var krBody = document.getElementById('kr-body');
      if (krBody && krBody.querySelector('.s4-study-shell') && typeof window.gpLv1BackToHub === 'function') {
        window.gpLv1BackToHub();
        return true;
      }
      if (krBody && krBody.querySelector('.s4-root') && typeof window.gpLv1ExitToMap === 'function') {
        window.gpLv1ExitToMap();
        return true;
      }
      if (krBody && (krBody.querySelector('.kr-level-page') || krBody.querySelector('.kr-study-wrap') || krBody.querySelector('.kr-vault-wrap')) && typeof window.gpKrSwitchView === 'function') {
        window.gpKrSwitchView('map');
        return true;
      }
      if (typeof window.gpCloseKorean === 'function') window.gpCloseKorean();
      else kr.classList.remove('active');
      return true;
    }
    var ffa = document.getElementById('ffa-shell');
    if (ffa && ffa.classList.contains('active')) {
      if (typeof window.gpCloseFFA === 'function') window.gpCloseFFA();
      else ffa.classList.remove('active');
      return true;
    }
    if (battleModeActive) {
      window.gpCloseBattleMode();
      return true;
    }
    var tg = document.getElementById('tg-shell');
    if (tg && tg.classList.contains('active')) {
      if (tg.classList.contains('tg-mobile-chat') && activePartnerEmail) {
        window.gpTgMobileBack();
        return true;
      }
      window.gpCloseTelegram();
      return true;
    }
    return false;
  }

  window.addEventListener('popstate', function () {
    if (!homeActive && !hasAnyOpenOverlay()) return;
    handlingPopState = true;
    try {
      var closedSomething = closeTopmostOverlay();
      if (closedSomething && hasAnyOpenOverlay()) {
        if (!window.history.state || !window.history.state.gpApp) {
          try { window.history.pushState({ gpApp: true, view: 'guard', ts: Date.now() }, ''); } catch (e) {}
        }
      }
    } finally {
      handlingPopState = false;
    }
  });

  // ===== 1. BLOCK OLD GLOBAL CHAT POLLING =====
  var prevFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = (typeof input === 'string') ? input : (input && input.url ? input.url : '');
    if (url && url.indexOf('/rest/v1/messages') !== -1) {
      return Promise.resolve(new Response('[]', {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }));
    }
    if (!battleModeActive && url && url.indexOf('/rest/v1/battle_state') !== -1 && (!init || !init.method || init.method.toUpperCase() === 'GET')) {
      return Promise.resolve(new Response('[]', {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }));
    }
    return prevFetch(input, init);
  };

  // ===== 2. LOAD FONTS =====
  (function loadHomeFonts() {
    if (document.getElementById('gp-tg-fonts')) return;
    var link = document.createElement('link');
    link.id = 'gp-tg-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Noto+Sans+Bengali:wght@500;700;800&display=swap';
    document.head.appendChild(link);
  })();

  // ===== 3. INJECT CSS =====
  var style = document.createElement('style');
  style.textContent = [
    '.chat-shell, .gp-mobile-tabs { display: none !important; }',
    '#screen-chat { padding-top: 0 !important; }',
    '#screen-chat #battle-shell { display: flex !important; width: 100% !important; height: 100dvh !important; }',

    /* ===================== MAIN INTERFACE (HOME HUB) ===================== */
    '#gp-home-shell { display: none; position: fixed; inset: 0; height: 100dvh; z-index: 65; flex-direction: column; justify-content: space-between; overflow: hidden; font-family: "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif; color: #fff; background-color: #07070c; background-image: url("' + DESKTOP_BG + '"); background-size: cover; background-position: center center; background-repeat: no-repeat; }',
    '#gp-home-shell.active { display: flex; }',
    '@media (max-width: 768px) { #gp-home-shell { background-image: url("' + MOBILE_BG + '"); background-position: center top; } }',

    '.gp-home-vignette { position: absolute; inset: 0; pointer-events: none; z-index: 1; background: linear-gradient(180deg, rgba(6,7,14,0.72) 0%, rgba(6,7,14,0.12) 26%, rgba(6,7,14,0.14) 60%, rgba(6,7,14,0.88) 100%); transition: opacity 0.35s ease; }',
    '#gp-home-shell.clean-bg .gp-home-vignette { opacity: 0.18; }',
    '#gp-home-shell.clean-bg .gp-home-mid, #gp-home-shell.clean-bg .gp-home-dock-wrap { opacity: 0.08; pointer-events: none; transition: opacity 0.3s; }',

    '.gp-home-top { position: relative; z-index: 5; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 20px; }',
    '.gp-home-user-pill { position: relative; overflow: hidden; display: flex; align-items: center; gap: 10px; padding: 6px 14px 6px 6px; border-radius: 999px; background: rgba(12,14,24,0.68); border: 1px solid rgba(255,255,255,0.22); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); cursor: pointer; transition: border-color 0.15s, background 0.15s; box-shadow: 0 8px 24px rgba(0,0,0,0.45); }',
    '.gp-home-user-pill:hover { border-color: #f472b6; background: rgba(18,20,34,0.82); }',
    '.gp-home-av { width: 38px; height: 38px; border-radius: 50%; overflow: hidden; border: 2px solid #f472b6; background: linear-gradient(135deg, #db2777, #9333ea); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 14px; color: #fff; flex-shrink: 0; position: relative; z-index: 2; }',
    '.gp-home-av img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.gp-home-top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }',
    '.gp-glass-btn { padding: 8px 13px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.2); background: rgba(12,14,24,0.62); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f4f4f5; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.15s; box-shadow: 0 6px 20px rgba(0,0,0,0.35); }',
    '.gp-glass-btn:hover { border-color: #f472b6; background: rgba(24,26,42,0.86); color: #fff; }',
    '.gp-glass-btn.diamond { border-color: rgba(56,189,248,0.65); background: linear-gradient(90deg, rgba(14,165,233,0.28), rgba(37,99,235,0.35)); color: #e0f2fe; box-shadow: 0 0 18px rgba(56,189,248,0.3); }',
    '.gp-glass-btn.diamond:hover { border-color: #93c5fd; background: linear-gradient(90deg, rgba(14,165,233,0.45), rgba(37,99,235,0.5)); }',
    '.gp-glass-btn.red { color: #fca5a5; border-color: rgba(248,113,113,0.35); }',
    '.gp-glass-btn.red:hover { background: rgba(185,28,28,0.45); border-color: #f87171; }',

    '.gp-home-mid { position: relative; z-index: 5; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding: 12px 20px 18px; pointer-events: none; transition: opacity 0.3s; }',
    '.gp-date-card { pointer-events: auto; text-align: center; padding: 18px 34px 20px; border-radius: 26px; background: rgba(9, 11, 20, 0.56); border: 1px solid rgba(255, 226, 168, 0.32); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 22px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.2); max-width: 500px; width: 100%; }',
    '.gp-clock-row { display: flex; align-items: baseline; justify-content: center; gap: 6px; line-height: 1; }',
    '.gp-clock-time { font-family: "Cinzel", Georgia, serif; font-size: 52px; font-weight: 900; letter-spacing: 2px; background: linear-gradient(180deg, #ffffff 0%, #fde68a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-shadow: 0 6px 28px rgba(251,191,36,0.28); }',
    '.gp-clock-ampm { font-size: 15px; font-weight: 800; letter-spacing: 2px; color: #f9a8d4; }',
    '.gp-day-pill { display: inline-flex; align-items: center; gap: 8px; margin-top: 10px; padding: 5px 18px; border-radius: 999px; background: linear-gradient(90deg, rgba(219,39,119,0.32), rgba(245,158,11,0.28), rgba(147,51,234,0.32)); border: 1px solid rgba(253,224,71,0.4); font-size: 13px; font-weight: 800; letter-spacing: 3px; text-transform: uppercase; color: #fff; }',
    '.gp-date-full { margin-top: 8px; font-size: 15px; font-weight: 600; letter-spacing: 1px; color: #e4e4e7; }',
    '.gp-set-uname-banner { margin-top: 12px; display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px; border-radius: 12px; background: rgba(14,165,233,0.22); border: 1px solid rgba(56,189,248,0.6); color: #e0f2fe; font-size: 12px; font-weight: 700; cursor: pointer; }',

    '.gp-home-dock-wrap { position: relative; z-index: 5; padding: 0 16px 22px; display: flex; justify-content: center; transition: opacity 0.3s; }',
    '.gp-home-dock { display: grid; grid-template-columns: repeat(4, minmax(115px, 165px)); gap: 12px; padding: 12px; border-radius: 24px; background: rgba(10, 12, 22, 0.68); border: 1px solid rgba(255,255,255,0.18); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 20px 55px rgba(0,0,0,0.65); max-width: 720px; width: 100%; }',
    '.gp-dock-btn { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 14px 10px; border-radius: 17px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.06); color: #fff; cursor: pointer; transition: transform 0.16s ease, border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease; }',
    '.gp-dock-btn:hover { transform: translateY(-4px); background: rgba(255,255,255,0.14); border-color: rgba(255,255,255,0.38); }',
    '.gp-dock-btn.tg:hover { border-color: #38bdf8; box-shadow: 0 10px 26px rgba(56,189,248,0.35); }',
    '.gp-dock-btn.ffa:hover { border-color: #fbbf24; box-shadow: 0 10px 26px rgba(251,191,36,0.32); }',
    '.gp-dock-btn.btl:hover { border-color: #ec4899; box-shadow: 0 10px 26px rgba(236,72,153,0.35); }',
    '.gp-dock-btn.kr:hover { border-color: #818cf8; box-shadow: 0 10px 26px rgba(129,140,248,0.35); }',
    '.gp-dock-ico { width: 42px; height: 42px; border-radius: 13px; display: flex; align-items: center; justify-content: center; font-size: 20px; }',
    '.gp-dock-lbl { font-size: 12px; font-weight: 800; letter-spacing: 0.3px; }',
    '.gp-dock-sub { font-size: 10px; color: #cbd5e1; opacity: 0.85; }',
    '.gp-unread-dot { display: none; position: absolute; top: 8px; right: 10px; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 999px; background: #2aabee; color: #fff; font-size: 11px; font-weight: 900; align-items: center; justify-content: center; box-shadow: 0 0 14px rgba(42,171,238,0.85); }',

    /* ===================== DISCORD-STYLE NAMEPLATE BANNERS (NO SQUISH!) ===================== */
    '@keyframes tgBannerShimmer { 0% { transform: translateX(-130%) skewX(-22deg); } 100% { transform: translateX(260%) skewX(-22deg); } }',
    '.tg-chat-item.has-banner { position: relative; overflow: hidden; margin: 5px 8px; border-radius: 14px; border: 1px solid var(--bn-accent, rgba(147,197,253,0.55)); background: linear-gradient(95deg, var(--bn-c1, #0b1a36) 0%, var(--bn-c2, #1d4ed8) 100%); box-shadow: 0 6px 20px rgba(0,0,0,0.42), inset 0 0 16px rgba(255,255,255,0.08); }',
    '.tg-chat-item.has-banner.selected { border-color: #ffffff; box-shadow: 0 0 0 2px var(--bn-accent, #38bdf8), 0 8px 24px rgba(0,0,0,0.55); }',
    '.tg-np-art { position: absolute; top: 0; right: 0; width: 58%; height: 100%; object-fit: cover; pointer-events: none; z-index: 1; opacity: 0.94; -webkit-mask-image: linear-gradient(to left, rgba(0,0,0,1) 42%, rgba(0,0,0,0.42) 72%, rgba(0,0,0,0) 100%); mask-image: linear-gradient(to left, rgba(0,0,0,1) 42%, rgba(0,0,0,0.42) 72%, rgba(0,0,0,0) 100%); }',
    '.tg-np-sheen { position: absolute; top: 0; bottom: 0; left: 0; width: 38%; pointer-events: none; z-index: 2; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.16), transparent); animation: tgBannerShimmer 4.2s infinite; }',
    '.tg-chat-item.has-banner .tg-av, .tg-chat-item.has-banner .tg-item-main { position: relative; z-index: 3; }',
    '.tg-chat-item.has-banner .tg-av { border: 2px solid var(--bn-accent, #93c5fd); box-shadow: 0 0 14px rgba(56,189,248,0.45); }',
    '.tg-chat-item.has-banner .tg-item-name { background: var(--bn-grad, linear-gradient(90deg,#fff,#93c5fd)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-shadow: 0 2px 10px rgba(0,0,0,0.4); }',
    '.tg-chat-item.has-banner .tg-item-prev { color: #e2e8f0; text-shadow: 0 1px 4px rgba(0,0,0,0.85); }',
    '.tg-chat-item.has-banner .tg-item-time { color: #fff; background: rgba(0,0,0,0.45); padding: 1px 6px; border-radius: 999px; }',
    '.tg-star-tag { display: inline-flex; align-items: center; justify-content: center; font-size: 11px; margin-left: 5px; color: var(--bn-accent, #93c5fd); text-shadow: 0 0 8px var(--bn-accent, #38bdf8); -webkit-text-fill-color: initial; }',

    /* ===================== TELEGRAM DIRECT MESSENGER (100dvh MOBILE SAFE!) ===================== */
    '#tg-shell { display: none; position: fixed; inset: 0; height: 100%; height: 100dvh; z-index: 78; background: #0e1621; color: #f5f5f5; font-family: "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif; overflow: hidden; }',
    '#tg-shell.active { display: flex; }',

    '.tg-sidebar { width: 350px; min-width: 300px; max-width: 390px; height: 100%; background: #17212b; border-right: 1px solid #0e1621; display: flex; flex-direction: column; flex-shrink: 0; overflow: hidden; }',
    '.tg-side-head { padding: 12px 14px; display: flex; align-items: center; justify-content: space-between; gap: 6px; border-bottom: 1px solid #101921; flex-shrink: 0; }',
    '.tg-icon-btn { padding: 7px 11px; border-radius: 10px; border: none; background: #242f3d; color: #dbeafe; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; transition: background 0.14s; white-space: nowrap; }',
    '.tg-icon-btn:hover { background: #2f3e50; color: #fff; }',
    '.tg-icon-btn.shop { background: linear-gradient(90deg, rgba(14,165,233,0.32), rgba(37,99,235,0.42)); border: 1px solid rgba(96,165,250,0.55); color: #e0f2fe; }',
    '.tg-my-handle { padding: 8px 14px; background: #131c26; border-bottom: 1px solid #0e1621; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.tg-search-wrap { padding: 10px 12px; border-bottom: 1px solid #101921; flex-shrink: 0; }',
    '.tg-search-input { width: 100%; background: #242f3d; border: 1px solid transparent; border-radius: 999px; padding: 9px 14px; color: #fff; font-size: 13px; outline: none; transition: border-color 0.15s; }',
    '.tg-search-input:focus { border-color: #2aabee; background: #1e2a38; }',
    '.tg-search-input::placeholder { color: #7f91a4; }',

    '.tg-list { flex: 1; overflow-y: auto; padding-bottom: 14px; }',
    '.tg-sec-hdr { padding: 9px 14px 4px; font-size: 11px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase; color: #6c7883; }',
    '.tg-chat-item { display: flex; align-items: center; gap: 11px; padding: 11px 14px; cursor: pointer; transition: background 0.12s, transform 0.12s; border-bottom: 1px solid rgba(14,22,33,0.45); }',
    '.tg-chat-item:hover { background: #202b36; }',
    '.tg-chat-item.selected:not(.has-banner) { background: #2b5278; }',
    '.tg-av { width: 46px; height: 46px; border-radius: 50%; overflow: hidden; background: linear-gradient(135deg, #2aabee, #229ed9); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 16px; color: #fff; flex-shrink: 0; }',
    '.tg-av img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.tg-item-main { flex: 1; min-width: 0; }',
    '.tg-item-top { display: flex; justify-content: space-between; align-items: baseline; gap: 6px; }',
    '.tg-item-name { font-size: 14px; font-weight: 800; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.tg-item-time { font-size: 11px; color: #7f91a4; flex-shrink: 0; }',
    '.tg-chat-item.selected .tg-item-time { color: #cbd5e1; }',
    '.tg-item-bot { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 3px; }',
    '.tg-item-prev { font-size: 12px; color: #8b9bb0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.tg-chat-item.selected .tg-item-prev { color: #e2e8f0; }',
    '.tg-badge { min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px; background: #2aabee; color: #fff; font-size: 11px; font-weight: 900; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }',

    /* Right Active Chat Pane — 100% height so sticky top Partner Header ALWAYS stays visible! */
    '.tg-main { flex: 1; height: 100%; display: flex; flex-direction: column; min-width: 0; background-color: #0e1621; background-image: radial-gradient(rgba(42,171,238,0.06) 1px, transparent 1px), radial-gradient(rgba(236,72,153,0.04) 1px, transparent 1px); background-size: 26px 26px; background-position: 0 0, 13px 13px; position: relative; overflow: hidden; }',
    '.tg-main.dragover::after { content: "Drop Photo or Video to Send"; position: absolute; inset: 14px; z-index: 40; border: 3px dashed #2aabee; border-radius: 18px; background: rgba(14,22,33,0.88); display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 900; color: #7dd3fc; }',
    '.tg-empty-pane { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px; text-align: center; }',
    '.tg-empty-pill { padding: 12px 22px; border-radius: 999px; background: rgba(23,33,43,0.85); border: 1px solid #242f3d; color: #9eb3c7; font-size: 13px; font-weight: 700; }',

    /* Top Telegram Partner Profile Header Bar */
    '.tg-chat-head { position: relative; z-index: 25; overflow: hidden; min-height: 62px; padding: 9px 14px; background: #17212b; border-bottom: 1px solid #0e1621; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0; }',
    '.tg-chat-head.has-banner { background: linear-gradient(95deg, var(--bn-c1, #0b1a36) 0%, var(--bn-c2, #1d4ed8) 100%); border-bottom: 1px solid var(--bn-accent, #38bdf8); }',
    '.tg-chat-head .tg-head-left, .tg-chat-head .tg-head-right { position: relative; z-index: 4; display: flex; align-items: center; gap: 8px; }',
    '.tg-chat-head .tg-head-left { flex: 1; min-width: 0; }',
    '.tg-partner-btn { display: flex; align-items: center; gap: 10px; cursor: pointer; min-width: 0; flex: 1; padding: 4px 8px 4px 4px; border-radius: 12px; transition: background 0.14s; }',
    '.tg-partner-btn:hover { background: rgba(255,255,255,0.08); }',
    '.tg-mobile-back { display: none; padding: 7px 11px; border: none; border-radius: 9px; background: rgba(36,47,61,0.85); color: #fff; font-size: 15px; font-weight: 900; cursor: pointer; flex-shrink: 0; }',

    /* "I Cummed" (+10 Diamonds) Button */
    '.tg-cum-btn { padding: 8px 13px; border: 1px solid rgba(251,191,36,0.65); border-radius: 999px; background: linear-gradient(90deg, #db2777, #9333ea); color: #fff; font-size: 12px; font-weight: 900; cursor: pointer; white-space: nowrap; box-shadow: 0 0 16px rgba(219,39,119,0.5); transition: transform 0.12s, opacity 0.12s; }',
    '.tg-cum-btn:hover { transform: scale(1.04); opacity: 0.94; }',
    '.tg-cum-btn:disabled { opacity: 0.5; cursor: not-allowed; }',

    '.tg-warn-bar { display: none; padding: 9px 14px; background: rgba(245,158,11,0.14); border-bottom: 1px solid rgba(245,158,11,0.35); color: #fbbf24; font-size: 12px; text-align: center; flex-shrink: 0; }',

    /* Messages Stream */
    '.tg-messages { flex: 1; overflow-y: auto; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; min-height: 0; }',
    '.tg-date-sep { align-self: center; margin: 8px 0 4px; padding: 4px 12px; border-radius: 999px; background: rgba(23,33,43,0.85); color: #9eb3c7; font-size: 11px; font-weight: 700; }',

    /* Special Diamond Award Card in Chat */
    '.tg-diamond-event { align-self: center; max-width: 88%; padding: 11px 18px; border-radius: 16px; background: linear-gradient(135deg, rgba(219,39,119,0.22), rgba(56,189,248,0.22)); border: 1px solid rgba(96,165,250,0.55); text-align: center; box-shadow: 0 6px 24px rgba(56,189,248,0.2); }',

    /* Message Row + Actions (Reply & React) */
    '@keyframes tgFlashHighlight { 0% { background: rgba(42,171,238,0.38); } 100% { background: transparent; } }',
    '.tg-msg-row { display: flex; align-items: flex-end; gap: 6px; width: 100%; padding: 2px 4px; border-radius: 14px; position: relative; }',
    '.tg-msg-row.out { justify-content: flex-end; }',
    '.tg-msg-row.in { justify-content: flex-start; }',
    '.tg-msg-row.flash-hit { animation: tgFlashHighlight 1.4s ease-out; }',

    '.tg-msg { max-width: 72%; display: flex; flex-direction: column; position: relative; min-width: 0; }',
    '.tg-msg-row.out .tg-msg { align-items: flex-end; }',
    '.tg-msg-row.in .tg-msg { align-items: flex-start; }',

    '.tg-msg-actions { display: flex; align-items: center; gap: 4px; opacity: 0; transition: opacity 0.14s ease; flex-shrink: 0; margin-bottom: 4px; }',
    '.tg-msg-row:hover .tg-msg-actions, .tg-msg-row.picker-open .tg-msg-actions { opacity: 1; }',
    '.tg-act-btn { width: 30px; height: 30px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.12); background: rgba(23,33,43,0.92); color: #cbd5e1; font-size: 14px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; transition: transform 0.12s, background 0.12s, color 0.12s; }',
    '.tg-act-btn:hover { background: #2b5278; color: #fff; transform: scale(1.1); }',

    '.tg-bubble { padding: 8px 12px 6px; border-radius: 15px; font-size: 14px; line-height: 1.48; word-break: break-word; white-space: pre-wrap; box-shadow: 0 2px 8px rgba(0,0,0,0.28); max-width: 100%; }',
    '.tg-msg-row.out .tg-bubble { background: #2b5278; color: #fff; border-bottom-right-radius: 4px; }',
    '.tg-msg-row.in .tg-bubble { background: #182533; color: #f5f5f5; border-bottom-left-radius: 4px; }',
    '.tg-bubble.media-pad { padding: 5px; }',
    '.tg-media-img { max-width: 320px; width: 100%; max-height: 380px; object-fit: cover; border-radius: 11px; display: block; cursor: zoom-in; background: #0b111a; }',
    '.tg-media-vid { max-width: 340px; width: 100%; max-height: 380px; border-radius: 11px; display: block; background: #000; }',
    '.tg-caption { padding: 6px 6px 2px; font-size: 14px; line-height: 1.45; }',
    '.tg-msg-foot { display: flex; align-items: center; justify-content: flex-end; gap: 4px; font-size: 10px; color: rgba(255,255,255,0.62); margin-top: 3px; padding: 0 4px; }',

    /* Quoted Reply inside Bubble */
    '.tg-reply-quote { margin-bottom: 6px; padding: 5px 9px; border-left: 3px solid #5eb5f7; border-radius: 6px; background: rgba(0,0,0,0.24); cursor: pointer; text-align: left; max-width: 100%; }',
    '.tg-reply-quote:hover { background: rgba(0,0,0,0.38); }',
    '.tg-rq-name { font-size: 11px; font-weight: 800; color: #67c5ff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.tg-rq-text { font-size: 12px; color: rgba(255,255,255,0.78); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-top: 1px; }',

    /* Reaction Chips under Bubble */
    '.tg-react-list { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }',
    '.tg-react-chip { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.12); background: #17212b; color: #e2e8f0; font-size: 13px; font-weight: 700; cursor: pointer; transition: transform 0.12s, background 0.12s, border-color 0.12s; }',
    '.tg-react-chip:hover { transform: scale(1.08); border-color: #38bdf8; }',
    '.tg-react-chip.mine { background: rgba(42,171,238,0.28); border-color: #38bdf8; color: #fff; }',
    '.tg-react-chip span { font-size: 11px; }',

    /* Full 120-Emoji Scrollable Reaction Picker (Fixed Centered Popover — never clips off screen!) */
    '@keyframes tgPopIn { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }',
    '#tg-emoji-backdrop { display: none; position: fixed; inset: 0; z-index: 190; background: rgba(0,0,0,0.45); align-items: center; justify-content: center; padding: 14px; }',
    '#tg-emoji-backdrop.open { display: flex; }',
    '.tg-emoji-sheet { width: 100%; max-width: 360px; max-height: 70dvh; background: #17212b; border: 1px solid rgba(94,181,247,0.45); border-radius: 20px; box-shadow: 0 20px 60px rgba(0,0,0,0.8); display: flex; flex-direction: column; overflow: hidden; animation: tgPopIn 0.15s ease-out; }',
    '.tg-emoji-head { padding: 10px 14px; border-bottom: 1px solid #242f3d; display: flex; align-items: center; justify-content: space-between; font-size: 12px; font-weight: 800; color: #9eb3c7; }',
    '.tg-emoji-grid { padding: 10px; overflow-y: auto; display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }',
    '.tg-emoji-opt { height: 40px; border-radius: 10px; border: none; background: transparent; font-size: 22px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; transition: transform 0.12s, background 0.12s; }',
    '.tg-emoji-opt:hover { transform: scale(1.22); background: rgba(255,255,255,0.12); }',
    '.tg-emoji-opt.picked { background: rgba(42,171,238,0.35); box-shadow: inset 0 0 0 1px #38bdf8; }',

    /* Reply Bar & Attach Tray & Composer */
    '.tg-reply-bar { display: none; padding: 8px 14px; background: #131c26; border-top: 1px solid #242f3d; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0; }',
    '.tg-reply-bar.show { display: flex; }',
    '.tg-reply-bar-inner { flex: 1; min-width: 0; border-left: 3px solid #2aabee; padding-left: 10px; }',

    '.tg-preview-tray { display: none; padding: 10px 16px; background: #131c26; border-top: 1px solid #242f3d; align-items: center; justify-content: space-between; gap: 12px; flex-shrink: 0; }',
    '.tg-preview-tray.show { display: flex; }',
    '.tg-prev-thumb { width: 54px; height: 54px; border-radius: 10px; overflow: hidden; background: #0b111a; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }',
    '.tg-prev-thumb img, .tg-prev-thumb video { width: 100%; height: 100%; object-fit: cover; }',
    '.tg-up-track { height: 6px; background: #0e1621; border-radius: 999px; overflow: hidden; margin-top: 6px; display: none; }',
    '.tg-up-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #2aabee, #38bdf8); transition: width 0.12s; }',

    '.tg-composer { padding: 10px 14px; background: #17212b; border-top: 1px solid #0e1621; display: flex; align-items: center; gap: 10px; flex-shrink: 0; }',
    '.tg-attach-btn { width: 42px; height: 42px; border-radius: 50%; border: none; background: #242f3d; color: #7dd3fc; font-size: 19px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }',
    '.tg-attach-btn:hover { background: #2f3e50; }',
    '.tg-input { flex: 1; background: #242f3d; border: 1px solid transparent; border-radius: 22px; padding: 11px 16px; color: #fff; font-size: 14px; outline: none; min-width: 0; }',
    '.tg-input:focus { border-color: #2aabee; }',
    '.tg-send-btn { width: 44px; height: 44px; border-radius: 50%; border: none; background: linear-gradient(135deg, #2aabee, #229ed9); color: #fff; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 16px rgba(42,171,238,0.45); }',
    '.tg-send-btn:disabled { opacity: 0.5; cursor: not-allowed; }',

    /* ===================== MODALS: USERNAME, USER PROFILE, ISRAEL EVENT SHOP, LIGHTBOX ===================== */
    '#tg-uname-modal, #tg-lightbox, #tg-user-profile-modal, #tg-shop-modal { display: none; position: fixed; inset: 0; z-index: 215; background: rgba(0,0,0,0.84); backdrop-filter: blur(8px); align-items: center; justify-content: center; padding: 14px; overflow-y: auto; }',
    '#tg-lightbox { z-index: 240; }',
    '#tg-uname-modal.open, #tg-lightbox.open, #tg-user-profile-modal.open, #tg-shop-modal.open { display: flex; }',
    '.tg-modal-card { background: #17212b; border: 1px solid #2b3b4c; border-radius: 22px; max-width: 440px; width: 100%; padding: 22px; color: #fff; box-shadow: 0 24px 60px rgba(0,0,0,0.8); max-height: 92dvh; overflow-y: auto; }',
    '.tg-uname-input-wrap { display: flex; align-items: center; background: #0e1621; border: 1px solid #2b3b4c; border-radius: 12px; padding: 0 12px; margin-top: 8px; }',
    '.tg-uname-input-wrap:focus-within { border-color: #2aabee; }',
    '.tg-uname-input { flex: 1; background: transparent; border: none; color: #fff; font-size: 16px; font-weight: 700; padding: 12px 6px; outline: none; }',
    '.tg-primary-btn { width: 100%; padding: 12px; border: none; border-radius: 12px; background: linear-gradient(90deg, #2aabee, #229ed9); color: #fff; font-size: 14px; font-weight: 800; cursor: pointer; margin-top: 14px; }',
    '.tg-primary-btn:disabled { opacity: 0.5; cursor: not-allowed; }',
    '.tg-lb-img { max-width: 94vw; max-height: 82dvh; border-radius: 14px; object-fit: contain; box-shadow: 0 20px 60px rgba(0,0,0,0.85); }',

    /* Telegram/Discord-Style User Profile Sheet (Avatar 100% Unclipped!) */
    '.tg-uprof-card { background: #141d26; border: 1px solid #2b3b4c; border-radius: 24px; max-width: 460px; width: 100%; overflow-y: auto; overflow-x: hidden; box-shadow: 0 28px 75px rgba(0,0,0,0.88); max-height: 92dvh; display: block; }',
    '.tg-uprof-banner { position: relative; z-index: 1; height: 162px; background: linear-gradient(135deg, #0b1a36, #1e3a8a, #312e81); overflow: hidden; border-radius: 23px 23px 0 0; }',
    '.tg-uprof-banner img { width: 100%; height: 100%; object-fit: cover; display: block; cursor: zoom-in; }',
    '.tg-uprof-banner-fade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(20,29,38,0.08) 55%, rgba(20,29,38,0.92) 100%); }',
    '.tg-uprof-close { position: absolute; top: 12px; right: 12px; z-index: 6; width: 34px; height: 34px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.25); background: rgba(0,0,0,0.62); color: #fff; font-size: 16px; font-weight: 900; cursor: pointer; }',
    '.tg-uprof-event-pill { position: absolute; top: 12px; left: 12px; z-index: 6; padding: 4px 10px; border-radius: 999px; background: rgba(9,16,32,0.78); border: 1px solid rgba(147,197,253,0.6); color: #e0f2fe; font-size: 10px; font-weight: 900; letter-spacing: 1px; text-transform: uppercase; }',
    '.tg-uprof-body { position: relative; z-index: 8; padding: 0 22px 22px; overflow: visible; }',
    '.tg-uprof-av-row { display: flex; align-items: flex-end; justify-content: space-between; margin-top: -44px; position: relative; z-index: 12; margin-bottom: 12px; }',
    '.tg-uprof-av { width: 88px; height: 88px; flex-shrink: 0; position: relative; z-index: 14; border-radius: 50%; border: 4px solid #141d26; overflow: hidden; background: linear-gradient(135deg, #2aabee, #9333ea); display: flex; align-items: center; justify-content: center; font-size: 30px; font-weight: 900; color: #fff; box-shadow: 0 10px 26px rgba(0,0,0,0.65); cursor: pointer; }',

    /* ===================== IN-APP NOTIFICATION TOAST & BUTTON ===================== */
    '.gp-glass-btn.notif-on { border-color: rgba(52,211,153,0.55); color: #6ee7b7; }',
    '.tg-icon-btn.notif-on { border: 1px solid rgba(52,211,153,0.5); color: #6ee7b7; }',
    '@keyframes tgToastSlide { from { opacity: 0; transform: translate(-50%, -22px); } to { opacity: 1; transform: translate(-50%, 0); } }',
    '#tg-notif-toast { display: none; position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 290; max-width: 390px; width: calc(100% - 28px); background: rgba(18, 28, 40, 0.96); border: 1px solid rgba(56,189,248,0.6); border-radius: 18px; padding: 11px 14px; box-shadow: 0 16px 48px rgba(0,0,0,0.78), 0 0 22px rgba(42,171,238,0.3); backdrop-filter: blur(14px); cursor: pointer; align-items: center; gap: 11px; color: #fff; font-family: "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif; }',
    '#tg-notif-toast.show { display: flex; animation: tgToastSlide 0.24s ease-out forwards; }',

    /* ===================== CLICKABLE LINKS & RICH EMBEDS (X/FXTWITTER/YT/OG) ===================== */
    '.tg-link { color: #7dd3fc; text-decoration: underline; word-break: break-all; }',
    '.tg-link:hover { color: #bae6fd; }',
    '.tg-embed-slot { margin-top: 7px; max-width: 360px; width: 100%; }',
    '.tg-embed-loading { font-size: 11px; color: rgba(255,255,255,0.6); padding: 6px 10px; border-left: 3px solid #38bdf8; background: rgba(0,0,0,0.22); border-radius: 8px; }',
    '.tg-embed-card { border-left: 3px solid #1d9bf0; background: rgba(9, 15, 24, 0.74); border-radius: 11px; overflow: hidden; border-top: 1px solid rgba(255,255,255,0.08); border-right: 1px solid rgba(255,255,255,0.08); border-bottom: 1px solid rgba(255,255,255,0.08); text-align: left; }',
    '.tg-embed-card.yt { border-left-color: #ef4444; }',
    '.tg-embed-card.og { border-left-color: #38bdf8; }',
    '.tg-embed-inner { padding: 9px 11px; }',
    '.tg-embed-author { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; text-decoration: none; color: inherit; }',
    '.tg-embed-av { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; background: #1e293b; flex-shrink: 0; }',
    '.tg-embed-aname { font-size: 12px; font-weight: 800; color: #fff; line-height: 1.2; }',
    '.tg-embed-ahandle { font-size: 11px; color: #7dd3fc; line-height: 1.2; }',
    '.tg-embed-text { font-size: 13px; line-height: 1.45; color: #e2e8f0; white-space: pre-wrap; word-break: break-word; margin-bottom: 7px; }',
    '.tg-embed-photos { display: grid; gap: 4px; margin-top: 4px; }',
    '.tg-embed-photos.multi { grid-template-columns: 1fr 1fr; }',
    '.tg-embed-img { width: 100%; max-height: 360px; object-fit: cover; border-radius: 8px; display: block; cursor: zoom-in; background: #020617; }',
    '.tg-embed-photos.multi .tg-embed-img { height: 155px; }',
    '.tg-embed-vid { width: 100%; max-height: 380px; border-radius: 8px; display: block; background: #000; margin-top: 4px; }',
    '.tg-embed-quote { margin-top: 7px; padding: 7px 9px; border-radius: 8px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); font-size: 12px; color: #cbd5e1; }',
    '.tg-embed-stats { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 7px; padding-top: 6px; border-top: 1px solid rgba(255,255,255,0.08); font-size: 11px; color: #94a3b8; }',
    '.tg-embed-stats a { color: #7dd3fc; text-decoration: none; font-weight: 700; }',
    '.tg-yt-thumb-wrap { position: relative; cursor: pointer; overflow: hidden; border-radius: 8px; margin-top: 6px; background: #000; }',
    '.tg-yt-thumb-wrap img { width: 100%; aspect-ratio: 16/9; object-fit: cover; display: block; }',
    '.tg-yt-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 54px; height: 38px; border-radius: 10px; background: rgba(239,68,68,0.94); color: #fff; font-size: 18px; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 20px rgba(0,0,0,0.6); }',
    '.tg-yt-iframe { width: 100%; aspect-ratio: 16/9; border: none; border-radius: 8px; display: block; margin-top: 6px; background: #000; }',
    '.tg-og-link { display: block; text-decoration: none; color: inherit; }',
    '.tg-og-img { width: 100%; max-height: 200px; object-fit: cover; display: block; background: #020617; }',
    '.tg-uprof-av img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.tg-uprof-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 16px 0; }',
    '.tg-ustat { background: #0e1621; border: 1px solid #242f3d; border-radius: 14px; padding: 10px 6px; text-align: center; }',
    '.tg-ustat b { display: block; font-size: 19px; font-weight: 900; line-height: 1.15; }',
    '.tg-ustat span { font-size: 9px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase; color: #8b9bb0; }',

    /* Israel Event Banner Shop Modal */
    '.tg-shop-card { background: linear-gradient(180deg, #0b162c 0%, #0e1621 35%); border: 1px solid rgba(96,165,250,0.45); border-radius: 24px; max-width: 720px; width: 100%; max-height: 92dvh; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 28px 80px rgba(0,0,0,0.88), 0 0 40px rgba(37,99,235,0.28); }',
    '.tg-shop-head { padding: 18px 20px; background: linear-gradient(90deg, rgba(29,78,216,0.38), rgba(14,165,233,0.18), rgba(29,78,216,0.35)); border-bottom: 1px solid rgba(147,197,253,0.3); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0; }',
    '.tg-shop-body { padding: 18px 20px 24px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; }',
    '.tg-offer-card { background: #131e2d; border: 1px solid rgba(147,197,253,0.22); border-radius: 18px; padding: 14px; display: flex; flex-direction: column; gap: 12px; }',
    '.tg-offer-card.mythic { border-color: rgba(251,191,36,0.65); box-shadow: 0 0 24px rgba(251,191,36,0.15); }',
    '.tg-offer-preview-row { position: relative; height: 74px; border-radius: 14px; overflow: hidden; border: 1px solid var(--bn-accent, #93c5fd); background: linear-gradient(95deg, var(--bn-c1, #0b1a36) 0%, var(--bn-c2, #1d4ed8) 100%); display: flex; align-items: center; padding: 0 14px; gap: 12px; }',
    '.tg-offer-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }',
    '.tg-buy-btn { padding: 9px 18px; border: none; border-radius: 11px; background: linear-gradient(90deg, #0284c7, #2563eb); color: #fff; font-size: 13px; font-weight: 900; cursor: pointer; box-shadow: 0 4px 16px rgba(37,99,235,0.45); }',
    '.tg-buy-btn.gold { background: linear-gradient(90deg, #d97706, #fbbf24); color: #09090b; }',
    '.tg-buy-btn.equip { background: linear-gradient(90deg, #059669, #10b981); color: #fff; }',
    '.tg-buy-btn:disabled { opacity: 0.45; cursor: not-allowed; }',

    '@media (max-width: 768px) {',
    '  .gp-home-top { padding: 10px 12px; }',
    '  .gp-clock-time { font-size: 40px; }',
    '  .gp-date-card { padding: 14px 18px; }',
    '  .gp-home-dock { grid-template-columns: repeat(2, 1fr); gap: 9px; padding: 10px; }',
    '  .gp-dock-btn { padding: 11px 8px; }',
    '  .tg-sidebar { width: 100%; max-width: none; min-width: 0; }',
    '  .tg-main { width: 100%; }',
    '  #tg-shell.tg-mobile-chat .tg-sidebar { display: none; }',
    '  #tg-shell:not(.tg-mobile-chat) .tg-main { display: none; }',
    '  .tg-mobile-back { display: inline-flex; }',
    '  .tg-msg { max-width: 80%; }',
    '  .tg-msg-actions { opacity: 0.8; }',
    '  .tg-cum-btn { padding: 7px 10px; font-size: 11px; }',
    '  .tg-uprof-stats { grid-template-columns: repeat(2, 1fr); }',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  // ===== 4. HELPERS =====
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function myEmail() {
    return (typeof currentEmail !== 'undefined' && currentEmail) ? currentEmail.toLowerCase() : '';
  }

  function myName() {
    if (myUserRecord && myUserRecord.display_name) return myUserRecord.display_name;
    return (typeof safeGet === 'function' && typeof NAME_KEY !== 'undefined' && safeGet(NAME_KEY))
      || (myEmail() ? myEmail().split('@')[0] : 'Member');
  }

  function myUsername() {
    if (myUserRecord && myUserRecord.username) return myUserRecord.username;
    return (typeof safeGet === 'function') ? safeGet(USERNAME_KEY) : '';
  }

  function myAvatar() {
    if (myUserRecord && myUserRecord.avatar_url) return myUserRecord.avatar_url;
    return (typeof safeGet === 'function') ? safeGet('gp_avatar_url') : '';
  }

  function myDiamonds() {
    return (myUserRecord && typeof myUserRecord.diamonds === 'number') ? myUserRecord.diamonds : 0;
  }

  function myOwnedBanners() {
    return (myUserRecord && Array.isArray(myUserRecord.owned_banners)) ? myUserRecord.owned_banners : [];
  }

  function myActiveBannerId() {
    return (myUserRecord && myUserRecord.active_banner) ? myUserRecord.active_banner : '';
  }

  function initials(name) {
    var s = String(name || 'U').trim();
    if (!s) return 'U';
    var parts = s.split(/\s+/);
    return parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : s.slice(0, 2).toUpperCase();
  }

  function cleanUsername(raw) {
    return String(raw || '').trim().replace(/^@+/, '').toLowerCase().replace(/[^a-z0-9_]/g, '');
  }

  function isValidUsername(u) {
    return /^[a-z0-9_]{3,24}$/.test(u);
  }

  function formatShortTime(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso);
      return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return ''; }
  }

  function formatDayHeader(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    var now = new Date();
    var today = now.toDateString();
    var yest = new Date(now.getTime() - 86400000).toDateString();
    if (d.toDateString() === today) return 'Today';
    if (d.toDateString() === yest) return 'Yesterday';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function msgSnippet(m) {
    if (!m) return '';
    var txt = (m.content || '').trim();
    if (m.msg_type === 'image') return txt ? ('\uD83D\uDCF7 Photo: ' + txt) : '\uD83D\uDCF7 Photo';
    if (m.msg_type === 'video') return txt ? ('\uD83C\uDFAC Video: ' + txt) : '\uD83C\uDFAC Video';
    return txt.length > 90 ? (txt.slice(0, 87) + '...') : txt;
  }

  function bannerStyleAttr(b) {
    if (!b) return '';
    return '--bn-c1:' + b.c1 + ';--bn-c2:' + b.c2 + ';--bn-accent:' + b.accent + ';--bn-grad:' + b.nameGrad + ';';
  }

  // ===== 5. STYLISH LIVE ENGLISH CLOCK, DAY & DATE =====
  var EN_DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

  function updateClockWidget() {
    var tEl = document.getElementById('gp-clock-time');
    var aEl = document.getElementById('gp-clock-ampm');
    var dEl = document.getElementById('gp-day-pill');
    var fEl = document.getElementById('gp-date-full');
    if (!tEl) return;

    var now = new Date();
    var h = now.getHours();
    var ampm = h >= 12 ? 'PM' : 'AM';
    var h12 = h % 12;
    if (h12 === 0) h12 = 12;
    var hh = (h12 < 10 ? '0' : '') + h12;
    var mm = (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();

    tEl.textContent = hh + ':' + mm;
    if (aEl) aEl.textContent = ampm;
    if (dEl) dEl.textContent = EN_DAYS[now.getDay()];
    if (fEl) {
      fEl.textContent = now.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    }
  }

  // ===== 6. BUILD DOM =====
  function mountUI() {
    // A. Battle Mode Home button
    var bHeader = document.querySelector('#battle-shell .battle-header');
    if (bHeader && !document.getElementById('gp-battle-home-btn')) {
      var backBtn = document.createElement('button');
      backBtn.id = 'gp-battle-home-btn';
      backBtn.className = 'reset-btn';
      backBtn.textContent = '\u2190 Home';
      backBtn.onclick = function () { window.gpCloseBattleMode(); };
      bHeader.insertBefore(backBtn, bHeader.firstChild);
    }

    // B. Setup screen @username field
    var nameCard = document.querySelector('#screen-name .name-card');
    var saveNameBtn = document.getElementById('save-name-btn');
    if (nameCard && saveNameBtn && !document.getElementById('gp-setup-username')) {
      var uBlock = document.createElement('div');
      uBlock.style.marginBottom = '14px';
      uBlock.innerHTML = ''
        + '<label class="input-label" for="gp-setup-username">Choose Your @username (for Telegram DMs)</label>'
        + '<div class="tg-uname-input-wrap" style="margin-top:4px;">'
        + '  <span style="color:#2aabee;font-weight:900;font-size:17px;">@</span>'
        + '  <input id="gp-setup-username" class="tg-uname-input" type="text" maxlength="24" placeholder="e.g. talha_23" autocomplete="off" />'
        + '</div>'
        + '<div style="font-size:11px;color:#94a3b8;margin-top:4px;">3-24 chars (a-z, 0-9, _). You can change it anytime later!</div>';
      nameCard.insertBefore(uBlock, saveNameBtn);
    }

    // C. Main Home Hub (#gp-home-shell)
    if (!document.getElementById('gp-home-shell')) {
      var home = document.createElement('div');
      home.id = 'gp-home-shell';
      home.innerHTML = ''
        + '<div class="gp-home-vignette"></div>'
        + '<header class="gp-home-top">'
        + '  <div id="gp-home-user-pill" class="gp-home-user-pill" onclick="window.gpOpenUserProfile(null)">'
        + '    <div id="gp-home-av" class="gp-home-av">GP</div>'
        + '    <div style="text-align:left;line-height:1.25;position:relative;z-index:2;">'
        + '      <div id="gp-home-name" style="font-size:13px;font-weight:800;color:#fff;">Member</div>'
        + '      <div id="gp-home-uname" style="font-size:11px;font-weight:700;color:#38bdf8;">Set @username</div>'
        + '    </div>'
        + '  </div>'
        + '  <div class="gp-home-top-actions">'
        + '    <button id="gp-notif-btn" class="gp-glass-btn" title="Enable Notifications" onclick="window.gpToggleNotifPermission()">\uD83D\uDD14 Alerts</button>'
        + '    <button class="gp-glass-btn diamond" onclick="window.gpOpenBannerShop()">\uD83D\uDC8E <span id="gp-home-diamonds">0</span> &bull; Israel Event</button>'
        + '    <button class="gp-glass-btn" onclick="window.gpOpenUserProfile(null)">\uD83D\uDC64 Profile</button>'
        + '    <button id="gp-clean-bg-btn" class="gp-glass-btn" title="Toggle Clean Wallpaper" onclick="window.gpToggleCleanBg()">\uD83D\uDC41\uFE0F</button>'
        + '    <button class="gp-glass-btn red" onclick="window.gpLogout()">Logout</button>'
        + '  </div>'
        + '</header>'
        + '<main class="gp-home-mid">'
        + '  <div class="gp-date-card">'
        + '    <div class="gp-clock-row">'
        + '      <span id="gp-clock-time" class="gp-clock-time">00:00</span>'
        + '      <span id="gp-clock-ampm" class="gp-clock-ampm">PM</span>'
        + '    </div>'
        + '    <div id="gp-day-pill" class="gp-day-pill">TODAY</div>'
        + '    <div id="gp-date-full" class="gp-date-full"></div>'
        + '    <div id="gp-uname-prompt-wrap" style="display:none;">'
        + '      <button class="gp-set-uname-banner" onclick="window.gpOpenUsernameModal()">\u2708\uFE0F Tap to set your @username for Private Messages</button>'
        + '    </div>'
        + '  </div>'
        + '</main>'
        + '<footer class="gp-home-dock-wrap">'
        + '  <nav class="gp-home-dock">'
        + '    <button class="gp-dock-btn tg" onclick="window.gpOpenTelegram()">'
        + '      <span id="gp-home-unread" class="gp-unread-dot">0</span>'
        + '      <div class="gp-dock-ico" style="background:linear-gradient(135deg,#2aabee,#0284c7);">\u2708\uFE0F</div>'
        + '      <div class="gp-dock-lbl">Messages</div>'
        + '      <div class="gp-dock-sub">Private DM</div>'
        + '    </button>'
        + '    <button class="gp-dock-btn ffa" onclick="window.gpLaunchFFA()">'
        + '      <div class="gp-dock-ico" style="background:linear-gradient(135deg,#f59e0b,#ec4899);">\u26A1</div>'
        + '      <div class="gp-dock-lbl">Free-For-All</div>'
        + '      <div class="gp-dock-sub">200-Pt Arena</div>'
        + '    </button>'
        + '    <button class="gp-dock-btn btl" onclick="window.gpOpenBattleMode()">'
        + '      <div class="gp-dock-ico" style="background:linear-gradient(135deg,#db2777,#9333ea);">\u2694\uFE0F</div>'
        + '      <div class="gp-dock-lbl">Battle Mode</div>'
        + '      <div class="gp-dock-sub">1v1 Deck</div>'
        + '    </button>'
        + '    <button class="gp-dock-btn kr" onclick="window.gpLaunchKorean()">'
        + '      <div class="gp-dock-ico" style="background:linear-gradient(135deg,#06b6d4,#6366f1);">\uD83C\uDDF0\uD83C\uDDF7</div>'
        + '      <div class="gp-dock-lbl">Korean Quest</div>'
        + '      <div class="gp-dock-sub">TOPIK I\u2192IV</div>'
        + '    </button>'
        + '  </nav>'
        + '</footer>';
      document.body.appendChild(home);
    }

    // D. Telegram Direct Messenger Shell (#tg-shell)
    if (!document.getElementById('tg-shell')) {
      var tg = document.createElement('div');
      tg.id = 'tg-shell';
      tg.innerHTML = ''
        + '<aside class="tg-sidebar">'
        + '  <div class="tg-side-head">'
        + '    <div style="display:flex;align-items:center;gap:8px;">'
        + '      <button class="tg-icon-btn" onclick="window.gpCloseTelegram()">\u2190 Home</button>'
        + '      <span style="font-size:16px;font-weight:900;color:#fff;">Messages</span>'
        + '    </div>'
        + '    <div style="display:flex;align-items:center;gap:6px;">'
        + '      <button id="tg-notif-btn" class="tg-icon-btn" title="Enable Notifications" onclick="window.gpToggleNotifPermission()">\uD83D\uDD14</button>'
        + '      <button class="tg-icon-btn shop" onclick="window.gpOpenBannerShop()">\uD83D\uDC8E <span id="tg-side-diamonds">0</span> Shop</button>'
        + '    </div>'
        + '  </div>'
        + '  <div class="tg-my-handle">'
        + '    <div style="font-size:12px;color:#8b9bb0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Your ID: <strong id="tg-my-uname-lbl" style="color:#38bdf8;">not set</strong></div>'
        + '    <button class="tg-icon-btn" style="padding:4px 9px;font-size:11px;" onclick="window.gpOpenUsernameModal()">Change @</button>'
        + '  </div>'
        + '  <div class="tg-search-wrap">'
        + '    <input id="tg-search" class="tg-search-input" type="text" placeholder="\uD83D\uDD0D Search @username or name..." oninput="window.gpTgSearch(this.value)" />'
        + '  </div>'
        + '  <div id="tg-list" class="tg-list"></div>'
        + '</aside>'
        + '<section id="tg-main" class="tg-main" ondragover="window.gpTgDrag(event,true)" ondragleave="window.gpTgDrag(event,false)" ondrop="window.gpTgDrop(event)">'
        + '  <div id="tg-empty-pane" class="tg-empty-pane">'
        + '    <div style="font-size:48px;margin-bottom:14px;">\u2708\uFE0F</div>'
        + '    <div class="tg-empty-pill">Select a chat or search any @username to start messaging</div>'
        + '  </div>'
        + '  <div id="tg-active-pane" style="display:none;flex:1;flex-direction:column;height:100%;min-height:0;">'
        + '    <div id="tg-chat-head" class="tg-chat-head">'
        + '      <div class="tg-head-left">'
        + '        <button class="tg-mobile-back" onclick="window.gpTgMobileBack()">\u2190</button>'
        + '        <div id="tg-partner-btn" class="tg-partner-btn" onclick="window.gpTgViewPartnerProfile()">'
        + '          <div id="tg-p-av" class="tg-av" style="width:42px;height:42px;font-size:14px;">U</div>'
        + '          <div style="min-width:0;">'
        + '            <div id="tg-p-name" style="font-size:15px;font-weight:800;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">User</div>'
        + '            <div id="tg-p-handle" style="font-size:11px;color:#7dd3fc;">@username &bull; Tap for profile</div>'
        + '          </div>'
        + '        </div>'
        + '      </div>'
        + '      <div class="tg-head-right">'
        + '        <button id="tg-cum-btn" class="tg-cum-btn" title="Award +10 Diamonds to partner" onclick="window.gpTgICummed()">\uD83D\uDCA6 I Cummed</button>'
        + '      </div>'
        + '    </div>'
        + '    <div id="tg-warn-bar" class="tg-warn-bar"></div>'
        + '    <div id="tg-messages" class="tg-messages"></div>'
        + '    <div id="tg-reply-bar" class="tg-reply-bar">'
        + '      <div class="tg-reply-bar-inner">'
        + '        <div id="tg-rb-name" style="font-size:12px;font-weight:800;color:#5eb5f7;">Replying to...</div>'
        + '        <div id="tg-rb-text" style="font-size:12px;color:#cbd5e1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></div>'
        + '      </div>'
        + '      <button class="tg-icon-btn" onclick="window.gpTgCancelReply()">\u2715</button>'
        + '    </div>'
        + '    <div id="tg-preview-tray" class="tg-preview-tray">'
        + '      <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;">'
        + '        <div id="tg-prev-thumb" class="tg-prev-thumb"></div>'
        + '        <div style="flex:1;min-width:0;">'
        + '          <div id="tg-prev-name" style="font-size:13px;font-weight:700;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></div>'
        + '          <div id="tg-prev-sub" style="font-size:11px;color:#8b9bb0;">Ready to send</div>'
        + '          <div id="tg-up-track" class="tg-up-track"><div id="tg-up-fill" class="tg-up-fill"></div></div>'
        + '        </div>'
        + '      </div>'
        + '      <button class="tg-icon-btn" onclick="window.gpTgClearAttach()">\u2715</button>'
        + '    </div>'
        + '    <div class="tg-composer">'
        + '      <button class="tg-attach-btn" title="Send Photo or Video" onclick="window.gpTgPickMedia()">\uD83D\uDCCE</button>'
        + '      <input id="tg-msg-input" class="tg-input" type="text" maxlength="1000" placeholder="Write a message..." onkeydown="if(event.key===\'Enter\'&&!event.shiftKey){event.preventDefault();window.gpTgSend();}" />'
        + '      <button id="tg-send-btn" class="tg-send-btn" title="Send" onclick="window.gpTgSend()">\u27A4</button>'
        + '    </div>'
        + '  </div>'
        + '  <input id="tg-file-input" type="file" accept="image/*,video/*" style="display:none;" />'
        + '</section>';
      document.body.appendChild(tg);

      var fInp = document.getElementById('tg-file-input');
      if (fInp) {
        fInp.addEventListener('change', function () {
          if (fInp.files && fInp.files[0]) {
            stageAttachment(fInp.files[0]);
            fInp.value = '';
          }
        });
      }
    }

    // E. Full 120-Emoji Reaction Picker Overlay (#tg-emoji-backdrop)
    if (!document.getElementById('tg-emoji-backdrop')) {
      var ep = document.createElement('div');
      ep.id = 'tg-emoji-backdrop';
      ep.onclick = function (e) { if (e.target === ep) closeReactionPicker(); };
      ep.innerHTML = ''
        + '<div class="tg-emoji-sheet">'
        + '  <div class="tg-emoji-head">'
        + '    <span>React to message (' + ALL_EMOJIS.length + ' emojis)</span>'
        + '    <button class="tg-icon-btn" style="padding:4px 9px;" onclick="window.gpTgCloseEmojiSheet()">\u2715</button>'
        + '  </div>'
        + '  <div id="tg-emoji-grid" class="tg-emoji-grid"></div>'
        + '</div>';
      document.body.appendChild(ep);
    }

    // F. Telegram/Discord-Style User Profile Modal (#tg-user-profile-modal)
    if (!document.getElementById('tg-user-profile-modal')) {
      var up = document.createElement('div');
      up.id = 'tg-user-profile-modal';
      up.onclick = function (e) { if (e.target === up) window.gpCloseUserProfile(); };
      up.innerHTML = '<div id="tg-uprof-inner" class="tg-uprof-card"></div>';
      document.body.appendChild(up);
    }

    // G. Israel Event Banner Shop Modal (#tg-shop-modal)
    if (!document.getElementById('tg-shop-modal')) {
      var sh = document.createElement('div');
      sh.id = 'tg-shop-modal';
      sh.onclick = function (e) { if (e.target === sh) window.gpCloseBannerShop(); };
      sh.innerHTML = '<div id="tg-shop-inner" class="tg-shop-card"></div>';
      document.body.appendChild(sh);
    }

    // H. Username Modal (#tg-uname-modal)
    if (!document.getElementById('tg-uname-modal')) {
      var uMod = document.createElement('div');
      uMod.id = 'tg-uname-modal';
      uMod.onclick = function (e) { if (e.target === uMod) window.gpCloseUsernameModal(); };
      uMod.innerHTML = ''
        + '<div class="tg-modal-card">'
        + '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">'
        + '    <div style="font-size:18px;font-weight:900;">Your Telegram @username</div>'
        + '    <button class="tg-icon-btn" onclick="window.gpCloseUsernameModal()">\u2715</button>'
        + '  </div>'
        + '  <p style="font-size:13px;color:#8b9bb0;line-height:1.5;margin-bottom:12px;">'
        + '    Friends can find and message you privately using this @username. You can change it anytime.'
        + '  </p>'
        + '  <label style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#8b9bb0;">Username</label>'
        + '  <div class="tg-uname-input-wrap">'
        + '    <span style="color:#2aabee;font-weight:900;font-size:18px;">@</span>'
        + '    <input id="tg-uname-edit-input" class="tg-uname-input" type="text" maxlength="24" placeholder="your_username" autocomplete="off" onkeydown="if(event.key===\'Enter\') window.gpSaveUsernameModal()" />'
        + '  </div>'
        + '  <div id="tg-uname-status" style="font-size:12px;margin-top:8px;min-height:18px;color:#8b9bb0;">3-24 characters: letters, numbers, underscore (_)</div>'
        + '  <button id="tg-uname-save-btn" class="tg-primary-btn" onclick="window.gpSaveUsernameModal()">Save @username</button>'
        + '</div>';
      document.body.appendChild(uMod);
    }

    // I. Fullscreen Photo Lightbox (#tg-lightbox)
    if (!document.getElementById('tg-lightbox')) {
      var lb = document.createElement('div');
      lb.id = 'tg-lightbox';
      lb.onclick = function (e) { if (e.target === lb) window.gpTgCloseLightbox(); };
      lb.innerHTML = ''
        + '<div style="display:flex;flex-direction:column;align-items:center;gap:12px;">'
        + '  <img id="tg-lb-img" class="tg-lb-img" src="" alt="Preview" />'
        + '  <div style="display:flex;gap:10px;">'
        + '    <a id="tg-lb-dl" class="tg-icon-btn" href="#" target="_blank" download style="text-decoration:none;">\u2B07 Download</a>'
        + '    <button class="tg-icon-btn" onclick="window.gpTgCloseLightbox()">Close</button>'
        + '  </div>'
        + '</div>';
      document.body.appendChild(lb);
    }

    // J. Floating In-App Notification Toast (#tg-notif-toast)
    if (!document.getElementById('tg-notif-toast')) {
      var toast = document.createElement('div');
      toast.id = 'tg-notif-toast';
      document.body.appendChild(toast);
    }
  }

  // ===== 6B. BROWSER & PHONE NOTIFICATION ENGINE (CHROME + SW + SOUND + TOAST) =====
  function registerNotificationSW() {
    if (!('serviceWorker' in navigator)) return;
    try {
      navigator.serviceWorker.register('./sw.js').then(function (reg) {
        swRegistration = reg;
      }).catch(function () {});

      navigator.serviceWorker.addEventListener('message', function (ev) {
        if (ev.data && ev.data.type === 'GP_OPEN_CHAT') {
          var sEm = ev.data.senderEmail || '';
          window.gpOpenTelegram();
          if (sEm) window.gpTgSelectChat(sEm);
        }
      });
    } catch (e) {}
  }

  function updateNotifButtons() {
    var b1 = document.getElementById('gp-notif-btn');
    var b2 = document.getElementById('tg-notif-btn');
    var supported = ('Notification' in window);
    var perm = supported ? Notification.permission : 'unsupported';

    if (b1) {
      b1.classList.toggle('notif-on', perm === 'granted');
      if (!supported) b1.textContent = '\uD83D\uDD15 N/A';
      else if (perm === 'granted') b1.textContent = '\uD83D\uDD14 On';
      else if (perm === 'denied') b1.textContent = '\uD83D\uDD15 Blocked';
      else b1.textContent = '\uD83D\uDD14 Enable';
    }
    if (b2) {
      b2.classList.toggle('notif-on', perm === 'granted');
      if (!supported) b2.textContent = '\uD83D\uDD15';
      else if (perm === 'granted') b2.textContent = '\uD83D\uDD14';
      else if (perm === 'denied') b2.textContent = '\uD83D\uDD15';
      else b2.textContent = '\uD83D\uDD14 On?';
    }
  }

  function playNotifChime() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!notifAudioCtx) notifAudioCtx = new AC();
      if (notifAudioCtx.state === 'suspended') notifAudioCtx.resume();
      var now = notifAudioCtx.currentTime;
      var notes = [660, 880];
      for (var i = 0; i < notes.length; i++) {
        var osc = notifAudioCtx.createOscillator();
        var g = notifAudioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[i], now + i * 0.09);
        g.gain.setValueAtTime(0.08, now + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.18);
        osc.connect(g);
        g.connect(notifAudioCtx.destination);
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + 0.2);
      }
    } catch (e) {}
  }

  function showInAppToast(senderEmail, senderName, avatarUrl, bodyText) {
    var toast = document.getElementById('tg-notif-toast');
    if (!toast) return;
    var avHtml = avatarUrl
      ? '<img src="' + esc(avatarUrl) + '" alt="" onerror="this.remove();" />'
      : esc(initials(senderName));

    toast.innerHTML = ''
      + '<div class="tg-av" style="width:40px;height:40px;font-size:14px;">' + avHtml + '</div>'
      + '<div style="flex:1;min-width:0;">'
      + '  <div style="font-size:13px;font-weight:900;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(senderName) + '</div>'
      + '  <div style="font-size:12px;color:#cbd5e1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;">' + esc(bodyText) + '</div>'
      + '</div>'
      + '<span style="font-size:11px;font-weight:800;color:#38bdf8;flex-shrink:0;">OPEN</span>';

    toast.onclick = function () {
      toast.classList.remove('show');
      if (toastTimer) clearTimeout(toastTimer);
      window.gpOpenTelegram();
      if (senderEmail) window.gpTgSelectChat(senderEmail);
    };

    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 5200);
  }

  function sendOsNotification(title, body, iconUrl, senderEmail) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    var opts = {
      body: body,
      icon: iconUrl || MOBILE_BG,
      badge: MOBILE_BG,
      tag: 'gp-dm-' + (senderEmail || 'msg'),
      renotify: true,
      data: { senderEmail: senderEmail || '', url: window.location.href }
    };

    function fallbackDirect() {
      try {
        var n = new Notification(title, opts);
        n.onclick = function () {
          window.focus();
          window.gpOpenTelegram();
          if (senderEmail) window.gpTgSelectChat(senderEmail);
        };
      } catch (e) {}
    }

    if (swRegistration && typeof swRegistration.showNotification === 'function') {
      swRegistration.showNotification(title, opts).catch(fallbackDirect);
      return;
    }

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(function (reg) {
        swRegistration = reg;
        return reg.showNotification(title, opts);
      }).catch(fallbackDirect);
    } else {
      fallbackDirect();
    }
  }

  window.gpToggleNotifPermission = function () {
    if (!('Notification' in window)) {
      alert('এই ব্রাউজারে নোটিফিকেশন সাপোর্ট করে না। Chrome বা Android Chrome ব্যবহার করো।');
      return;
    }
    if (Notification.permission === 'denied') {
      alert('ব্রাউজার সেটিংস থেকে নোটিফিকেশন ব্লক করা আছে। Chrome-এর অ্যাড্রেস বারের বাম দিকের আইকনে ক্লিক করে Notifications -> Allow করে দাও।');
      return;
    }
    if (Notification.permission === 'granted') {
      playNotifChime();
      sendOsNotification('GoonPigs Notifications Active', 'কেউ মেসেজ দিলেই সাথে সাথে নোটিফিকেশন পাবে!', myAvatar(), '');
      showInAppToast('', 'Notifications On \uD83D\uDD14', myAvatar(), 'নতুন মেসেজ আসলেই সাথে সাথে অ্যালার্ট পাবে!');
      return;
    }
    Notification.requestPermission().then(function (perm) {
      updateNotifButtons();
      if (perm === 'granted') {
        playNotifChime();
        sendOsNotification('GoonPigs Alerts Enabled!', 'এখন থেকে নতুন মেসেজ আসলেই নোটিফিকেশন পাবে।', myAvatar(), '');
      }
    });
  };

  function handleIncomingNotifications(rows) {
    var me = myEmail();
    if (!dmBootstrapped) {
      for (var i = 0; i < rows.length; i++) knownDmIds[rows[i].id] = true;
      dmBootstrapped = true;
      return;
    }

    var newestIncoming = [];
    for (var j = 0; j < rows.length; j++) {
      var m = rows[j];
      if (!knownDmIds[m.id]) {
        knownDmIds[m.id] = true;
        var sEm = (m.sender_email || '').toLowerCase();
        var rEm = (m.receiver_email || '').toLowerCase();
        if (rEm === me && sEm !== me && !m.is_read) {
          newestIncoming.push(m);
        }
      }
    }

    if (newestIncoming.length === 0) return;

    var latest = newestIncoming[newestIncoming.length - 1];
    var senderEm = (latest.sender_email || '').toLowerCase();
    var isViewingThisChat = tgActive && activePartnerEmail === senderEm && !document.hidden;
    if (isViewingThisChat) return;

    var p = getPartnerInfo(senderEm);
    var previewText = latest.msg_type === 'diamond_award'
      ? ('\uD83D\uDC8E ' + (latest.content || '+10 Diamonds!'))
      : msgSnippet(latest);

    playNotifChime();
    if (!document.hidden) {
      showInAppToast(senderEm, p.name, p.avatar, previewText);
    }
    sendOsNotification(p.name + (p.username ? ' (@' + p.username + ')' : ''), previewText, p.avatar, senderEm);
  }

  // ===== 6C. LINK AUTO-LINKIFY & RICH EMBED EXPANDER (X / FXTWITTER / YT / MEDIA / OG) =====
  var URL_REGEX = /https?:\/\/[^\s<>"'`]+/gi;

  function trimUrlTrail(u) {
    return String(u || '').replace(/[),.;!?]+$/, '');
  }

  function linkifyText(text) {
    var raw = String(text || '');
    if (!raw) return '';
    var out = '';
    var lastIdx = 0;
    URL_REGEX.lastIndex = 0;
    var match;
    while ((match = URL_REGEX.exec(raw)) !== null) {
      var start = match.index;
      var matched = match[0];
      var clean = trimUrlTrail(matched);
      var trail = matched.slice(clean.length);
      out += esc(raw.slice(lastIdx, start));
      out += '<a class="tg-link" href="' + esc(clean) + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">' + esc(clean) + '</a>';
      out += esc(trail);
      lastIdx = start + matched.length;
    }
    out += esc(raw.slice(lastIdx));
    return out;
  }

  function extractFirstUrl(text) {
    if (!text) return '';
    URL_REGEX.lastIndex = 0;
    var m = URL_REGEX.exec(text);
    return m ? trimUrlTrail(m[0]) : '';
  }

  function parseTweetUrl(url) {
    var m = String(url || '').match(/^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com|fxtwitter\.com|fixupx\.com|vxtwitter\.com|fixvx\.com|twittpr\.com|girlcockx\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)/i);
    if (m) return { user: m[1], id: m[2] };
    var m2 = String(url || '').match(/^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com|fxtwitter\.com|fixupx\.com|vxtwitter\.com|fixvx\.com)\/i\/web\/status\/(\d+)/i);
    if (m2) return { user: 'i', id: m2[1] };
    return null;
  }

  function parseYouTubeId(url) {
    var m = String(url || '').match(/^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
    return m ? m[1] : '';
  }

  function fmtNum(n) {
    n = Number(n || 0);
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return String(n);
  }

  function buildTweetEmbedHtml(tweet, origUrl) {
    var author = tweet.author || {};
    var aName = author.name || tweet.user_name || 'X User';
    var aHandle = author.screen_name || tweet.user_screen_name || '';
    var aAv = author.avatar_url || tweet.user_profile_image_url || '';
    var txt = tweet.text || '';
    var tweetLink = tweet.url || origUrl;

    var photos = [];
    var videos = [];
    if (tweet.media) {
      if (Array.isArray(tweet.media.photos)) {
        for (var i = 0; i < tweet.media.photos.length; i++) {
          if (tweet.media.photos[i] && tweet.media.photos[i].url) photos.push(tweet.media.photos[i].url);
        }
      }
      if (Array.isArray(tweet.media.videos)) {
        for (var j = 0; j < tweet.media.videos.length; j++) {
          if (tweet.media.videos[j] && tweet.media.videos[j].url) videos.push(tweet.media.videos[j]);
        }
      }
    }
    if (photos.length === 0 && videos.length === 0 && Array.isArray(tweet.media_extended)) {
      for (var k = 0; k < tweet.media_extended.length; k++) {
        var meItem = tweet.media_extended[k];
        if (!meItem || !meItem.url) continue;
        if (meItem.type === 'video' || meItem.type === 'gif') {
          videos.push({ url: meItem.url, thumbnail_url: meItem.thumbnail_url || '' });
        } else {
          photos.push(meItem.url);
        }
      }
    }

    var mediaHtml = '';
    if (videos.length > 0) {
      for (var v = 0; v < videos.length; v++) {
        var vid = videos[v];
        mediaHtml += '<video class="tg-embed-vid" src="' + esc(vid.url) + '"'
          + (vid.thumbnail_url ? (' poster="' + esc(vid.thumbnail_url) + '"') : '')
          + ' controls playsinline preload="metadata" onclick="event.stopPropagation()"></video>';
      }
    }
    if (photos.length > 0) {
      mediaHtml += '<div class="tg-embed-photos' + (photos.length > 1 ? ' multi' : '') + '">'
        + photos.slice(0, 4).map(function (pu) {
            return '<img class="tg-embed-img" src="' + esc(pu) + '" alt="Media" loading="lazy" onclick="event.stopPropagation(); window.gpTgOpenLightbox(\'' + esc(pu) + '\')" />';
          }).join('')
        + '</div>';
    }

    var quoteHtml = '';
    if (tweet.quote && (tweet.quote.text || (tweet.quote.author && tweet.quote.author.name))) {
      var qAuth = tweet.quote.author || {};
      quoteHtml = '<div class="tg-embed-quote">'
        + '<div style="font-weight:800;color:#7dd3fc;margin-bottom:3px;">' + esc(qAuth.name || '') + (qAuth.screen_name ? (' @' + esc(qAuth.screen_name)) : '') + '</div>'
        + '<div>' + esc((tweet.quote.text || '').slice(0, 220)) + '</div>'
        + '</div>';
    }

    var likes = tweet.likes || 0;
    var rts = tweet.retweets || 0;
    var views = tweet.views || 0;
    var statsLeft = '\u2764\uFE0F ' + fmtNum(likes) + ' &bull; \uD83D\uDD01 ' + fmtNum(rts) + (views ? (' &bull; \uD83D\uDC41\uFE0F ' + fmtNum(views)) : '');

    return ''
      + '<div class="tg-embed-card" onclick="event.stopPropagation()">'
      + '  <div class="tg-embed-inner">'
      + '    <a class="tg-embed-author" href="' + esc(tweetLink) + '" target="_blank" rel="noopener noreferrer">'
      + (aAv ? '<img class="tg-embed-av" src="' + esc(aAv) + '" alt="" onerror="this.remove();" />' : '')
      + '      <div style="min-width:0;">'
      + '        <div class="tg-embed-aname">' + esc(aName) + '</div>'
      + (aHandle ? '<div class="tg-embed-ahandle">@' + esc(aHandle) + '</div>' : '')
      + '      </div>'
      + '    </a>'
      + (txt ? '<div class="tg-embed-text">' + linkifyText(txt) + '</div>' : '')
      +      mediaHtml
      +      quoteHtml
      + '    <div class="tg-embed-stats">'
      + '      <span>' + statsLeft + '</span>'
      + '      <a href="' + esc(tweetLink) + '" target="_blank" rel="noopener noreferrer">Open on X \u2197</a>'
      + '    </div>'
      + '  </div>'
      + '</div>';
  }

  window.gpTgPlayYouTube = function (wrapEl, ytId, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    if (!wrapEl || !ytId) return;
    wrapEl.outerHTML = '<iframe class="tg-yt-iframe" src="https://www.youtube.com/embed/' + esc(ytId) + '?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  };

  function populatePreviewSlots(url, html) {
    var slots = document.querySelectorAll('.tg-embed-slot');
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].getAttribute('data-url') === url) {
        if (html) {
          slots[i].innerHTML = html;
        } else {
          slots[i].remove();
        }
      }
    }
  }

  function resolveLinkPreview(url) {
    if (!url) return;
    if (linkPreviewCache[url]) {
      if (linkPreviewCache[url].status !== 'loading') {
        populatePreviewSlots(url, linkPreviewCache[url].html);
      }
      return;
    }

    linkPreviewCache[url] = { status: 'loading', html: '' };

    function finish(html) {
      linkPreviewCache[url] = { status: html ? 'done' : 'none', html: html || '' };
      populatePreviewSlots(url, html || '');
    }

    // 1. Direct Image / GIF URL
    if (/\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i.test(url)) {
      finish('<div class="tg-embed-card og" onclick="event.stopPropagation()"><img class="tg-embed-img" style="border-radius:0;" src="' + esc(url) + '" alt="Image" loading="lazy" onclick="window.gpTgOpenLightbox(\'' + esc(url) + '\')" /></div>');
      return;
    }

    // 2. Direct Video URL
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) {
      finish('<div class="tg-embed-card og" onclick="event.stopPropagation()"><video class="tg-embed-vid" style="margin:0;border-radius:0;" src="' + esc(url) + '" controls playsinline preload="metadata"></video></div>');
      return;
    }

    // 3. Twitter / X / FxTwitter / VxTwitter / FixupX -> Expand via FxTwitter API (fallback VxTwitter)
    var tw = parseTweetUrl(url);
    if (tw) {
      prevFetch('https://api.fxtwitter.com/' + encodeURIComponent(tw.user) + '/status/' + encodeURIComponent(tw.id))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          if (data && data.tweet) {
            finish(buildTweetEmbedHtml(data.tweet, url));
            return;
          }
          return prevFetch('https://api.vxtwitter.com/' + encodeURIComponent(tw.user) + '/status/' + encodeURIComponent(tw.id))
            .then(function (r2) { return r2.ok ? r2.json() : null; })
            .then(function (d2) {
              if (d2 && (d2.text || d2.media_extended || d2.user_name)) {
                finish(buildTweetEmbedHtml(d2, url));
              } else {
                finish('');
              }
            });
        })
        .catch(function () {
          prevFetch('https://api.vxtwitter.com/' + encodeURIComponent(tw.user) + '/status/' + encodeURIComponent(tw.id))
            .then(function (r2) { return r2.ok ? r2.json() : null; })
            .then(function (d2) {
              if (d2 && (d2.text || d2.media_extended || d2.user_name)) {
                finish(buildTweetEmbedHtml(d2, url));
              } else {
                finish('');
              }
            }).catch(function () { finish(''); });
        });
      return;
    }

    // 4. YouTube & Shorts
    var ytId = parseYouTubeId(url);
    if (ytId) {
      var thumb = 'https://i.ytimg.com/vi/' + ytId + '/hqdefault.jpg';
      prevFetch('https://noembed.com/embed?url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + ytId))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (info) {
          var title = (info && info.title) ? info.title : 'YouTube Video';
          var author = (info && info.author_name) ? info.author_name : 'YouTube';
          finish(''
            + '<div class="tg-embed-card yt" onclick="event.stopPropagation()">'
            + '  <div class="tg-embed-inner">'
            + '    <div style="font-size:10px;font-weight:900;color:#f87171;letter-spacing:1px;text-transform:uppercase;">YouTube &bull; ' + esc(author) + '</div>'
            + '    <div style="font-size:13px;font-weight:800;color:#fff;margin-top:2px;">' + esc(title) + '</div>'
            + '    <div class="tg-yt-thumb-wrap" onclick="window.gpTgPlayYouTube(this,\'' + esc(ytId) + '\',event)">'
            + '      <img src="' + esc(thumb) + '" alt="YouTube" loading="lazy" />'
            + '      <div class="tg-yt-play">\u25B6</div>'
            + '    </div>'
            + '  </div>'
            + '</div>');
        }).catch(function () {
          finish(''
            + '<div class="tg-embed-card yt" onclick="event.stopPropagation()">'
            + '  <div class="tg-embed-inner">'
            + '    <div style="font-size:11px;font-weight:800;color:#f87171;">YouTube Video</div>'
            + '    <div class="tg-yt-thumb-wrap" onclick="window.gpTgPlayYouTube(this,\'' + esc(ytId) + '\',event)">'
            + '      <img src="' + esc(thumb) + '" alt="YouTube" loading="lazy" />'
            + '      <div class="tg-yt-play">\u25B6</div>'
            + '    </div>'
            + '  </div>'
            + '</div>');
        });
      return;
    }

    // 5. Generic Website / Instagram / TikTok / Reddit OpenGraph Card via Microlink
    prevFetch('https://api.microlink.io/?url=' + encodeURIComponent(url))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (res) {
        var d = res && res.data;
        if (!d || (!d.title && !d.image && !d.description)) {
          finish('');
          return;
        }
        var imgUrl = (d.image && d.image.url) ? d.image.url : '';
        var site = d.publisher || (function () { try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return 'Link'; } })();
        var desc = (d.description || '').slice(0, 150);
        finish(''
          + '<div class="tg-embed-card og" onclick="event.stopPropagation()">'
          + '  <a class="tg-og-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">'
          + (imgUrl ? '<img class="tg-og-img" src="' + esc(imgUrl) + '" alt="" loading="lazy" onerror="this.remove();" />' : '')
          + '    <div class="tg-embed-inner">'
          + '      <div style="font-size:10px;font-weight:900;color:#38bdf8;letter-spacing:0.8px;text-transform:uppercase;">' + esc(site) + '</div>'
          + (d.title ? '<div style="font-size:13px;font-weight:800;color:#fff;margin-top:2px;">' + esc(d.title) + '</div>' : '')
          + (desc ? '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;line-height:1.4;">' + esc(desc) + '</div>' : '')
          + '    </div>'
          + '  </a>'
          + '</div>');
      }).catch(function () { finish(''); });
  }

  // ===== 7. DIRECTORY, USERNAME, DIAMONDS & BANNER DATABASE OPS =====
  function fetchUsersDirectory() {
    if (!currentToken) return Promise.resolve([]);
    return window.fetch(SUPABASE_URL + '/rest/v1/members?select=email,display_name,username,avatar_url,wins,losses,diamonds,owned_banners,active_banner&order=display_name.asc', {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken
      }
    }).then(function (r) {
      if (!r.ok) {
        // Fallback if new banner/diamond columns aren't created yet
        return window.fetch(SUPABASE_URL + '/rest/v1/members?select=email,display_name,username,avatar_url,wins,losses&order=display_name.asc', {
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + currentToken }
        }).then(function (r2) { return r2.ok ? r2.json() : null; });
      }
      return r.json();
    }).then(function (rows) {
      if (!Array.isArray(rows)) return [];
      allUsers = rows;
      usersByEmail = {};
      var me = myEmail();
      for (var i = 0; i < rows.length; i++) {
        var u = rows[i];
        var em = (u.email || '').toLowerCase();
        if (em) usersByEmail[em] = u;
        if (em === me) {
          myUserRecord = u;
          if (u.display_name) safeSet(NAME_KEY, u.display_name);
          if (u.username) safeSet(USERNAME_KEY, u.username);
          if (u.avatar_url) safeSet('gp_avatar_url', u.avatar_url);
        }
      }
      refreshHomeUserUI();
      if (tgActive) {
        renderTgSidebar();
        if (activePartnerEmail) updatePartnerChatHeader();
      }
      var up = document.getElementById('tg-user-profile-modal');
      if (up && up.classList.contains('open')) renderUserProfileModal();
      var sh = document.getElementById('tg-shop-modal');
      if (sh && sh.classList.contains('open')) renderBannerShopModal();
      return rows;
    }).catch(function () { return []; });
  }

  function checkUsernameAvailable(cleanU) {
    if (!currentToken) return Promise.resolve(true);
    return window.fetch(SUPABASE_URL + '/rest/v1/members?username=ilike.' + encodeURIComponent(cleanU) + '&select=email,username', {
      headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + currentToken }
    }).then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        if (!Array.isArray(rows) || rows.length === 0) return true;
        var me = myEmail();
        for (var i = 0; i < rows.length; i++) {
          if ((rows[i].email || '').toLowerCase() !== me) return false;
        }
        return true;
      }).catch(function () { return true; });
  }

  function saveMyUsername(cleanU) {
    var me = myEmail();
    if (!me || !currentToken) return Promise.resolve({ ok: false, msg: 'Not signed in' });
    return window.fetch(SUPABASE_URL + '/rest/v1/members?on_conflict=email', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken,
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates,return=representation'
      },
      body: JSON.stringify({ email: me, display_name: myName(), username: cleanU })
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) {
          if (t && t.indexOf('duplicate') !== -1) return { ok: false, msg: 'এই @username অন্য কেউ নিয়ে নিয়েছে! আরেকটা দাও।' };
          return { ok: false, msg: 'সেভ হয়নি (' + r.status + ') — আগে Supabase SQL রান করো।' };
        });
      }
      return r.json().then(function (rows) {
        safeSet(USERNAME_KEY, cleanU);
        if (rows && rows[0]) myUserRecord = rows[0];
        fetchUsersDirectory();
        return { ok: true };
      });
    }).catch(function () { return { ok: false, msg: 'Network error' }; });
  }

  window.gpOpenUsernameModal = function () {
    var m = document.getElementById('tg-uname-modal');
    var inp = document.getElementById('tg-uname-edit-input');
    var st = document.getElementById('tg-uname-status');
    if (inp) inp.value = myUsername() || '';
    if (st) { st.style.color = '#8b9bb0'; st.textContent = '3-24 characters: letters, numbers, underscore (_)'; }
    if (m) {
      if (!m.classList.contains('open')) pushNavState('uname');
      m.classList.add('open');
    }
    if (inp) inp.focus();
  };

  window.gpCloseUsernameModal = function () {
    var m = document.getElementById('tg-uname-modal');
    if (m) m.classList.remove('open');
  };

  window.gpSaveUsernameModal = function () {
    var inp = document.getElementById('tg-uname-edit-input');
    var st = document.getElementById('tg-uname-status');
    var btn = document.getElementById('tg-uname-save-btn');
    var cleanU = cleanUsername(inp ? inp.value : '');

    if (!isValidUsername(cleanU)) {
      if (st) { st.style.color = '#f87171'; st.textContent = 'কমপক্ষে ৩ অক্ষর (শুধু ইংরেজি অক্ষর, সংখ্যা আর _ ব্যবহার করো)।'; }
      return;
    }
    if (inp) inp.value = cleanU;
    if (btn) { btn.disabled = true; btn.textContent = 'Checking...'; }

    checkUsernameAvailable(cleanU).then(function (free) {
      if (!free) {
        if (btn) { btn.disabled = false; btn.textContent = 'Save @username'; }
        if (st) { st.style.color = '#f87171'; st.textContent = '@' + cleanU + ' ইতিমধ্যেই নেওয়া হয়েছে! অন্য একটা দাও।'; }
        return;
      }
      if (btn) btn.textContent = 'Saving...';
      saveMyUsername(cleanU).then(function (res) {
        if (btn) { btn.disabled = false; btn.textContent = 'Save @username'; }
        if (!res.ok) {
          if (st) { st.style.color = '#f87171'; st.textContent = res.msg; }
          return;
        }
        if (st) { st.style.color = '#34d399'; st.textContent = '\u2713 @' + cleanU + ' সেভ হয়েছে!'; }
        refreshHomeUserUI();
        setTimeout(function () { window.gpCloseUsernameModal(); }, 650);
      });
    });
  };

  // ===== 8. "I CUMMED" (+10 DIAMONDS) & ISRAEL EVENT BANNER SHOP =====
  window.gpTgICummed = function () {
    if (!activePartnerEmail || !currentToken) return;
    var p = getPartnerInfo(activePartnerEmail);
    if (!confirm('Confirm "I Cummed"?\n' + p.name + ' will receive +10 \uD83D\uDC8E Diamonds!')) return;

    var btn = document.getElementById('tg-cum-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Sending +10 \uD83D\uDC8E...'; }

    window.fetch(SUPABASE_URL + '/rest/v1/rpc/award_cum_diamonds', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ target_email: activePartnerEmail })
    }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (t) {
          throw new Error('Diamond SQL not ready (' + res.status + '): আগে Supabase-এ নতুন Israel Event & Diamond SQL কোডটা রান করো। ' + t);
        });
      }
      // Post celebratory Diamond Award card in the chat
      return window.fetch(SUPABASE_URL + '/rest/v1/direct_messages', {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + currentToken,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          sender_email: myEmail(),
          receiver_email: activePartnerEmail,
          content: myName() + ' pressed "I Cummed"! Awarded +10 \uD83D\uDC8E Diamonds to ' + p.name + '!',
          msg_type: 'diamond_award',
          media_url: null
        })
      });
    }).then(function () {
      if (btn) { btn.disabled = false; btn.textContent = '\uD83D\uDCA6 I Cummed'; }
      fetchUsersDirectory();
      fetchAllMyDMs().then(function () { renderActiveChat(true); });
    }).catch(function (err) {
      if (btn) { btn.disabled = false; btn.textContent = '\uD83D\uDCA6 I Cummed'; }
      showTgWarn(err.message || 'Could not award diamonds.');
    });
  };

  window.gpOpenBannerShop = function () {
    var m = document.getElementById('tg-shop-modal');
    if (m) {
      if (!m.classList.contains('open')) pushNavState('shop');
      m.classList.add('open');
    }
    renderBannerShopModal();
    fetchUsersDirectory();
  };

  window.gpCloseBannerShop = function () {
    var m = document.getElementById('tg-shop-modal');
    if (m) m.classList.remove('open');
  };

  function renderBannerShopModal() {
    var box = document.getElementById('tg-shop-inner');
    if (!box) return;

    var bal = myDiamonds();
    var owned = myOwnedBanners();
    var activeId = myActiveBannerId();
    var uname = myUsername() ? ('@' + myUsername()) : myName();
    var avHtml = myAvatar()
      ? '<img src="' + esc(myAvatar()) + '" alt="" onerror="this.remove();" />'
      : esc(initials(myName()));

    var offersHtml = EVENT_BANNERS.map(function (b) {
      var isOwned = owned.indexOf(b.id) !== -1;
      var isEquipped = activeId === b.id;
      var canAfford = bal >= b.price;

      var actionBtn = '';
      if (isEquipped) {
        actionBtn = '<button class="tg-icon-btn" onclick="window.gpEquipBanner(\'\')">Equipped \u2713 (Unequip)</button>';
      } else if (isOwned) {
        actionBtn = '<button class="tg-buy-btn equip" onclick="window.gpEquipBanner(\'' + esc(b.id) + '\')">Equip Banner</button>';
      } else {
        actionBtn = '<button class="tg-buy-btn' + (b.price >= 100 ? ' gold' : '') + '"' + (canAfford ? '' : ' disabled') + ' onclick="window.gpBuyBanner(\'' + esc(b.id) + '\')">'
          + (canAfford ? ('Unlock for ' + b.price + ' \uD83D\uDC8E') : ('Need ' + b.price + ' \uD83D\uDC8E')) + '</button>';
      }

      return ''
        + '<div class="tg-offer-card' + (b.price >= 100 ? ' mythic' : '') + '">'
        + '  <div class="tg-offer-preview-row" style="' + bannerStyleAttr(b) + '">'
        + '    <img class="tg-np-art" src="' + esc(b.file) + '" style="object-position:' + esc(b.npPos) + ';" alt="' + esc(b.name) + '" onerror="this.style.opacity=0.15;" />'
        + '    <div class="tg-np-sheen"></div>'
        + '    <div class="tg-av" style="width:44px;height:44px;border:2px solid ' + b.accent + ';position:relative;z-index:3;">' + avHtml + '</div>'
        + '    <div style="position:relative;z-index:3;min-width:0;">'
        + '      <div style="font-size:15px;font-weight:900;background:' + b.nameGrad + ';-webkit-background-clip:text;-webkit-text-fill-color:transparent;">' + esc(myName()) + '<span class="tg-star-tag">\u2721</span></div>'
        + '      <div style="font-size:11px;color:#e2e8f0;text-shadow:0 1px 4px rgba(0,0,0,0.85);">' + esc(uname) + ' &bull; Live Nameplate Preview</div>'
        + '    </div>'
        + '  </div>'
        + '  <div class="tg-offer-foot">'
        + '    <div>'
        + '      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">'
        + '        <strong style="font-size:15px;color:#fff;">' + esc(b.name) + '</strong>'
        + '        <span style="font-size:10px;font-weight:900;padding:2px 8px;border-radius:999px;background:rgba(56,189,248,0.18);color:' + b.accent + ';border:1px solid ' + b.accent + ';">' + esc(b.tier) + '</span>'
        + '        <span style="font-size:12px;font-weight:900;color:#7dd3fc;">' + b.price + ' \uD83D\uDC8E</span>'
        + '      </div>'
        + '      <div style="font-size:12px;color:#8b9bb0;margin-top:2px;">' + esc(b.subtitle) + '</div>'
        + '    </div>'
        + '    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">'
        + '      <button class="tg-icon-btn" onclick="window.gpTgOpenLightbox(\'' + esc(b.file) + '\')">\uD83D\uDD0D Full Poster</button>'
        +        actionBtn
        + '    </div>'
        + '  </div>'
        + '</div>';
    }).join('');

    box.innerHTML = ''
      + '<div class="tg-shop-head">'
      + '  <div>'
      + '    <div style="font-size:11px;font-weight:900;letter-spacing:2px;color:#93c5fd;text-transform:uppercase;">\u2721 EXCLUSIVE LIMITED EVENT</div>'
      + '    <div style="font-size:21px;font-weight:900;color:#fff;margin-top:2px;">ISRAEL EVENT BANNER SHOP</div>'
      + '    <div style="font-size:12px;color:#cbd5e1;margin-top:2px;">Earn +10 \uD83D\uDC8E whenever your partner hits "I Cummed" in chat!</div>'
      + '  </div>'
      + '  <div style="display:flex;align-items:center;gap:8px;">'
      + '    <div style="padding:7px 14px;border-radius:999px;background:#0e1621;border:1px solid #38bdf8;font-size:14px;font-weight:900;color:#7dd3fc;">\uD83D\uDC8E ' + bal + '</div>'
      + '    <button class="tg-icon-btn" onclick="window.gpCloseBannerShop()">\u2715</button>'
      + '  </div>'
      + '</div>'
      + '<div class="tg-shop-body">'
      + '  <div id="tg-shop-msg" style="font-size:12px;text-align:center;min-height:16px;color:#34d399;"></div>'
      +    offersHtml
      + '</div>';
  }

  window.gpBuyBanner = function (bannerId) {
    var b = getBannerById(bannerId);
    if (!b || !currentToken) return;
    if (!confirm('Buy ' + b.name + ' Israel Event Banner for ' + b.price + ' \uD83D\uDC8E Diamonds?')) return;

    var msgEl = document.getElementById('tg-shop-msg');
    if (msgEl) { msgEl.style.color = '#fbbf24'; msgEl.textContent = 'Unlocking banner...'; }

    window.fetch(SUPABASE_URL + '/rest/v1/rpc/buy_event_banner', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ p_banner_id: b.id, p_cost: b.price })
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) { throw new Error(t || 'Purchase failed'); });
      }
      return r.json();
    }).then(function (res) {
      if (res && res.ok === false) {
        if (msgEl) { msgEl.style.color = '#f87171'; msgEl.textContent = res.error || 'Not enough diamonds!'; }
        return;
      }
      fetchUsersDirectory().then(function () {
        renderBannerShopModal();
        var m2 = document.getElementById('tg-shop-msg');
        if (m2) { m2.style.color = '#34d399'; m2.textContent = '\u2713 ' + b.name + ' Banner unlocked & equipped!'; }
      });
    }).catch(function (err) {
      if (msgEl) { msgEl.style.color = '#f87171'; msgEl.textContent = 'Error: আগে Supabase-এ Israel Event SQL রান করো। ' + err.message; }
    });
  };

  window.gpEquipBanner = function (bannerId) {
    if (!currentToken) return;
    var val = bannerId || null;
    window.fetch(SUPABASE_URL + '/rest/v1/members?email=ilike.' + encodeURIComponent(myEmail()), {
      method: 'PATCH',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ active_banner: val })
    }).then(function (r) {
      if (r.ok) {
        if (myUserRecord) myUserRecord.active_banner = val;
        fetchUsersDirectory();
      }
    }).catch(function () {});
  };

  // ===== 9. TELEGRAM / DISCORD USER PROFILE MODAL (ALWAYS WORKS FROM CHAT HEADER!) =====
  window.gpOpenUserProfile = function (email) {
    viewingProfileEmail = (email || myEmail() || '').toLowerCase();
    var m = document.getElementById('tg-user-profile-modal');
    if (m) {
      if (!m.classList.contains('open')) pushNavState('user-profile');
      m.classList.add('open');
    }
    renderUserProfileModal();
    fetchUsersDirectory();
  };

  window.gpCloseUserProfile = function () {
    var m = document.getElementById('tg-user-profile-modal');
    if (m) m.classList.remove('open');
  };

  function renderUserProfileModal() {
    var box = document.getElementById('tg-uprof-inner');
    if (!box) return;

    var em = viewingProfileEmail || myEmail();
    var isMe = (em === myEmail());
    var u = usersByEmail[em] || (isMe ? (myUserRecord || {}) : {});

    var name = u.display_name || (isMe ? myName() : (em.split('@')[0] || 'Member'));
    var uname = u.username || (isMe ? myUsername() : '');
    var av = u.avatar_url || (isMe ? myAvatar() : '');
    var wins = u.wins || 0;
    var losses = u.losses || 0;
    var diamonds = u.diamonds || 0;
    var total = wins + losses;
    var wr = total > 0 ? Math.round((wins / total) * 100) + '%' : '0%';
    var owned = Array.isArray(u.owned_banners) ? u.owned_banners : [];
    var activeBanner = getBannerById(u.active_banner);

    var bannerHtml = activeBanner
      ? '<div class="tg-uprof-banner" style="background:' + activeBanner.c1 + ';">'
        + '  <img src="' + esc(activeBanner.file) + '" style="object-position:' + esc(activeBanner.profPos) + ';" alt="' + esc(activeBanner.name) + '" onclick="window.gpTgOpenLightbox(\'' + esc(activeBanner.file) + '\')" />'
        + '  <div class="tg-uprof-banner-fade"></div>'
        + '  <div class="tg-uprof-event-pill">\u2721 ' + esc(activeBanner.name) + ' &bull; Israel Event</div>'
        + '  <button class="tg-uprof-close" onclick="window.gpCloseUserProfile()">\u2715</button>'
        + '</div>'
      : '<div class="tg-uprof-banner">'
        + '  <div class="tg-uprof-banner-fade"></div>'
        + '  <button class="tg-uprof-close" onclick="window.gpCloseUserProfile()">\u2715</button>'
        + '</div>';

    var avInner = av
      ? '<img src="' + esc(av) + '" alt="' + esc(name) + '" onclick="window.gpTgOpenLightbox(\'' + esc(av) + '\')" onerror="this.remove();" />'
      : esc(initials(name));

    var ownedSection = '';
    if (owned.length > 0) {
      var chips = owned.map(function (bid) {
        var b = getBannerById(bid);
        if (!b) return '';
        var eq = u.active_banner === b.id;
        return '<button class="tg-icon-btn" style="border:1px solid ' + (eq ? '#34d399' : b.accent) + ';background:' + b.c1 + ';" onclick="'
          + (isMe ? ('window.gpEquipBanner(\'' + (eq ? '' : esc(b.id)) + '\')') : ('window.gpTgOpenLightbox(\'' + esc(b.file) + '\')'))
          + '">\u2721 ' + esc(b.name) + (eq ? ' \u2713' : '') + '</button>';
      }).join('');
      ownedSection = ''
        + '<div style="margin-bottom:14px;">'
        + '  <div style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#8b9bb0;margin-bottom:8px;">Israel Event Banners (' + owned.length + '/5)' + (isMe ? ' &bull; Tap to Equip' : '') + '</div>'
        + '  <div style="display:flex;flex-wrap:wrap;gap:6px;">' + chips + '</div>'
        + '</div>';
    }

    var actionRow = isMe
      ? '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">'
        + '  <button class="tg-icon-btn" style="justify-content:center;padding:10px;" onclick="window.gpEditAvatarName()">\u270F\uFE0F Edit Name / Pic</button>'
        + '  <button class="tg-icon-btn" style="justify-content:center;padding:10px;" onclick="window.gpOpenUsernameModal()">@ Change Username</button>'
        + '  <button class="tg-icon-btn shop" style="grid-column:1/-1;justify-content:center;padding:11px;" onclick="window.gpOpenBannerShop()">\uD83D\uDC8E Open Israel Event Banner Shop</button>'
        + '</div>'
      : '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">'
        + '  <button class="tg-primary-btn" style="margin:0;" onclick="window.gpCloseUserProfile(); window.gpOpenTelegram(); window.gpTgSelectChat(\'' + esc(em) + '\');">\u2708\uFE0F Message</button>'
        + '  <button class="tg-cum-btn" style="border-radius:12px;" onclick="window.gpCloseUserProfile(); window.gpTgICummedFor(\'' + esc(em) + '\');">\uD83D\uDCA6 I Cummed (+10\uD83D\uDC8E)</button>'
        + '</div>';

    var nameStyle = activeBanner
      ? ('background:' + activeBanner.nameGrad + ';-webkit-background-clip:text;-webkit-text-fill-color:transparent;')
      : 'color:#fff;';

    box.innerHTML = ''
      + bannerHtml
      + '<div class="tg-uprof-body">'
      + '  <div class="tg-uprof-av-row">'
      + '    <div class="tg-uprof-av" style="' + (activeBanner ? ('border-color:' + activeBanner.accent + ';') : '') + '">' + avInner + '</div>'
      + '    <div style="padding:5px 12px;border-radius:999px;background:#0e1621;border:1px solid #38bdf8;font-size:13px;font-weight:900;color:#7dd3fc;">\uD83D\uDC8E ' + diamonds + '</div>'
      + '  </div>'
      + '  <div style="font-size:22px;font-weight:900;' + nameStyle + '">' + esc(name) + (activeBanner ? '<span class="tg-star-tag">\u2721</span>' : '') + '</div>'
      + '  <div style="font-size:13px;font-weight:700;color:#38bdf8;margin-top:2px;">' + (uname ? ('@' + esc(uname)) : 'No @username yet') + '</div>'
      + '  <div class="tg-uprof-stats">'
      + '    <div class="tg-ustat"><b style="color:#7dd3fc;">' + diamonds + '</b><span>Diamonds</span></div>'
      + '    <div class="tg-ustat"><b style="color:#34d399;">' + wins + '</b><span>Wins</span></div>'
      + '    <div class="tg-ustat"><b style="color:#f87171;">' + losses + '</b><span>Losses</span></div>'
      + '    <div class="tg-ustat"><b style="color:#f472b6;">' + wr + '</b><span>Win Rate</span></div>'
      + '  </div>'
      +    ownedSection
      +    actionRow
      + '</div>';
  }

  window.gpEditAvatarName = function () {
    window.gpCloseUserProfile();
    if (typeof window.gpOpenProfile === 'function') {
      window.gpOpenProfile(myEmail());
    }
  };

  window.gpTgICummedFor = function (email) {
    activePartnerEmail = (email || '').toLowerCase();
    window.gpTgICummed();
  };

  // ===== 10. HOME HUB CONTROLS =====
  function refreshHomeUserUI() {
    var name = myName();
    var uname = myUsername();
    var av = myAvatar();
    var bal = myDiamonds();
    var activeBanner = getBannerById(myActiveBannerId());

    var avEl = document.getElementById('gp-home-av');
    var nEl = document.getElementById('gp-home-name');
    var uEl = document.getElementById('gp-home-uname');
    var pWrap = document.getElementById('gp-uname-prompt-wrap');
    var tgLbl = document.getElementById('tg-my-uname-lbl');
    var dHome = document.getElementById('gp-home-diamonds');
    var dSide = document.getElementById('tg-side-diamonds');
    var pill = document.getElementById('gp-home-user-pill');

    if (avEl) {
      avEl.innerHTML = av
        ? '<img src="' + esc(av) + '" alt="' + esc(name) + '" onerror="this.remove();" />'
        : esc(initials(name));
    }
    if (nEl) nEl.textContent = name + (activeBanner ? ' \u2721' : '');
    if (uEl) uEl.textContent = uname ? ('@' + uname) : 'Set @username';
    if (pWrap) pWrap.style.display = uname ? 'none' : 'block';
    if (tgLbl) tgLbl.textContent = uname ? ('@' + uname) : 'Not set (tap Change @)';
    if (dHome) dHome.textContent = String(bal);
    if (dSide) dSide.textContent = String(bal);
    if (pill) {
      pill.style.borderColor = activeBanner ? activeBanner.accent : 'rgba(255,255,255,0.22)';
    }
  }

  function showHomeHub() {
    homeActive = true;
    battleModeActive = false;
    tgActive = false;

    try {
      if (!window.history.state || !window.history.state.gpApp) {
        window.history.replaceState({ gpApp: true, view: 'home', ts: Date.now() }, '');
      }
    } catch (e) {}

    var home = document.getElementById('gp-home-shell');
    var tg = document.getElementById('tg-shell');
    var scChat = document.getElementById('screen-chat');
    var scBook = document.getElementById('screen-notebook');
    var scName = document.getElementById('screen-name');
    var scLogin = document.getElementById('screen-login');

    if (scChat) scChat.style.display = 'none';
    if (scBook) scBook.style.display = 'none';
    if (scName) scName.style.display = 'none';
    if (scLogin) scLogin.style.display = 'none';
    if (tg) tg.classList.remove('active');
    if (home) home.classList.add('active');

    updateClockWidget();
    if (!clockTimer) clockTimer = setInterval(updateClockWidget, 1000);

    refreshHomeUserUI();
    fetchUsersDirectory();
    startDmPolling();
  }

  window.gpToggleCleanBg = function () {
    cleanWallpaperMode = !cleanWallpaperMode;
    var h = document.getElementById('gp-home-shell');
    var b = document.getElementById('gp-clean-bg-btn');
    if (h) h.classList.toggle('clean-bg', cleanWallpaperMode);
    if (b) b.textContent = cleanWallpaperMode ? '\uD83D\uDD19 UI' : '\uD83D\uDC41\uFE0F';
  };

  window.gpLaunchFFA = function () {
    if (typeof window.gpOpenFFA === 'function') window.gpOpenFFA();
  };

  window.gpLaunchKorean = function () {
    if (typeof window.gpOpenKorean === 'function') window.gpOpenKorean();
  };

  window.gpOpenBattleMode = function () {
    if (!battleModeActive) pushNavState('battle');
    battleModeActive = true;
    var home = document.getElementById('gp-home-shell');
    var scChat = document.getElementById('screen-chat');
    if (home) home.classList.remove('active');
    if (scChat) scChat.style.display = 'flex';
  };

  window.gpCloseBattleMode = function () {
    battleModeActive = false;
    showHomeHub();
  };

  // ===== 11. TELEGRAM DM POLLING, SIDEBAR & ACTIVE CHAT =====
  function showTgWarn(msg) {
    var el = document.getElementById('tg-warn-bar');
    if (!el) return;
    if (!msg) { el.style.display = 'none'; return; }
    el.textContent = msg;
    el.style.display = 'block';
  }

  function fetchAllMyDMs() {
    var me = myEmail();
    if (!me || !currentToken) return Promise.resolve();
    var q = 'or=(sender_email.ilike.' + encodeURIComponent(me) + ',receiver_email.ilike.' + encodeURIComponent(me) + ')';
    return window.fetch(SUPABASE_URL + '/rest/v1/direct_messages?' + q + '&select=*&order=created_at.asc&limit=400', {
      headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + currentToken }
    }).then(function (r) {
      if (!r.ok) {
        if (tgActive) showTgWarn('Direct Messages table not ready. Run the SQL query in Supabase SQL Editor.');
        return null;
      }
      showTgWarn('');
      return r.json();
    }).then(function (rows) {
      if (!Array.isArray(rows)) return;
      allDMs = rows;
      handleIncomingNotifications(rows);
      updateUnreadBadge();
      if (tgActive) {
        renderTgSidebar();
        if (activePartnerEmail) renderActiveChat(false);
      }
    }).catch(function () {});
  }

  function startDmPolling() {
    fetchAllMyDMs();
    if (lastDmPollTimer) clearInterval(lastDmPollTimer);
    var tickCount = 0;
    lastDmPollTimer = setInterval(function () {
      if (tgActive || homeActive) {
        fetchAllMyDMs();
        tickCount++;
        // Also refresh diamond balances & equipped banners every 10s
        if (tickCount % 4 === 0) fetchUsersDirectory();
      }
    }, 2500);
  }

  function stopDmPolling() {
    if (lastDmPollTimer) { clearInterval(lastDmPollTimer); lastDmPollTimer = null; }
  }

  function updateUnreadBadge() {
    var me = myEmail();
    var unread = 0;
    for (var i = 0; i < allDMs.length; i++) {
      var m = allDMs[i];
      if ((m.receiver_email || '').toLowerCase() === me && !m.is_read) unread++;
    }
    var badge = document.getElementById('gp-home-unread');
    if (badge) {
      badge.textContent = unread > 99 ? '99+' : String(unread);
      badge.style.display = unread > 0 ? 'inline-flex' : 'none';
    }
    try {
      document.title = unread > 0 ? ('(' + unread + ') New Message \u2022 GoonPigs') : 'GoonPigs';
    } catch (e) {}
  }

  function markConversationRead(partnerEmail) {
    var me = myEmail();
    if (!me || !partnerEmail || !currentToken) return;
    var hasUnread = false;
    for (var i = 0; i < allDMs.length; i++) {
      var m = allDMs[i];
      if ((m.sender_email || '').toLowerCase() === partnerEmail && (m.receiver_email || '').toLowerCase() === me && !m.is_read) {
        m.is_read = true;
        hasUnread = true;
      }
    }
    if (!hasUnread) return;
    updateUnreadBadge();
    renderTgSidebar();

    window.fetch(SUPABASE_URL + '/rest/v1/direct_messages?sender_email=ilike.' + encodeURIComponent(partnerEmail) + '&receiver_email=ilike.' + encodeURIComponent(me) + '&is_read=eq.false', {
      method: 'PATCH',
      headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + currentToken, 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_read: true })
    }).catch(function () {});
  }

  window.gpOpenTelegram = function () {
    if (!tgActive) pushNavState('tg');
    tgActive = true;
    var tg = document.getElementById('tg-shell');
    if (tg) tg.classList.add('active');
    refreshHomeUserUI();
    fetchUsersDirectory();
    fetchAllMyDMs();
    if (!myUsername()) {
      setTimeout(function () { window.gpOpenUsernameModal(); }, 250);
    }
  };

  window.gpCloseTelegram = function () {
    tgActive = false;
    closeReactionPicker();
    window.gpTgCancelReply();
    var tg = document.getElementById('tg-shell');
    if (tg) {
      tg.classList.remove('active');
      tg.classList.remove('tg-mobile-chat');
    }
    window.gpTgClearAttach();
  };

  window.gpTgSearch = function (val) {
    searchQuery = (val || '').trim();
    renderTgSidebar();
  };

  function getPartnerInfo(email) {
    var em = (email || '').toLowerCase();
    var u = usersByEmail[em];
    if (u) {
      return {
        email: em,
        name: u.display_name || em.split('@')[0],
        username: u.username || '',
        avatar: u.avatar_url || '',
        banner: getBannerById(u.active_banner)
      };
    }
    return { email: em, name: em.split('@')[0] || 'User', username: '', avatar: '', banner: null };
  }

  function buildSidebarRowHtml(opts) {
    var em = opts.email;
    var name = opts.name;
    var av = opts.avatar;
    var preview = opts.preview;
    var timeStr = opts.timeStr || '';
    var unread = opts.unread || 0;
    var banner = opts.banner || null;
    var selected = (activePartnerEmail === em);

    var avHtml = av
      ? '<img src="' + esc(av) + '" alt="" onerror="this.remove();" />'
      : esc(initials(name));

    var bannerBg = banner
      ? '<img class="tg-np-art" src="' + esc(banner.file) + '" style="object-position:' + esc(banner.npPos) + ';" alt="" onerror="this.remove();" /><div class="tg-np-sheen"></div>'
      : '';

    return ''
      + '<div class="tg-chat-item' + (banner ? ' has-banner' : '') + (selected ? ' selected' : '') + '" style="' + bannerStyleAttr(banner) + '" onclick="window.gpTgSelectChat(\'' + esc(em) + '\')">'
      +    bannerBg
      + '  <div class="tg-av">' + avHtml + '</div>'
      + '  <div class="tg-item-main">'
      + '    <div class="tg-item-top">'
      + '      <div class="tg-item-name">' + esc(name) + (banner ? '<span class="tg-star-tag">\u2721</span>' : '') + '</div>'
      + (timeStr ? ('<div class="tg-item-time">' + esc(timeStr) + '</div>') : '')
      + '    </div>'
      + '    <div class="tg-item-bot">'
      + '      <div class="tg-item-prev"' + (opts.bluePrev ? ' style="color:#38bdf8;"' : '') + '>' + esc(preview) + '</div>'
      + (unread > 0 ? '<span class="tg-badge">' + unread + '</span>' : '')
      + '    </div>'
      + '  </div>'
      + '</div>';
  }

  function renderTgSidebar() {
    var listEl = document.getElementById('tg-list');
    if (!listEl) return;
    var me = myEmail();

    if (searchQuery) {
      var qClean = searchQuery.toLowerCase().replace(/^@+/, '');
      var matches = allUsers.filter(function (u) {
        var em = (u.email || '').toLowerCase();
        if (em === me) return false;
        var un = (u.username || '').toLowerCase();
        var dn = (u.display_name || '').toLowerCase();
        return un.indexOf(qClean) !== -1 || dn.indexOf(qClean) !== -1;
      });

      if (matches.length === 0) {
        listEl.innerHTML = '<div class="tg-sec-hdr">Global Search</div>'
          + '<div style="padding:22px 16px;text-align:center;color:#7f91a4;font-size:13px;">No user found matching <strong>@' + esc(qClean) + '</strong></div>';
        return;
      }

      listEl.innerHTML = '<div class="tg-sec-hdr">Search Results (' + matches.length + ')</div>'
        + matches.map(function (u) {
            return buildSidebarRowHtml({
              email: (u.email || '').toLowerCase(),
              name: u.display_name || 'Member',
              avatar: u.avatar_url || '',
              preview: u.username ? ('@' + u.username) : 'Tap to message',
              bluePrev: !u.active_banner,
              banner: getBannerById(u.active_banner)
            });
          }).join('');
      return;
    }

    var convMap = {};
    for (var i = 0; i < allDMs.length; i++) {
      var m = allDMs[i];
      var sEm = (m.sender_email || '').toLowerCase();
      var rEm = (m.receiver_email || '').toLowerCase();
      var other = (sEm === me) ? rEm : sEm;
      if (!other || other === me) continue;

      if (!convMap[other]) convMap[other] = { email: other, lastMsg: m, unread: 0 };
      else convMap[other].lastMsg = m;
      if (rEm === me && !m.is_read) convMap[other].unread++;
    }

    var convs = Object.keys(convMap).map(function (k) { return convMap[k]; });
    convs.sort(function (a, b) {
      return new Date(b.lastMsg.created_at).getTime() - new Date(a.lastMsg.created_at).getTime();
    });

    var html = '';
    if (convs.length > 0) {
      html += '<div class="tg-sec-hdr">Chats</div>';
      html += convs.map(function (c) {
        var p = getPartnerInfo(c.email);
        var lm = c.lastMsg;
        var prefix = (lm.sender_email || '').toLowerCase() === me ? 'You: ' : '';
        var preview = lm.msg_type === 'diamond_award'
          ? ('\uD83D\uDC8E +10 Diamonds!')
          : (lm.msg_type === 'image'
              ? (prefix + '\uD83D\uDCF7 Photo' + (lm.content ? ' — ' + lm.content : ''))
              : (lm.msg_type === 'video'
                  ? (prefix + '\uD83C\uDFAC Video' + (lm.content ? ' — ' + lm.content : ''))
                  : (prefix + (lm.content || ''))));

        return buildSidebarRowHtml({
          email: c.email,
          name: p.name,
          avatar: p.avatar,
          preview: preview,
          timeStr: formatShortTime(lm.created_at),
          unread: c.unread,
          banner: p.banner
        });
      }).join('');
    }

    var others = allUsers.filter(function (u) {
      var em = (u.email || '').toLowerCase();
      return em && em !== me && !convMap[em];
    });
    if (others.length > 0) {
      html += '<div class="tg-sec-hdr">People (' + others.length + ')</div>';
      html += others.map(function (u) {
        return buildSidebarRowHtml({
          email: (u.email || '').toLowerCase(),
          name: u.display_name || 'Member',
          avatar: u.avatar_url || '',
          preview: u.username ? ('@' + u.username) : 'Tap to message',
          bluePrev: !u.active_banner,
          banner: getBannerById(u.active_banner)
        });
      }).join('');
    }

    if (!html) {
      html = '<div style="padding:28px 16px;text-align:center;color:#7f91a4;font-size:13px;">Search a friend\'s @username above to start a private chat!</div>';
    }
    listEl.innerHTML = html;
  }

  function updatePartnerChatHeader() {
    if (!activePartnerEmail) return;
    var p = getPartnerInfo(activePartnerEmail);
    var head = document.getElementById('tg-chat-head');
    var avEl = document.getElementById('tg-p-av');
    var nEl = document.getElementById('tg-p-name');
    var hEl = document.getElementById('tg-p-handle');

    if (head) {
      // Remove previous banner img if any
      var oldArt = head.querySelector('.tg-np-art');
      if (oldArt) oldArt.remove();
      var oldSh = head.querySelector('.tg-np-sheen');
      if (oldSh) oldSh.remove();

      if (p.banner) {
        head.classList.add('has-banner');
        head.style.cssText = bannerStyleAttr(p.banner);
        var img = document.createElement('img');
        img.className = 'tg-np-art';
        img.src = p.banner.file;
        img.style.objectPosition = p.banner.npPos;
        img.style.opacity = '0.68';
        head.insertBefore(img, head.firstChild);
      } else {
        head.classList.remove('has-banner');
        head.style.cssText = '';
      }
    }

    if (avEl) {
      avEl.style.border = p.banner ? ('2px solid ' + p.banner.accent) : '2px solid rgba(255,255,255,0.22)';
      avEl.innerHTML = p.avatar
        ? '<img src="' + esc(p.avatar) + '" alt="" onerror="this.remove();" />'
        : esc(initials(p.name));
    }
    if (nEl) {
      nEl.innerHTML = esc(p.name) + (p.banner ? '<span class="tg-star-tag">\u2721</span>' : '');
    }
    if (hEl) {
      hEl.textContent = (p.username ? ('@' + p.username) : 'Direct Message') + ' \u2022 Tap for profile';
    }
  }

  window.gpTgSelectChat = function (partnerEmail) {
    var shell = document.getElementById('tg-shell');
    var wasInMobileChat = shell && shell.classList.contains('tg-mobile-chat');
    if (!wasInMobileChat) pushNavState('tg-chat');

    activePartnerEmail = (partnerEmail || '').toLowerCase();
    renderedMsgSig = '';
    closeReactionPicker();
    window.gpTgCancelReply();

    var emptyP = document.getElementById('tg-empty-pane');
    var actP = document.getElementById('tg-active-pane');
    if (shell) shell.classList.add('tg-mobile-chat');
    if (emptyP) emptyP.style.display = 'none';
    if (actP) actP.style.display = 'flex';

    if (searchQuery) {
      searchQuery = '';
      var sInp = document.getElementById('tg-search');
      if (sInp) sInp.value = '';
    }

    updatePartnerChatHeader();
    renderTgSidebar();
    renderActiveChat(true);
    markConversationRead(activePartnerEmail);

    var inp = document.getElementById('tg-msg-input');
    if (inp) inp.focus();
  };

  window.gpTgMobileBack = function () {
    closeReactionPicker();
    window.gpTgCancelReply();
    var shell = document.getElementById('tg-shell');
    if (shell) shell.classList.remove('tg-mobile-chat');
    activePartnerEmail = '';
    renderedMsgSig = '';
    renderTgSidebar();
  };

  window.gpTgViewPartnerProfile = function () {
    if (activePartnerEmail) {
      window.gpOpenUserProfile(activePartnerEmail);
    }
  };

  // ===== 12. REPLY & 120-EMOJI REACTIONS ENGINE =====
  function findMessageById(msgId) {
    for (var i = 0; i < allDMs.length; i++) {
      if (String(allDMs[i].id) === String(msgId)) return allDMs[i];
    }
    return null;
  }

  function closeReactionPicker() {
    openReactPickerId = null;
    var bp = document.getElementById('tg-emoji-backdrop');
    if (bp) bp.classList.remove('open');
  }

  window.gpTgCloseEmojiSheet = function () {
    closeReactionPicker();
  };

  window.gpTgToggleReactPicker = function (msgId, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    openReactPickerId = msgId;

    var m = findMessageById(msgId);
    var reactions = (m && m.reactions && typeof m.reactions === 'object') ? m.reactions : {};
    var me = myEmail();

    var grid = document.getElementById('tg-emoji-grid');
    if (grid) {
      var html = '';
      for (var i = 0; i < ALL_EMOJIS.length; i++) {
        var emj = ALL_EMOJIS[i];
        var list = Array.isArray(reactions[emj]) ? reactions[emj] : [];
        var picked = list.indexOf(me) !== -1;
        html += '<button class="tg-emoji-opt' + (picked ? ' picked' : '') + '" onclick="window.gpTgReactByIndex(' + msgId + ',' + i + ',event)">' + emj + '</button>';
      }
      grid.innerHTML = html;
    }

    var bp = document.getElementById('tg-emoji-backdrop');
    if (bp) {
      if (!bp.classList.contains('open')) pushNavState('emoji-picker');
      bp.classList.add('open');
    }
  };

  window.gpTgReactByIndex = function (msgId, emojiIdx, ev) {
    var emj = ALL_EMOJIS[emojiIdx];
    if (!emj) return;
    window.gpTgReact(msgId, emj, ev);
  };

  window.gpTgReactEncoded = function (msgId, encodedEmoji, ev) {
    try {
      window.gpTgReact(msgId, decodeURIComponent(encodedEmoji), ev);
    } catch (e) {}
  };

  window.gpTgReact = function (msgId, emoji, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    closeReactionPicker();

    var m = findMessageById(msgId);
    if (!m || !currentToken) return;

    var me = myEmail();
    var currentReacts = (m.reactions && typeof m.reactions === 'object' && !Array.isArray(m.reactions))
      ? JSON.parse(JSON.stringify(m.reactions))
      : {};

    var arr = Array.isArray(currentReacts[emoji]) ? currentReacts[emoji].slice() : [];
    var idx = arr.indexOf(me);
    if (idx !== -1) {
      arr.splice(idx, 1);
      if (arr.length === 0) delete currentReacts[emoji];
      else currentReacts[emoji] = arr;
    } else {
      arr.push(me);
      currentReacts[emoji] = arr;
    }

    m.reactions = currentReacts;
    renderedMsgSig = '';
    renderActiveChat(false);

    window.fetch(SUPABASE_URL + '/rest/v1/direct_messages?id=eq.' + encodeURIComponent(msgId), {
      method: 'PATCH',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ reactions: currentReacts })
    }).then(function (res) {
      if (!res.ok) {
        showTgWarn('Reaction save failed (' + res.status + '): আগে Supabase-এ SQL কোডটা রান করো।');
      }
    }).catch(function () {});
  };

  window.gpTgStartReply = function (msgId, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    closeReactionPicker();
    var m = findMessageById(msgId);
    if (!m) return;

    var me = myEmail();
    var senderEm = (m.sender_email || '').toLowerCase();
    var senderName = (senderEm === me) ? myName() : getPartnerInfo(senderEm).name;
    var snippet = msgSnippet(m);

    replyTarget = {
      id: m.id,
      sender_name: senderName,
      snippet: snippet,
      msg_type: m.msg_type || 'text'
    };

    var bar = document.getElementById('tg-reply-bar');
    var nEl = document.getElementById('tg-rb-name');
    var tEl = document.getElementById('tg-rb-text');
    if (nEl) nEl.textContent = 'Replying to ' + senderName;
    if (tEl) tEl.textContent = snippet;
    if (bar) bar.classList.add('show');

    var inp = document.getElementById('tg-msg-input');
    if (inp) inp.focus();
  };

  window.gpTgCancelReply = function () {
    replyTarget = null;
    var bar = document.getElementById('tg-reply-bar');
    if (bar) bar.classList.remove('show');
  };

  window.gpTgJumpToMsg = function (targetId, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    var el = document.getElementById('tg-msg-' + targetId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.remove('flash-hit');
    void el.offsetWidth;
    el.classList.add('flash-hit');
  };

  function buildReactionsHtml(m) {
    var reacts = (m && m.reactions && typeof m.reactions === 'object' && !Array.isArray(m.reactions)) ? m.reactions : null;
    if (!reacts) return '';
    var keys = Object.keys(reacts);
    if (keys.length === 0) return '';

    var me = myEmail();
    var chips = '';
    for (var i = 0; i < keys.length; i++) {
      var emj = keys[i];
      var users = Array.isArray(reacts[emj]) ? reacts[emj] : [];
      if (users.length === 0) continue;
      var isMine = users.indexOf(me) !== -1;
      chips += '<button class="tg-react-chip' + (isMine ? ' mine' : '') + '" onclick="window.gpTgReactEncoded(' + m.id + ', \'' + encodeURIComponent(emj) + '\', event)">'
        + esc(emj) + (users.length > 1 ? ' <span>' + users.length + '</span>' : '')
        + '</button>';
    }
    return chips ? ('<div class="tg-react-list">' + chips + '</div>') : '';
  }

  function renderActiveChat(forceScroll) {
    var box = document.getElementById('tg-messages');
    if (!box || !activePartnerEmail) return;

    var me = myEmail();
    var thread = allDMs.filter(function (m) {
      var s = (m.sender_email || '').toLowerCase();
      var r = (m.receiver_email || '').toLowerCase();
      return (s === me && r === activePartnerEmail) || (s === activePartnerEmail && r === me);
    });

    var sigParts = [activePartnerEmail, thread.length];
    for (var k = 0; k < thread.length; k++) {
      var tm = thread[k];
      var rSig = (tm.reactions && typeof tm.reactions === 'object') ? JSON.stringify(tm.reactions) : '';
      sigParts.push(tm.id + ':' + (tm.is_read ? 1 : 0) + ':' + rSig);
    }
    var sig = sigParts.join('|');
    if (!forceScroll && sig === renderedMsgSig) return;
    renderedMsgSig = sig;

    var nearBottom = (box.scrollHeight - box.scrollTop - box.clientHeight) < 110;

    if (thread.length === 0) {
      box.innerHTML = '<div style="margin:auto;text-align:center;color:#7f91a4;font-size:13px;padding:18px 24px;background:rgba(23,33,43,0.75);border-radius:16px;">No messages yet. Say hi or send a photo/video!</div>';
      return;
    }

    var html = '';
    var lastDay = '';
    var urlsToResolve = [];
    for (var i = 0; i < thread.length; i++) {
      var m = thread[i];
      var dayLabel = formatDayHeader(m.created_at);
      if (dayLabel !== lastDay) {
        lastDay = dayLabel;
        html += '<div class="tg-date-sep">' + esc(dayLabel) + '</div>';
      }

      if (m.msg_type === 'diamond_award') {
        html += ''
          + '<div id="tg-msg-' + m.id + '" class="tg-diamond-event">'
          + '  <div style="font-size:11px;font-weight:900;letter-spacing:1.4px;color:#7dd3fc;text-transform:uppercase;">\uD83D\uDC8E +10 DIAMONDS AWARDED</div>'
          + '  <div style="font-size:13px;font-weight:700;color:#fff;margin-top:3px;">' + esc(m.content) + '</div>'
          + '  <div style="font-size:10px;color:#9eb3c7;margin-top:3px;">' + esc(formatShortTime(m.created_at)) + '</div>'
          + '</div>';
        continue;
      }

      var isOut = (m.sender_email || '').toLowerCase() === me;
      var ticks = isOut
        ? (m.is_read ? '<span style="color:#5eb5f7;">\u2713\u2713</span>' : '<span>\u2713</span>')
        : '';

      var replyQuoteHtml = '';
      if (m.reply_to_id || m.reply_to_text) {
        replyQuoteHtml = ''
          + '<div class="tg-reply-quote" onclick="window.gpTgJumpToMsg(' + (m.reply_to_id || 0) + ', event)">'
          + '  <div class="tg-rq-name">' + esc(m.reply_to_sender || 'Message') + '</div>'
          + '  <div class="tg-rq-text">' + esc(m.reply_to_text || '') + '</div>'
          + '</div>';
      }

      var bodyHtml = '';
      var isMedia = (m.msg_type === 'image' || m.msg_type === 'video') && m.media_url;
      if (m.msg_type === 'image' && m.media_url) {
        bodyHtml += '<img class="tg-media-img" src="' + esc(m.media_url) + '" alt="Photo" loading="lazy" onclick="window.gpTgOpenLightbox(\'' + esc(m.media_url) + '\')" />';
        if (m.content) bodyHtml += '<div class="tg-caption">' + linkifyText(m.content) + '</div>';
      } else if (m.msg_type === 'video' && m.media_url) {
        bodyHtml += '<video class="tg-media-vid" src="' + esc(m.media_url) + '" controls playsinline preload="metadata"></video>';
        if (m.content) bodyHtml += '<div class="tg-caption">' + linkifyText(m.content) + '</div>';
      } else {
        bodyHtml += linkifyText(m.content || '');
        var firstUrl = extractFirstUrl(m.content || '');
        if (firstUrl) {
          var cached = linkPreviewCache[firstUrl];
          if (cached && cached.status === 'done' && cached.html) {
            bodyHtml += '<div class="tg-embed-slot" data-url="' + esc(firstUrl) + '">' + cached.html + '</div>';
          } else if (!cached || cached.status === 'loading') {
            bodyHtml += '<div class="tg-embed-slot" data-url="' + esc(firstUrl) + '"><div class="tg-embed-loading">Loading preview...</div></div>';
            urlsToResolve.push(firstUrl);
          }
        }
      }

      var actionsHtml = ''
        + '<div class="tg-msg-actions">'
        + '  <button class="tg-act-btn" title="React" onclick="window.gpTgToggleReactPicker(' + m.id + ', event)">\uD83D\uDE0A</button>'
        + '  <button class="tg-act-btn" title="Reply" onclick="window.gpTgStartReply(' + m.id + ', event)">\u21A9</button>'
        + '</div>';

      var bubbleBlock = ''
        + '<div class="tg-msg">'
        + '  <div class="tg-bubble' + (isMedia ? ' media-pad' : '') + '" ondblclick="window.gpTgStartReply(' + m.id + ', event)">'
        +      replyQuoteHtml
        +      bodyHtml
        + '    <div class="tg-msg-foot"><span>' + esc(formatShortTime(m.created_at)) + '</span> ' + ticks + '</div>'
        + '  </div>'
        +    buildReactionsHtml(m)
        + '</div>';

      html += '<div id="tg-msg-' + m.id + '" class="tg-msg-row ' + (isOut ? 'out' : 'in') + '">'
        + (isOut ? (actionsHtml + bubbleBlock) : (bubbleBlock + actionsHtml))
        + '</div>';
    }

    box.innerHTML = html;
    if (forceScroll || nearBottom) {
      box.scrollTop = box.scrollHeight;
    }

    for (var ui = 0; ui < urlsToResolve.length; ui++) {
      resolveLinkPreview(urlsToResolve[ui]);
    }

    markConversationRead(activePartnerEmail);
  }

  // ===== 13. PHOTO & VIDEO ATTACHMENTS + SENDING =====
  function stageAttachment(file) {
    if (!file) return;
    var isImg = file.type && file.type.indexOf('image/') === 0;
    var isVid = file.type && file.type.indexOf('video/') === 0;
    if (!isImg && !isVid) {
      showTgWarn('শুধুমাত্র ছবি বা ভিডিও পাঠানো যাবে।');
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      showTgWarn('ফাইলটি 50MB-এর চেয়ে বড়! সর্বোচ্চ 50MB পর্যন্ত ভিডিও পাঠানো যাবে।');
      return;
    }
    showTgWarn('');
    window.gpTgClearAttach();

    pendingFile = file;
    pendingPreviewUrl = URL.createObjectURL(file);

    var tray = document.getElementById('tg-preview-tray');
    var thumb = document.getElementById('tg-prev-thumb');
    var nameEl = document.getElementById('tg-prev-name');
    var subEl = document.getElementById('tg-prev-sub');
    var inp = document.getElementById('tg-msg-input');

    if (thumb) {
      thumb.innerHTML = isVid
        ? '<video src="' + pendingPreviewUrl + '" muted playsinline></video>'
        : '<img src="' + pendingPreviewUrl + '" alt="Preview" />';
    }
    var mb = (file.size / (1024 * 1024)).toFixed(2);
    if (nameEl) nameEl.textContent = file.name || (isVid ? 'Video' : 'Photo');
    if (subEl) subEl.textContent = (isVid ? 'Video' : 'Photo') + ' \u2022 ' + mb + ' MB \u2022 Add caption or press Send';
    if (tray) tray.classList.add('show');
    if (inp) { inp.placeholder = 'Add a caption (optional)...'; inp.focus(); }
  }

  window.gpTgClearAttach = function () {
    pendingFile = null;
    if (pendingPreviewUrl) {
      try { URL.revokeObjectURL(pendingPreviewUrl); } catch (e) {}
      pendingPreviewUrl = '';
    }
    var tray = document.getElementById('tg-preview-tray');
    var track = document.getElementById('tg-up-track');
    var inp = document.getElementById('tg-msg-input');
    if (tray) tray.classList.remove('show');
    if (track) track.style.display = 'none';
    if (inp) inp.placeholder = 'Write a message...';
  };

  window.gpTgPickMedia = function () {
    var inp = document.getElementById('tg-file-input');
    if (inp) inp.click();
  };

  window.gpTgDrag = function (e, over) {
    if (!activePartnerEmail) return;
    e.preventDefault();
    var m = document.getElementById('tg-main');
    if (m) m.classList.toggle('dragover', !!over);
  };

  window.gpTgDrop = function (e) {
    if (!activePartnerEmail) return;
    e.preventDefault();
    var m = document.getElementById('tg-main');
    if (m) m.classList.remove('dragover');
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      stageAttachment(e.dataTransfer.files[0]);
    }
  };

  window.addEventListener('paste', function (e) {
    if (!tgActive || !activePartnerEmail || isSendingDm) return;
    var items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (var i = 0; i < items.length; i++) {
      if (items[i].type && (items[i].type.indexOf('image/') === 0 || items[i].type.indexOf('video/') === 0)) {
        var f = items[i].getAsFile();
        if (f) {
          e.preventDefault();
          stageAttachment(f);
          return;
        }
      }
    }
  });

  function compressDmImage(file) {
    return new Promise(function (resolve) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0 || file.type === 'image/gif') {
        resolve({ blob: file, ext: (file.name.split('.').pop() || 'mp4').toLowerCase(), mime: file.type || 'application/octet-stream' });
        return;
      }
      var img = new Image();
      var u = URL.createObjectURL(file);
      img.onload = function () {
        URL.revokeObjectURL(u);
        var maxSide = 1280;
        var w = img.width, h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w > h) { h = Math.round(h * maxSide / w); w = maxSide; }
          else { w = Math.round(w * maxSide / h); h = maxSide; }
        }
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        c.toBlob(function (b) {
          if (b && b.size < file.size) resolve({ blob: b, ext: 'webp', mime: 'image/webp' });
          else resolve({ blob: file, ext: (file.name.split('.').pop() || 'jpg').toLowerCase(), mime: file.type });
        }, 'image/webp', 0.84);
      };
      img.onerror = function () {
        URL.revokeObjectURL(u);
        resolve({ blob: file, ext: 'jpg', mime: file.type || 'image/jpeg' });
      };
      img.src = u;
    });
  }

  function uploadDmMedia(file) {
    var isVid = file.type && file.type.indexOf('video/') === 0;
    var track = document.getElementById('tg-up-track');
    var fill = document.getElementById('tg-up-fill');
    var sub = document.getElementById('tg-prev-sub');
    if (track) track.style.display = 'block';
    if (fill) fill.style.width = '8%';
    if (sub) sub.textContent = isVid ? 'Uploading video...' : 'Optimizing photo...';

    return compressDmImage(file).then(function (prep) {
      return new Promise(function (resolve, reject) {
        var safeExt = prep.ext.replace(/[^a-z0-9]/g, '') || (isVid ? 'mp4' : 'webp');
        var path = 'dm_' + Date.now() + '_' + Math.floor(Math.random() * 9999) + '.' + safeExt;
        var xhr = new XMLHttpRequest();
        xhr.open('POST', SUPABASE_URL + '/storage/v1/object/dm-media/' + path, true);
        xhr.setRequestHeader('apikey', SUPABASE_KEY);
        xhr.setRequestHeader('Authorization', 'Bearer ' + currentToken);
        xhr.setRequestHeader('Content-Type', prep.mime);
        xhr.setRequestHeader('x-upsert', 'true');

        xhr.upload.onprogress = function (e) {
          if (e.lengthComputable) {
            var pct = Math.min(98, Math.round((e.loaded / e.total) * 100));
            if (fill) fill.style.width = pct + '%';
            if (sub) sub.textContent = 'Uploading... ' + pct + '%';
          }
        };
        xhr.onload = function () {
          if (xhr.status >= 200 && xhr.status < 300) {
            if (fill) fill.style.width = '100%';
            resolve({
              url: SUPABASE_URL + '/storage/v1/object/public/dm-media/' + path,
              type: isVid ? 'video' : 'image'
            });
          } else {
            reject(new Error('Upload failed (' + xhr.status + ')'));
          }
        };
        xhr.onerror = function () { reject(new Error('Network error while uploading media.')); };
        xhr.send(prep.blob);
      });
    });
  }

  window.gpTgSend = function () {
    if (isSendingDm || !activePartnerEmail) return;
    var inp = document.getElementById('tg-msg-input');
    var btn = document.getElementById('tg-send-btn');
    var text = (inp && inp.value ? inp.value : '').trim();
    var fileToSend = pendingFile;
    var activeReply = replyTarget;

    if (!text && !fileToSend) return;

    isSendingDm = true;
    if (btn) btn.disabled = true;
    showTgWarn('');

    var mediaStep = fileToSend
      ? uploadDmMedia(fileToSend)
      : Promise.resolve({ url: null, type: 'text' });

    mediaStep.then(function (media) {
      var payload = {
        sender_email: myEmail(),
        receiver_email: activePartnerEmail,
        content: text,
        msg_type: media.type,
        media_url: media.url
      };
      if (activeReply) {
        payload.reply_to_id = activeReply.id;
        payload.reply_to_sender = activeReply.sender_name;
        payload.reply_to_text = activeReply.snippet;
        payload.reply_to_type = activeReply.msg_type;
      }

      return window.fetch(SUPABASE_URL + '/rest/v1/direct_messages', {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + currentToken,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
    }).then(function (res) {
      isSendingDm = false;
      if (btn) btn.disabled = false;
      if (!res.ok) {
        return res.text().then(function (t) { showTgWarn('Could not send (' + res.status + '): ' + t); });
      }
      if (inp) inp.value = '';
      window.gpTgClearAttach();
      window.gpTgCancelReply();
      fetchAllMyDMs().then(function () { renderActiveChat(true); });
      if (inp) inp.focus();
    }).catch(function (err) {
      isSendingDm = false;
      if (btn) btn.disabled = false;
      showTgWarn(err.message || 'Failed to send message.');
    });
  };

  window.gpTgOpenLightbox = function (url) {
    var lb = document.getElementById('tg-lightbox');
    var img = document.getElementById('tg-lb-img');
    var dl = document.getElementById('tg-lb-dl');
    if (img) img.src = url;
    if (dl) dl.href = url;
    if (lb) {
      if (!lb.classList.contains('open')) pushNavState('lightbox');
      lb.classList.add('open');
    }
  };

  window.gpTgCloseLightbox = function () {
    var lb = document.getElementById('tg-lightbox');
    if (lb) lb.classList.remove('open');
  };

  // ===== 14. WRAP OTHER MODULES FOR NATIVE BACK BUTTON =====
  function wrapForHistory(fnName, viewTag) {
    var orig = window[fnName];
    if (typeof orig !== 'function') return;
    window[fnName] = function () {
      pushNavState(viewTag);
      return orig.apply(this, arguments);
    };
  }

  mountUI();
  registerNotificationSW();
  updateNotifButtons();

  wrapForHistory('gpOpenFFA', 'ffa');
  wrapForHistory('gpOpenKorean', 'korean');
  wrapForHistory('gpOpenProfile', 'profile');
  wrapForHistory('gpKrClickNode', 'kr-level');
  wrapForHistory('gpKrStartStage', 'kr-study');
  wrapForHistory('gpLv1OpenMission', 'lv1-study');
  wrapForHistory('gpLv1OpenAllGrammar', 'lv1-grammar');
  wrapForHistory('gpLv1OpenCardSlab', 'lv1-card');

  var origKrSwitch = window.gpKrSwitchView;
  if (typeof origKrSwitch === 'function') {
    window.gpKrSwitchView = function (view) {
      if (view === 'vault' || view === 'review') pushNavState('kr-' + view);
      return origKrSwitch.apply(this, arguments);
    };
  }

  var prevSubmitName = window.submitMemberName;
  window.submitMemberName = function () {
    var uInp = document.getElementById('gp-setup-username');
    var errEl = document.getElementById('name-error');
    var btn = document.getElementById('save-name-btn');
    var cleanU = cleanUsername(uInp ? uInp.value : '');

    if (!isValidUsername(cleanU)) {
      if (errEl) {
        errEl.textContent = 'একটা সঠিক @username দাও (৩-২৪ অক্ষর, শুধু ইংরেজি অক্ষর, সংখ্যা বা _ )।';
        errEl.style.display = 'block';
      }
      if (uInp) uInp.focus();
      return;
    }

    if (errEl) errEl.style.display = 'none';
    if (btn) { btn.disabled = true; btn.textContent = 'Checking @username...'; }

    checkUsernameAvailable(cleanU).then(function (free) {
      if (!free) {
        if (btn) { btn.disabled = false; btn.textContent = 'Create Profile & Enter'; }
        if (errEl) {
          errEl.textContent = '@' + cleanU + ' ইতিমধ্যেই অন্য কেউ ব্যবহার করছে! অন্য একটা @username দাও।';
          errEl.style.display = 'block';
        }
        return;
      }
      pendingSetupUsername = cleanU;
      safeSet(USERNAME_KEY, cleanU);
      if (typeof prevSubmitName === 'function') prevSubmitName();
    });
  };

  var prevOpenNotebook = window.openNotebook;
  window.openNotebook = function (myNameArg, isoDate) {
    if (typeof prevOpenNotebook === 'function') prevOpenNotebook(myNameArg, isoDate);
    showHomeHub();

    if (pendingSetupUsername) {
      var uToSave = pendingSetupUsername;
      pendingSetupUsername = '';
      setTimeout(function () { saveMyUsername(uToSave); }, 350);
    }
  };

  var prevGpLogout = window.gpLogout;
  window.gpLogout = function () {
    stopDmPolling();
    if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
    homeActive = false;
    tgActive = false;
    battleModeActive = false;
    activePartnerEmail = '';
    allDMs = [];
    dmBootstrapped = false;
    knownDmIds = {};
    try { document.title = 'GoonPigs'; } catch (e) {}
    myUserRecord = null;
    replyTarget = null;
    openReactPickerId = null;
    safeRemove(USERNAME_KEY);

    var home = document.getElementById('gp-home-shell');
    var tg = document.getElementById('tg-shell');
    if (home) home.classList.remove('active');
    if (tg) tg.classList.remove('active');
    window.gpCloseUsernameModal();
    window.gpCloseBannerShop();
    window.gpCloseUserProfile();
    window.gpTgCloseLightbox();

    if (typeof prevGpLogout === 'function') prevGpLogout();
    var scLogin = document.getElementById('screen-login');
    if (scLogin && scLogin.style.display !== 'flex' && typeof window.logout === 'function') {
      window.logout();
    }
  };
})();
