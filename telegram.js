// ============================================================================
//  GOONPIGS HOME HUB & TELEGRAM DIRECT MESSENGER (telegram.js v2.0)
//  - Replaces Global Chat completely with 1-on-1 Telegram-style Private DMs
//  - Search & message users by @username (changeable unlimited times)
//  - Send Text, Photos (auto-compressed + Lightbox), & Videos (up to 50MB)
//  - Telegram-style Reply to Specific Message + Scroll-to-Original Highlight
//  - Telegram-style Emoji Reactions on Text, Photos & Videos
//  - Native Phone & Browser Back Button Support (SPA History Navigation)
//  - Responsive Main Interface Wallpapers + English Clock, Date & Day
// ============================================================================
(function () {
  var USERNAME_KEY = 'gp_username';
  var MOBILE_BG  = './6167801065919681859.jpg';
  var DESKTOP_BG = './6167801065919681862.jpg';
  var REACTION_EMOJIS = ['\u2764\uFE0F', '\uD83D\uDD25', '\uD83D\uDE02', '\uD83D\uDE2E', '\uD83D\uDC4D', '\uD83D\uDE08', '\uD83D\uDE2D', '\uD83D\uDE4F'];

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
  var replyTarget = null;       // { id, sender_name, snippet, msg_type }
  var openReactPickerId = null; // message id whose emoji reaction bar is open

  // SPA Browser/Phone Back Button Navigation state
  var handlingPopState = false;

  function pushNavState(viewName) {
    if (handlingPopState) return;
    try {
      window.history.pushState({ gpApp: true, view: viewName, ts: Date.now() }, '');
    } catch (e) {}
  }

  function hasAnyOpenOverlay() {
    if (openReactPickerId !== null) return true;
    var lb = document.getElementById('tg-lightbox');
    if (lb && lb.classList.contains('open')) return true;
    var um = document.getElementById('tg-uname-modal');
    if (um && um.classList.contains('open')) return true;
    var pm = document.getElementById('gp-profile-modal');
    if (pm && pm.classList.contains('open')) return true;
    var s4 = document.getElementById('s4-card-modal');
    if (s4 && s4.classList.contains('open')) return true;
    var km = document.getElementById('kr-modal');
    if (km && km.classList.contains('open')) return true;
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
    // 1. Reaction picker popup
    if (openReactPickerId !== null) {
      closeReactionPicker();
      return true;
    }
    // 2. Photo Lightbox
    var lb = document.getElementById('tg-lightbox');
    if (lb && lb.classList.contains('open')) {
      window.gpTgCloseLightbox();
      return true;
    }
    // 3. Username Modal
    var um = document.getElementById('tg-uname-modal');
    if (um && um.classList.contains('open')) {
      window.gpCloseUsernameModal();
      return true;
    }
    // 4. Profile Modal
    var pm = document.getElementById('gp-profile-modal');
    if (pm && pm.classList.contains('open')) {
      if (typeof window.gpCloseProfile === 'function') window.gpCloseProfile();
      else pm.classList.remove('open');
      return true;
    }
    // 5. Level 1 3D Card Slab Modal
    var s4 = document.getElementById('s4-card-modal');
    if (s4 && s4.classList.contains('open')) {
      if (typeof window.gpLv1CloseCardSlab === 'function') window.gpLv1CloseCardSlab();
      else s4.classList.remove('open');
      return true;
    }
    // 6. Korean Quest Modal
    var km = document.getElementById('kr-modal');
    if (km && km.classList.contains('open')) {
      if (typeof window.gpKrCloseModal === 'function') window.gpKrCloseModal();
      else km.classList.remove('open');
      return true;
    }
    // 7. Korean Quest Screens (Study -> Level Hub -> Roadmap -> Home)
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
    // 8. Free-For-All (200)
    var ffa = document.getElementById('ffa-shell');
    if (ffa && ffa.classList.contains('active')) {
      if (typeof window.gpCloseFFA === 'function') window.gpCloseFFA();
      else ffa.classList.remove('active');
      return true;
    }
    // 9. Battle Mode
    if (battleModeActive) {
      window.gpCloseBattleMode();
      return true;
    }
    // 10. Telegram Messenger (Active Chat -> Chat List -> Home)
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
      // If another internal screen is still open and we hit the bottom of our history stack,
      // push a guard entry so the next Back press steps back inside the app instead of exiting.
      if (closedSomething && hasAnyOpenOverlay()) {
        if (!window.history.state || !window.history.state.gpApp) {
          try { window.history.pushState({ gpApp: true, view: 'guard', ts: Date.now() }, ''); } catch (e) {}
        }
      }
    } finally {
      handlingPopState = false;
    }
  });

  // ===== 1. BLOCK ALL GLOBAL CHAT NETWORK POLLING & HIDE GLOBAL CHAT =====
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
    /* Permanently remove old Global Chat & old mobile tabs */
    '.chat-shell, .gp-mobile-tabs { display: none !important; }',
    '#screen-chat { padding-top: 0 !important; }',
    '#screen-chat #battle-shell { display: flex !important; width: 100% !important; height: 100vh !important; }',

    /* ===================== MAIN INTERFACE (HOME HUB) ===================== */
    '#gp-home-shell { display: none; position: fixed; inset: 0; z-index: 65; flex-direction: column; justify-content: space-between; overflow: hidden; font-family: "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif; color: #fff; background-color: #07070c; background-image: url("' + DESKTOP_BG + '"); background-size: cover; background-position: center center; background-repeat: no-repeat; }',
    '#gp-home-shell.active { display: flex; }',
    '@media (max-width: 768px) { #gp-home-shell { background-image: url("' + MOBILE_BG + '"); background-position: center top; } }',

    '.gp-home-vignette { position: absolute; inset: 0; pointer-events: none; z-index: 1; background: linear-gradient(180deg, rgba(6,7,14,0.72) 0%, rgba(6,7,14,0.12) 26%, rgba(6,7,14,0.14) 60%, rgba(6,7,14,0.88) 100%); transition: opacity 0.35s ease; }',
    '#gp-home-shell.clean-bg .gp-home-vignette { opacity: 0.18; }',
    '#gp-home-shell.clean-bg .gp-home-mid, #gp-home-shell.clean-bg .gp-home-dock-wrap { opacity: 0.08; pointer-events: none; transition: opacity 0.3s; }',

    /* Top Floating Glass Bar */
    '.gp-home-top { position: relative; z-index: 5; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 20px; }',
    '.gp-home-user-pill { display: flex; align-items: center; gap: 10px; padding: 6px 14px 6px 6px; border-radius: 999px; background: rgba(12,14,24,0.62); border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); cursor: pointer; transition: border-color 0.15s, background 0.15s; box-shadow: 0 8px 24px rgba(0,0,0,0.45); }',
    '.gp-home-user-pill:hover { border-color: #f472b6; background: rgba(18,20,34,0.78); }',
    '.gp-home-av { width: 38px; height: 38px; border-radius: 50%; overflow: hidden; border: 2px solid #f472b6; background: linear-gradient(135deg, #db2777, #9333ea); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 14px; color: #fff; flex-shrink: 0; }',
    '.gp-home-av img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.gp-home-top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }',
    '.gp-glass-btn { padding: 8px 13px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.2); background: rgba(12,14,24,0.58); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f4f4f5; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.15s; box-shadow: 0 6px 20px rgba(0,0,0,0.35); }',
    '.gp-glass-btn:hover { border-color: #f472b6; background: rgba(24,26,42,0.82); color: #fff; }',
    '.gp-glass-btn.red { color: #fca5a5; border-color: rgba(248,113,113,0.35); }',
    '.gp-glass-btn.red:hover { background: rgba(185,28,28,0.45); border-color: #f87171; }',

    /* Stylish Date & Day Centerpiece */
    '.gp-home-mid { position: relative; z-index: 5; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding: 12px 20px 18px; pointer-events: none; transition: opacity 0.3s; }',
    '.gp-date-card { pointer-events: auto; text-align: center; padding: 18px 34px 20px; border-radius: 26px; background: rgba(9, 11, 20, 0.56); border: 1px solid rgba(255, 226, 168, 0.32); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 22px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.2); max-width: 500px; width: 100%; }',
    '.gp-clock-row { display: flex; align-items: baseline; justify-content: center; gap: 6px; line-height: 1; }',
    '.gp-clock-time { font-family: "Cinzel", Georgia, serif; font-size: 52px; font-weight: 900; letter-spacing: 2px; background: linear-gradient(180deg, #ffffff 0%, #fde68a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-shadow: 0 6px 28px rgba(251,191,36,0.28); }',
    '.gp-clock-ampm { font-size: 15px; font-weight: 800; letter-spacing: 2px; color: #f9a8d4; }',
    '.gp-day-pill { display: inline-flex; align-items: center; gap: 8px; margin-top: 10px; padding: 5px 18px; border-radius: 999px; background: linear-gradient(90deg, rgba(219,39,119,0.32), rgba(245,158,11,0.28), rgba(147,51,234,0.32)); border: 1px solid rgba(253,224,71,0.4); font-size: 13px; font-weight: 800; letter-spacing: 3px; text-transform: uppercase; color: #fff; }',
    '.gp-date-full { margin-top: 8px; font-size: 15px; font-weight: 600; letter-spacing: 1px; color: #e4e4e7; }',
    '.gp-set-uname-banner { margin-top: 12px; display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px; border-radius: 12px; background: rgba(14,165,233,0.22); border: 1px solid rgba(56,189,248,0.6); color: #e0f2fe; font-size: 12px; font-weight: 700; cursor: pointer; }',
    '.gp-set-uname-banner:hover { background: rgba(14,165,233,0.38); }',

    /* Bottom Floating Glass Dock */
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

    /* ===================== TELEGRAM DIRECT MESSENGER ===================== */
    '#tg-shell { display: none; position: fixed; inset: 0; z-index: 78; background: #0e1621; color: #f5f5f5; font-family: "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif; overflow: hidden; }',
    '#tg-shell.active { display: flex; }',

    /* Left Sidebar */
    '.tg-sidebar { width: 340px; min-width: 300px; max-width: 380px; height: 100vh; background: #17212b; border-right: 1px solid #0e1621; display: flex; flex-direction: column; flex-shrink: 0; }',
    '.tg-side-head { padding: 12px 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; border-bottom: 1px solid #101921; }',
    '.tg-icon-btn { padding: 7px 11px; border-radius: 10px; border: none; background: #242f3d; color: #dbeafe; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; transition: background 0.14s; }',
    '.tg-icon-btn:hover { background: #2f3e50; color: #fff; }',
    '.tg-my-handle { padding: 8px 14px; background: #131c26; border-bottom: 1px solid #0e1621; display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.tg-search-wrap { padding: 10px 12px; border-bottom: 1px solid #101921; }',
    '.tg-search-input { width: 100%; background: #242f3d; border: 1px solid transparent; border-radius: 999px; padding: 9px 14px; color: #fff; font-size: 13px; outline: none; transition: border-color 0.15s; }',
    '.tg-search-input:focus { border-color: #2aabee; background: #1e2a38; }',
    '.tg-search-input::placeholder { color: #7f91a4; }',

    '.tg-list { flex: 1; overflow-y: auto; }',
    '.tg-sec-hdr { padding: 8px 14px 4px; font-size: 11px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase; color: #6c7883; }',
    '.tg-chat-item { display: flex; align-items: center; gap: 11px; padding: 10px 14px; cursor: pointer; transition: background 0.12s; border-bottom: 1px solid rgba(14,22,33,0.45); }',
    '.tg-chat-item:hover { background: #202b36; }',
    '.tg-chat-item.selected { background: #2b5278; }',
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

    /* Right Active Chat Pane */
    '.tg-main { flex: 1; height: 100vh; display: flex; flex-direction: column; min-width: 0; background-color: #0e1621; background-image: radial-gradient(rgba(42,171,238,0.06) 1px, transparent 1px), radial-gradient(rgba(236,72,153,0.04) 1px, transparent 1px); background-size: 26px 26px; background-position: 0 0, 13px 13px; position: relative; }',
    '.tg-main.dragover::after { content: "Drop Photo or Video to Send"; position: absolute; inset: 14px; z-index: 40; border: 3px dashed #2aabee; border-radius: 18px; background: rgba(14,22,33,0.88); display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 900; color: #7dd3fc; }',
    '.tg-empty-pane { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px; text-align: center; }',
    '.tg-empty-pill { padding: 12px 22px; border-radius: 999px; background: rgba(23,33,43,0.85); border: 1px solid #242f3d; color: #9eb3c7; font-size: 13px; font-weight: 700; }',

    '.tg-chat-head { padding: 10px 16px; background: #17212b; border-bottom: 1px solid #0e1621; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0; }',
    '.tg-partner-btn { display: flex; align-items: center; gap: 10px; cursor: pointer; min-width: 0; }',
    '.tg-mobile-back { display: none; padding: 7px 11px; border: none; border-radius: 9px; background: #242f3d; color: #fff; font-size: 14px; font-weight: 900; cursor: pointer; }',

    '.tg-warn-bar { display: none; padding: 9px 14px; background: rgba(245,158,11,0.14); border-bottom: 1px solid rgba(245,158,11,0.35); color: #fbbf24; font-size: 12px; text-align: center; }',

    /* Messages Stream */
    '.tg-messages { flex: 1; overflow-y: auto; padding: 16px 18px; display: flex; flex-direction: column; gap: 10px; }',
    '.tg-date-sep { align-self: center; margin: 8px 0 4px; padding: 4px 12px; border-radius: 999px; background: rgba(23,33,43,0.85); color: #9eb3c7; font-size: 11px; font-weight: 700; }',

    /* Message Row + Hover/Tap Actions (Reply & React) */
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
    '.tg-act-btn { width: 30px; height: 30px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.1); background: rgba(23,33,43,0.92); color: #cbd5e1; font-size: 14px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; transition: transform 0.12s, background 0.12s, color 0.12s; }',
    '.tg-act-btn:hover { background: #2b5278; color: #fff; transform: scale(1.1); }',

    '.tg-bubble { padding: 8px 12px 6px; border-radius: 15px; font-size: 14px; line-height: 1.48; word-break: break-word; white-space: pre-wrap; box-shadow: 0 2px 8px rgba(0,0,0,0.28); max-width: 100%; }',
    '.tg-msg-row.out .tg-bubble { background: #2b5278; color: #fff; border-bottom-right-radius: 4px; }',
    '.tg-msg-row.in .tg-bubble { background: #182533; color: #f5f5f5; border-bottom-left-radius: 4px; }',
    '.tg-bubble.media-pad { padding: 5px; }',
    '.tg-media-img { max-width: 320px; width: 100%; max-height: 380px; object-fit: cover; border-radius: 11px; display: block; cursor: zoom-in; background: #0b111a; }',
    '.tg-media-vid { max-width: 340px; width: 100%; max-height: 380px; border-radius: 11px; display: block; background: #000; }',
    '.tg-caption { padding: 6px 6px 2px; font-size: 14px; line-height: 1.45; }',
    '.tg-msg-foot { display: flex; align-items: center; justify-content: flex-end; gap: 4px; font-size: 10px; color: rgba(255,255,255,0.62); margin-top: 3px; padding: 0 4px; }',

    /* Quoted Reply inside Message Bubble */
    '.tg-reply-quote { margin-bottom: 6px; padding: 5px 9px; border-left: 3px solid #5eb5f7; border-radius: 6px; background: rgba(0,0,0,0.24); cursor: pointer; text-align: left; max-width: 100%; transition: background 0.14s; }',
    '.tg-reply-quote:hover { background: rgba(0,0,0,0.38); }',
    '.tg-rq-name { font-size: 11px; font-weight: 800; color: #67c5ff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.tg-rq-text { font-size: 12px; color: rgba(255,255,255,0.78); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-top: 1px; }',

    /* Telegram Emoji Reaction Pills under Message */
    '.tg-react-list { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }',
    '.tg-react-chip { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.12); background: #17212b; color: #e2e8f0; font-size: 13px; font-weight: 700; cursor: pointer; transition: transform 0.12s, background 0.12s, border-color 0.12s; }',
    '.tg-react-chip:hover { transform: scale(1.08); border-color: #38bdf8; }',
    '.tg-react-chip.mine { background: rgba(42,171,238,0.28); border-color: #38bdf8; color: #fff; }',
    '.tg-react-chip span { font-size: 11px; }',

    /* Floating Telegram Reaction Picker Popover */
    '@keyframes tgPopIn { from { opacity: 0; transform: scale(0.86) translateY(6px); } to { opacity: 1; transform: scale(1) translateY(0); } }',
    '.tg-react-picker { position: absolute; bottom: calc(100% + 6px); z-index: 35; display: flex; align-items: center; gap: 4px; padding: 6px 8px; border-radius: 999px; background: #1f2c3a; border: 1px solid rgba(94,181,247,0.45); box-shadow: 0 12px 32px rgba(0,0,0,0.65); animation: tgPopIn 0.16s ease-out forwards; }',
    '.tg-msg-row.out .tg-react-picker { right: 0; }',
    '.tg-msg-row.in .tg-react-picker { left: 0; }',
    '.tg-emoji-opt { width: 32px; height: 32px; border-radius: 50%; border: none; background: transparent; font-size: 19px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; transition: transform 0.12s, background 0.12s; }',
    '.tg-emoji-opt:hover { transform: scale(1.28); background: rgba(255,255,255,0.12); }',
    '.tg-emoji-opt.picked { background: rgba(42,171,238,0.35); }',

    /* Reply Preview Bar above Composer */
    '.tg-reply-bar { display: none; padding: 8px 14px; background: #131c26; border-top: 1px solid #242f3d; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0; }',
    '.tg-reply-bar.show { display: flex; }',
    '.tg-reply-bar-inner { flex: 1; min-width: 0; border-left: 3px solid #2aabee; padding-left: 10px; }',

    /* Attach Preview Tray */
    '.tg-preview-tray { display: none; padding: 10px 16px; background: #131c26; border-top: 1px solid #242f3d; align-items: center; justify-content: space-between; gap: 12px; flex-shrink: 0; }',
    '.tg-preview-tray.show { display: flex; }',
    '.tg-prev-thumb { width: 54px; height: 54px; border-radius: 10px; overflow: hidden; background: #0b111a; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }',
    '.tg-prev-thumb img, .tg-prev-thumb video { width: 100%; height: 100%; object-fit: cover; }',
    '.tg-up-track { height: 6px; background: #0e1621; border-radius: 999px; overflow: hidden; margin-top: 6px; display: none; }',
    '.tg-up-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #2aabee, #38bdf8); transition: width 0.12s; }',

    /* Telegram Composer Bar */
    '.tg-composer { padding: 10px 14px; background: #17212b; border-top: 1px solid #0e1621; display: flex; align-items: center; gap: 10px; flex-shrink: 0; }',
    '.tg-attach-btn { width: 42px; height: 42px; border-radius: 50%; border: none; background: #242f3d; color: #7dd3fc; font-size: 19px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: background 0.14s, transform 0.12s; }',
    '.tg-attach-btn:hover { background: #2f3e50; transform: scale(1.06); }',
    '.tg-input { flex: 1; background: #242f3d; border: 1px solid transparent; border-radius: 22px; padding: 11px 16px; color: #fff; font-size: 14px; outline: none; }',
    '.tg-input:focus { border-color: #2aabee; }',
    '.tg-send-btn { width: 44px; height: 44px; border-radius: 50%; border: none; background: linear-gradient(135deg, #2aabee, #229ed9); color: #fff; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 16px rgba(42,171,238,0.45); transition: transform 0.12s; }',
    '.tg-send-btn:hover { transform: scale(1.06); }',
    '.tg-send-btn:disabled { opacity: 0.5; cursor: not-allowed; }',

    /* Username Editor Modal & Media Lightbox */
    '#tg-uname-modal, #tg-lightbox { display: none; position: fixed; inset: 0; z-index: 220; background: rgba(0,0,0,0.86); backdrop-filter: blur(8px); align-items: center; justify-content: center; padding: 18px; }',
    '#tg-uname-modal.open, #tg-lightbox.open { display: flex; }',
    '.tg-modal-card { background: #17212b; border: 1px solid #2b3b4c; border-radius: 20px; max-width: 420px; width: 100%; padding: 24px 22px; color: #fff; box-shadow: 0 24px 60px rgba(0,0,0,0.75); }',
    '.tg-uname-input-wrap { display: flex; align-items: center; background: #0e1621; border: 1px solid #2b3b4c; border-radius: 12px; padding: 0 12px; margin-top: 8px; }',
    '.tg-uname-input-wrap:focus-within { border-color: #2aabee; }',
    '.tg-uname-input { flex: 1; background: transparent; border: none; color: #fff; font-size: 16px; font-weight: 700; padding: 12px 6px; outline: none; }',
    '.tg-primary-btn { width: 100%; padding: 12px; border: none; border-radius: 12px; background: linear-gradient(90deg, #2aabee, #229ed9); color: #fff; font-size: 14px; font-weight: 800; cursor: pointer; margin-top: 14px; }',
    '.tg-primary-btn:disabled { opacity: 0.5; cursor: not-allowed; }',
    '.tg-lb-img { max-width: 94vw; max-height: 84vh; border-radius: 14px; object-fit: contain; box-shadow: 0 20px 60px rgba(0,0,0,0.85); }',

    /* Mobile Responsive Rules */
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
    '  .tg-msg-actions { opacity: 0.78; }',
    '  .tg-react-picker { max-width: 90vw; overflow-x: auto; }',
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

  // ===== 6. BUILD DOM: HOME HUB, TELEGRAM SHELL, USERNAME MODAL, LIGHTBOX =====
  function mountUI() {
    // A. Add "← Home" button to Battle Mode header
    var bHeader = document.querySelector('#battle-shell .battle-header');
    if (bHeader && !document.getElementById('gp-battle-home-btn')) {
      var backBtn = document.createElement('button');
      backBtn.id = 'gp-battle-home-btn';
      backBtn.className = 'reset-btn';
      backBtn.textContent = '\u2190 Home';
      backBtn.onclick = function () { window.gpCloseBattleMode(); };
      bHeader.insertBefore(backBtn, bHeader.firstChild);
    }

    // B. Upgrade Account Setup Screen (#screen-name) with @username input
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

    // C. Main Home Hub (#gp-home-shell) — NO Intro Video replay button!
    if (!document.getElementById('gp-home-shell')) {
      var home = document.createElement('div');
      home.id = 'gp-home-shell';
      home.innerHTML = ''
        + '<div class="gp-home-vignette"></div>'
        + '<header class="gp-home-top">'
        + '  <div class="gp-home-user-pill" onclick="window.gpOpenUsernameModal()">'
        + '    <div id="gp-home-av" class="gp-home-av">GP</div>'
        + '    <div style="text-align:left;line-height:1.25;">'
        + '      <div id="gp-home-name" style="font-size:13px;font-weight:800;color:#fff;">Member</div>'
        + '      <div id="gp-home-uname" style="font-size:11px;font-weight:700;color:#38bdf8;">Set @username</div>'
        + '    </div>'
        + '  </div>'
        + '  <div class="gp-home-top-actions">'
        + '    <button class="gp-glass-btn" onclick="window.gpOpenMyProfile()">\uD83D\uDC64 Profile</button>'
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
        + '      <span style="font-size:16px;font-weight:900;color:#fff;letter-spacing:0.3px;">Messages</span>'
        + '    </div>'
        + '    <button class="tg-icon-btn" onclick="window.gpOpenUsernameModal()">@ Edit ID</button>'
        + '  </div>'
        + '  <div class="tg-my-handle">'
        + '    <div style="font-size:12px;color:#8b9bb0;">Your username: <strong id="tg-my-uname-lbl" style="color:#38bdf8;">not set</strong></div>'
        + '    <button class="tg-icon-btn" style="padding:4px 9px;font-size:11px;" onclick="window.gpOpenUsernameModal()">Change</button>'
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
        + '  <div id="tg-active-pane" style="display:none;flex:1;flex-direction:column;height:100vh;min-height:0;">'
        + '    <div class="tg-chat-head">'
        + '      <div style="display:flex;align-items:center;gap:10px;min-width:0;">'
        + '        <button class="tg-mobile-back" onclick="window.gpTgMobileBack()">\u2190</button>'
        + '        <div id="tg-partner-btn" class="tg-partner-btn" onclick="window.gpTgViewPartnerProfile()">'
        + '          <div id="tg-p-av" class="tg-av" style="width:40px;height:40px;font-size:14px;">U</div>'
        + '          <div style="min-width:0;">'
        + '            <div id="tg-p-name" style="font-size:15px;font-weight:800;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">User</div>'
        + '            <div id="tg-p-handle" style="font-size:12px;color:#38bdf8;">@username</div>'
        + '          </div>'
        + '        </div>'
        + '      </div>'
        + '      <button class="tg-icon-btn" onclick="window.gpTgViewPartnerProfile()">Profile</button>'
        + '    </div>'
        + '    <div id="tg-warn-bar" class="tg-warn-bar"></div>'
        + '    <div id="tg-messages" class="tg-messages" onclick="window.gpTgBgClick(event)"></div>'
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

    // E. Username Modal (#tg-uname-modal)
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
        + '    Friends can find and message you privately using this @username. You can change it as many times as you want.'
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

    // F. Fullscreen Photo Lightbox (#tg-lightbox)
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
  }

  // ===== 7. DIRECTORY & USERNAME DATABASE OPERATIONS =====
  function fetchUsersDirectory() {
    if (!currentToken) return Promise.resolve([]);
    return window.fetch(SUPABASE_URL + '/rest/v1/members?select=email,display_name,username,avatar_url,wins,losses&order=display_name.asc', {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken
      }
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) {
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
        if (tgActive) renderTgSidebar();
        return rows;
      }).catch(function () { return []; });
  }

  function checkUsernameAvailable(cleanU) {
    if (!currentToken) return Promise.resolve(true);
    return window.fetch(SUPABASE_URL + '/rest/v1/members?username=ilike.' + encodeURIComponent(cleanU) + '&select=email,username', {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken
      }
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
      body: JSON.stringify({
        email: me,
        display_name: myName(),
        username: cleanU
      })
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) {
          if (t && t.indexOf('duplicate') !== -1) {
            return { ok: false, msg: 'এই @username অন্য কেউ নিয়ে নিয়েছে! আরেকটা দাও।' };
          }
          return { ok: false, msg: 'সেভ হয়নি (' + r.status + ') — আগে Supabase-এ SQL কোডটা রান করো।' };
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

  // ===== 8. HOME HUB CONTROLS =====
  function refreshHomeUserUI() {
    var name = myName();
    var uname = myUsername();
    var av = myAvatar();

    var avEl = document.getElementById('gp-home-av');
    var nEl = document.getElementById('gp-home-name');
    var uEl = document.getElementById('gp-home-uname');
    var pWrap = document.getElementById('gp-uname-prompt-wrap');
    var tgLbl = document.getElementById('tg-my-uname-lbl');

    if (avEl) {
      avEl.innerHTML = av
        ? '<img src="' + esc(av) + '" alt="' + esc(name) + '" onerror="this.remove();" />'
        : esc(initials(name));
    }
    if (nEl) nEl.textContent = name;
    if (uEl) uEl.textContent = uname ? ('@' + uname) : 'Set @username';
    if (pWrap) pWrap.style.display = uname ? 'none' : 'block';
    if (tgLbl) tgLbl.textContent = uname ? ('@' + uname) : 'Not set (tap Change)';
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

  window.gpOpenMyProfile = function () {
    if (typeof window.gpOpenProfile === 'function') window.gpOpenProfile(myEmail());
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

  // ===== 9. TELEGRAM DM POLLING, SIDEBAR & CONVERSATION =====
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
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken
      }
    }).then(function (r) {
      if (!r.ok) {
        if (tgActive) showTgWarn('Direct Messages table not ready. Run the Telegram SQL query in Supabase SQL Editor first.');
        return null;
      }
      showTgWarn('');
      return r.json();
    }).then(function (rows) {
      if (!Array.isArray(rows)) return;
      allDMs = rows;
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
    lastDmPollTimer = setInterval(function () {
      if (tgActive || homeActive) {
        fetchAllMyDMs();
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
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken,
        'Content-Type': 'application/json'
      },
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
        avatar: u.avatar_url || ''
      };
    }
    return { email: em, name: em.split('@')[0] || 'User', username: '', avatar: '' };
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
            var em = (u.email || '').toLowerCase();
            var avHtml = u.avatar_url
              ? '<img src="' + esc(u.avatar_url) + '" alt="" onerror="this.remove();" />'
              : esc(initials(u.display_name));
            return ''
              + '<div class="tg-chat-item' + (activePartnerEmail === em ? ' selected' : '') + '" onclick="window.gpTgSelectChat(\'' + esc(em) + '\')">'
              + '  <div class="tg-av">' + avHtml + '</div>'
              + '  <div class="tg-item-main">'
              + '    <div class="tg-item-name">' + esc(u.display_name || 'Member') + '</div>'
              + '    <div class="tg-item-prev" style="color:#38bdf8;">' + (u.username ? ('@' + esc(u.username)) : 'No @username yet') + '</div>'
              + '  </div>'
              + '</div>';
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

      if (!convMap[other]) {
        convMap[other] = { email: other, lastMsg: m, unread: 0 };
      } else {
        convMap[other].lastMsg = m;
      }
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
        var avHtml = p.avatar
          ? '<img src="' + esc(p.avatar) + '" alt="" onerror="this.remove();" />'
          : esc(initials(p.name));
        var lm = c.lastMsg;
        var prefix = (lm.sender_email || '').toLowerCase() === me ? 'You: ' : '';
        var preview = lm.msg_type === 'image'
          ? (prefix + '\uD83D\uDCF7 Photo' + (lm.content ? ' — ' + lm.content : ''))
          : (lm.msg_type === 'video'
              ? (prefix + '\uD83C\uDFAC Video' + (lm.content ? ' — ' + lm.content : ''))
              : (prefix + (lm.content || '')));

        return ''
          + '<div class="tg-chat-item' + (activePartnerEmail === c.email ? ' selected' : '') + '" onclick="window.gpTgSelectChat(\'' + esc(c.email) + '\')">'
          + '  <div class="tg-av">' + avHtml + '</div>'
          + '  <div class="tg-item-main">'
          + '    <div class="tg-item-top">'
          + '      <div class="tg-item-name">' + esc(p.name) + '</div>'
          + '      <div class="tg-item-time">' + esc(formatShortTime(lm.created_at)) + '</div>'
          + '    </div>'
          + '    <div class="tg-item-bot">'
          + '      <div class="tg-item-prev">' + esc(preview) + '</div>'
          + (c.unread > 0 ? '<span class="tg-badge">' + c.unread + '</span>' : '')
          + '    </div>'
          + '  </div>'
          + '</div>';
      }).join('');
    }

    var others = allUsers.filter(function (u) {
      var em = (u.email || '').toLowerCase();
      return em && em !== me && !convMap[em];
    });
    if (others.length > 0) {
      html += '<div class="tg-sec-hdr">People (' + others.length + ')</div>';
      html += others.map(function (u) {
        var em = (u.email || '').toLowerCase();
        var avHtml = u.avatar_url
          ? '<img src="' + esc(u.avatar_url) + '" alt="" onerror="this.remove();" />'
          : esc(initials(u.display_name));
        return ''
          + '<div class="tg-chat-item' + (activePartnerEmail === em ? ' selected' : '') + '" onclick="window.gpTgSelectChat(\'' + esc(em) + '\')">'
          + '  <div class="tg-av">' + avHtml + '</div>'
          + '  <div class="tg-item-main">'
          + '    <div class="tg-item-name">' + esc(u.display_name || 'Member') + '</div>'
          + '    <div class="tg-item-prev" style="color:#38bdf8;">' + (u.username ? ('@' + esc(u.username)) : 'Tap to message') + '</div>'
          + '  </div>'
          + '</div>';
      }).join('');
    }

    if (!html) {
      html = '<div style="padding:28px 16px;text-align:center;color:#7f91a4;font-size:13px;">Search a friend\'s @username above to start a private chat!</div>';
    }
    listEl.innerHTML = html;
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

    var p = getPartnerInfo(activePartnerEmail);
    var avEl = document.getElementById('tg-p-av');
    var nEl = document.getElementById('tg-p-name');
    var hEl = document.getElementById('tg-p-handle');
    if (avEl) {
      avEl.innerHTML = p.avatar
        ? '<img src="' + esc(p.avatar) + '" alt="" onerror="this.remove();" />'
        : esc(initials(p.name));
    }
    if (nEl) nEl.textContent = p.name;
    if (hEl) hEl.textContent = p.username ? ('@' + p.username) : 'Direct Message';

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
    if (activePartnerEmail && typeof window.gpOpenProfile === 'function') {
      window.gpOpenProfile(activePartnerEmail);
    }
  };

  // ===== 10. REPLY & EMOJI REACTIONS ENGINE =====
  function findMessageById(msgId) {
    for (var i = 0; i < allDMs.length; i++) {
      if (String(allDMs[i].id) === String(msgId)) return allDMs[i];
    }
    return null;
  }

  function closeReactionPicker() {
    if (openReactPickerId === null) return;
    openReactPickerId = null;
    var existing = document.querySelectorAll('.tg-react-picker');
    for (var i = 0; i < existing.length; i++) existing[i].remove();
    var rows = document.querySelectorAll('.tg-msg-row.picker-open');
    for (var j = 0; j < rows.length; j++) rows[j].classList.remove('picker-open');
  }

  window.gpTgBgClick = function (e) {
    if (!e || !e.target) return;
    if (!e.target.closest('.tg-react-picker') && !e.target.closest('.tg-act-btn')) {
      closeReactionPicker();
    }
  };

  window.gpTgToggleReactPicker = function (msgId, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    if (String(openReactPickerId) === String(msgId)) {
      closeReactionPicker();
      return;
    }
    closeReactionPicker();
    openReactPickerId = msgId;

    var rowEl = document.getElementById('tg-msg-' + msgId);
    if (!rowEl) return;
    var msgBox = rowEl.querySelector('.tg-msg');
    if (!msgBox) return;

    rowEl.classList.add('picker-open');
    var m = findMessageById(msgId);
    var reactions = (m && m.reactions && typeof m.reactions === 'object') ? m.reactions : {};
    var me = myEmail();

    var picker = document.createElement('div');
    picker.className = 'tg-react-picker';
    picker.innerHTML = REACTION_EMOJIS.map(function (emj) {
      var list = Array.isArray(reactions[emj]) ? reactions[emj] : [];
      var picked = list.indexOf(me) !== -1;
      return '<button class="tg-emoji-opt' + (picked ? ' picked' : '') + '" onclick="window.gpTgReact(' + msgId + ', \'' + emj + '\', event)">' + emj + '</button>';
    }).join('');
    msgBox.appendChild(picker);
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

    // Optimistic local update for instant feedback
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
        showTgWarn('Reaction save failed (' + res.status + '): আগে Supabase-এ নতুন Reply & Reaction SQL কোডটা রান করো।');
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
      chips += '<button class="tg-react-chip' + (isMine ? ' mine' : '') + '" onclick="window.gpTgReact(' + m.id + ', \'' + esc(emj) + '\', event)">'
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

    // Include reactions + read status in signature so live reactions appear immediately without restarting videos
    var sigParts = [activePartnerEmail, thread.length];
    for (var k = 0; k < thread.length; k++) {
      var tm = thread[k];
      var rSig = (tm.reactions && typeof tm.reactions === 'object') ? JSON.stringify(tm.reactions) : '';
      sigParts.push(tm.id + ':' + (tm.is_read ? 1 : 0) + ':' + rSig);
    }
    var sig = sigParts.join('|');
    if (!forceScroll && sig === renderedMsgSig) return;
    renderedMsgSig = sig;
    openReactPickerId = null;

    var nearBottom = (box.scrollHeight - box.scrollTop - box.clientHeight) < 110;

    if (thread.length === 0) {
      box.innerHTML = '<div style="margin:auto;text-align:center;color:#7f91a4;font-size:13px;padding:18px 24px;background:rgba(23,33,43,0.75);border-radius:16px;">No messages yet. Say hi or send a photo/video!</div>';
      return;
    }

    var html = '';
    var lastDay = '';
    for (var i = 0; i < thread.length; i++) {
      var m = thread[i];
      var dayLabel = formatDayHeader(m.created_at);
      if (dayLabel !== lastDay) {
        lastDay = dayLabel;
        html += '<div class="tg-date-sep">' + esc(dayLabel) + '</div>';
      }

      var isOut = (m.sender_email || '').toLowerCase() === me;
      var ticks = isOut
        ? (m.is_read ? '<span style="color:#5eb5f7;">\u2713\u2713</span>' : '<span>\u2713</span>')
        : '';

      // Quoted Reply Header inside bubble (if this message is a reply)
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
        if (m.content) bodyHtml += '<div class="tg-caption">' + esc(m.content) + '</div>';
      } else if (m.msg_type === 'video' && m.media_url) {
        bodyHtml += '<video class="tg-media-vid" src="' + esc(m.media_url) + '" controls playsinline preload="metadata"></video>';
        if (m.content) bodyHtml += '<div class="tg-caption">' + esc(m.content) + '</div>';
      } else {
        bodyHtml += esc(m.content || '');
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

    markConversationRead(activePartnerEmail);
  }

  // ===== 11. PHOTO & VIDEO ATTACHMENTS + SENDING IN TELEGRAM DM =====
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
            reject(new Error('Upload failed (' + xhr.status + '): আগে Supabase-এ SQL কোডটা রান করো।'));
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
        return res.text().then(function (t) {
          showTgWarn('Could not send (' + res.status + '): নতুন Reply & Reaction SQL কোডটা Supabase-এ রান করে নাও। ' + t);
        });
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

  // ===== 12. WRAP ALL OTHER MODULES FOR NATIVE BACK BUTTON SUPPORT =====
  function wrapForHistory(fnName, viewTag) {
    var orig = window[fnName];
    if (typeof orig !== 'function') return;
    window[fnName] = function () {
      pushNavState(viewTag);
      return orig.apply(this, arguments);
    };
  }

  mountUI();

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

  // Wrap submitMemberName so first-time users set Display Name + @username + Avatar together
  var prevSubmitName = window.submitMemberName;
  window.submitMemberName = function () {
    var uInp = document.getElementById('gp-setup-username');
    var errEl = document.getElementById('name-error');
    var btn = document.getElementById('save-name-btn');
    var rawU = uInp ? uInp.value : '';
    var cleanU = cleanUsername(rawU);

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

  // Override openNotebook: start background services & launch Home Hub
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

  // Clean Logout
  var prevGpLogout = window.gpLogout;
  window.gpLogout = function () {
    stopDmPolling();
    if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
    homeActive = false;
    tgActive = false;
    battleModeActive = false;
    activePartnerEmail = '';
    allDMs = [];
    myUserRecord = null;
    replyTarget = null;
    openReactPickerId = null;
    safeRemove(USERNAME_KEY);

    var home = document.getElementById('gp-home-shell');
    var tg = document.getElementById('tg-shell');
    if (home) home.classList.remove('active');
    if (tg) tg.classList.remove('active');
    window.gpCloseUsernameModal();
    window.gpTgCloseLightbox();

    if (typeof prevGpLogout === 'function') prevGpLogout();
    var scLogin = document.getElementById('screen-login');
    if (scLogin && scLogin.style.display !== 'flex' && typeof window.logout === 'function') {
      window.logout();
    }
  };
})();
