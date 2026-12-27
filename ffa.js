// ===================== GOONPIGS FREE-FOR-ALL BATTLE MODE (ffa.js) =====================
//
// ============================================================================
//  >>> ১. ডিফিট বাটনের নাম এখানে সিঙ্গেল কোটের ভেতরে নিজে বসাও <<<
// ============================================================================
var FFA_DEFEAT_BTN_TEXT = 'CUMMED(I am a loser)';   // <-- এখানে তোমার পছন্দের বাটনের নাম লেখো (ফাঁকা রাখা হলো)
var FFA_TARGET_SCORE    = 200;  // কত পয়েন্টে জিতবে (ডিফল্ট ২০০)

// ============================================================================
//  নিচের কোডে হাত দেওয়ার দরকার নেই (Free-For-All 200 Engine)
// ============================================================================
(function () {
  var ffaPollTimer = null;
  var ffaState = null;
  var ffaActive = false;
  var lastVsKey = '';
  var lastRevealKey = '';
  var lastP1MediaKey = '';
  var lastP2MediaKey = '';
  var ffaSliderVal = 5;
  var isUploading = false;

  // 1. Inject CSS for Mode Switcher + Dramatic FFA Arena
  var style = document.createElement('style');
  style.textContent = [
    /* Mode Switcher button added to Battle Header & Mobile Bar */
    '.ffa-mode-launch-btn { padding: 7px 14px; border: none; border-radius: 10px; background: linear-gradient(90deg, #f59e0b, #ec4899, #9333ea); color: #fff; font-size: 12px; font-weight: 900; letter-spacing: 0.4px; cursor: pointer; box-shadow: 0 0 18px rgba(236,72,153,0.45); transition: transform 0.12s, opacity 0.12s; }',
    '.ffa-mode-launch-btn:hover { transform: scale(1.03); opacity: 0.94; }',

    /* Fullscreen FFA Mode Overlay (replaces Chat + Deck while active — NO text chat!) */
    '#ffa-shell { display: none; position: fixed; inset: 0; z-index: 80; flex-direction: column; background: radial-gradient(circle at 50% 0%, #240b2c 0%, #09090b 60%); color: #f4f4f5; overflow: hidden; }',
    '#ffa-shell.active { display: flex; }',

    /* Top Bar + 200-Point Race Progress */
    '.ffa-topbar { background: rgba(24,24,27,0.96); border-bottom: 1px solid #27272a; padding: 12px 18px; flex-shrink: 0; }',
    '.ffa-top-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; max-width: 1180px; margin: 0 auto 10px; }',
    '.ffa-title { font-size: 17px; font-weight: 900; letter-spacing: 1px; background: linear-gradient(90deg, #fbbf24, #f472b6, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }',
    '.ffa-back-btn { padding: 7px 13px; border: 1px solid #3f3f46; border-radius: 9px; background: #27272a; color: #e4e4e7; font-size: 12px; font-weight: 700; cursor: pointer; }',
    '.ffa-back-btn:hover { background: #3f3f46; }',

    /* Race-to-200 Dual Progress Bar */
    '.ffa-race-wrap { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 14px; }',
    '.ffa-race-player { display: flex; flex-direction: column; gap: 5px; }',
    '.ffa-race-meta { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; font-weight: 800; }',
    '.ffa-race-track { height: 12px; background: #09090b; border: 1px solid #27272a; border-radius: 999px; overflow: hidden; }',
    '.ffa-race-fill-p1 { height: 100%; width: 0%; background: linear-gradient(90deg, #db2777, #f472b6); transition: width 0.7s cubic-bezier(0.22, 1, 0.36, 1); box-shadow: 0 0 14px rgba(236,72,153,0.7); }',
    '.ffa-race-fill-p2 { height: 100%; width: 0%; background: linear-gradient(90deg, #7c3aed, #c084fc); transition: width 0.7s cubic-bezier(0.22, 1, 0.36, 1); box-shadow: 0 0 14px rgba(168,85,247,0.7); }',
    '.ffa-vs-pill { padding: 5px 12px; border-radius: 999px; background: linear-gradient(135deg, #db2777, #9333ea); color: #fff; font-size: 11px; font-weight: 900; letter-spacing: 1px; box-shadow: 0 0 20px rgba(219,39,119,0.5); }',

    /* Main Scroll Body */
    '.ffa-body { flex: 1; overflow-y: auto; padding: 20px 18px; }',
    '.ffa-inner { max-width: 1180px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }',
    '.ffa-warn { display: none; padding: 11px 14px; border-radius: 12px; background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.4); color: #fbbf24; font-size: 12px; text-align: center; }',

    /* Seats */
    '.ffa-seats { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }',
    '.ffa-seat { background: #18181b; border: 1px solid #27272a; border-radius: 16px; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 10px; }',
    '.ffa-seat.me { border-color: #ec4899; box-shadow: 0 0 18px rgba(236,72,153,0.18); }',
    '.ffa-join-btn { padding: 8px 16px; border: none; border-radius: 10px; background: linear-gradient(90deg, #db2777, #9333ea); color: #fff; font-size: 12px; font-weight: 800; cursor: pointer; }',

    /* Upload Dropzone */
    '.ffa-upload-stage { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }',
    '.ffa-drop-card { background: #18181b; border: 2px dashed #3f3f46; border-radius: 20px; padding: 28px 20px; text-align: center; transition: border-color 0.2s, background 0.2s; }',
    '.ffa-drop-card.mine { border-color: #ec4899; cursor: pointer; }',
    '.ffa-drop-card.mine:hover, .ffa-drop-card.dragover { background: rgba(219,39,119,0.08); border-color: #f472b6; }',
    '.ffa-drop-card.ready { border-style: solid; border-color: #10b981; background: rgba(16,185,129,0.08); }',
    '.ffa-progress-bar { width: 100%; height: 8px; background: #09090b; border-radius: 999px; overflow: hidden; margin-top: 12px; display: none; }',
    '.ffa-progress-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #ec4899, #fbbf24); transition: width 0.12s; }',

    /* Dramatic VS Stage */
    '@keyframes ffaSlamLeft { 0% { opacity: 0; transform: translateX(-60px) scale(0.92); } 100% { opacity: 1; transform: translateX(0) scale(1); } }',
    '@keyframes ffaSlamRight { 0% { opacity: 0; transform: translateX(60px) scale(0.92); } 100% { opacity: 1; transform: translateX(0) scale(1); } }',
    '@keyframes ffaVsFlash { 0% { opacity: 0; transform: scale(2.4); } 25% { opacity: 1; transform: scale(1); } 80% { opacity: 1; transform: scale(1.06); } 100% { opacity: 0; transform: scale(1.3); } }',
    '@keyframes ffaPulseVs { 0%, 100% { transform: scale(1); box-shadow: 0 0 24px rgba(236,72,153,0.6); } 50% { transform: scale(1.08); box-shadow: 0 0 42px rgba(251,191,36,0.9); } }',
    '@keyframes ffaPopScore { 0% { opacity: 0; transform: scale(0.6) translateY(20px); } 70% { opacity: 1; transform: scale(1.08) translateY(-4px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }',

    '.ffa-vs-stage { display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: start; }',
    '.ffa-slam-left { animation: ffaSlamLeft 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards; }',
    '.ffa-slam-right { animation: ffaSlamRight 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards; }',
    '.ffa-vs-center { align-self: center; width: 58px; height: 58px; border-radius: 50%; background: linear-gradient(135deg, #f59e0b, #db2777, #7c3aed); display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 900; font-style: italic; color: #fff; animation: ffaPulseVs 2s infinite; border: 2px solid #fff; }',

    '.ffa-media-card { background: linear-gradient(145deg, #27272a, #18181b); border: 2px solid #ec4899; border-radius: 20px; overflow: hidden; box-shadow: 0 18px 45px rgba(236,72,153,0.22); }',
    '.ffa-media-card.p2 { border-color: #a855f7; box-shadow: 0 18px 45px rgba(168,85,247,0.22); }',
    '.ffa-media-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 11px 14px; background: linear-gradient(90deg, rgba(219,39,119,0.24), rgba(147,51,234,0.2)); border-bottom: 1px solid rgba(255,255,255,0.08); }',
    '.ffa-media-wrap { position: relative; background: #000; width: 100%; display: flex; align-items: center; justify-content: center; }',
    '.ffa-media-wrap img, .ffa-media-wrap video { width: 100%; height: auto; max-height: 540px; object-fit: contain; display: block; filter: none !important; opacity: 1 !important; pointer-events: none; user-select: none; }',
    '.ffa-shield { position: absolute; inset: 0; z-index: 5; }',
    '.ffa-sound-btn { padding: 3px 10px; border-radius: 999px; border: 1px solid #fbbf24; background: #db2777; color: #fff; font-size: 11px; font-weight: 800; cursor: pointer; }',

    /* Fullscreen Dramatic VS Splash */
    '#ffa-vs-splash { display: none; position: fixed; inset: 0; z-index: 150; background: radial-gradient(circle, rgba(219,39,119,0.45) 0%, rgba(9,9,11,0.96) 70%); align-items: center; justify-content: center; flex-direction: column; text-align: center; pointer-events: none; }',
    '#ffa-vs-splash.show { display: flex; animation: ffaVsFlash 1.7s ease-out forwards; }',

    /* Rating Box */
    '.ffa-rate-box { margin-top: 12px; background: #18181b; border: 1px solid rgba(236,72,153,0.5); border-radius: 16px; padding: 14px 16px; }',
    '.ffa-rate-num { font-size: 28px; font-weight: 900; color: #fbbf24; line-height: 1; }',
    '.ffa-slider { width: 100%; accent-color: #ec4899; height: 9px; cursor: pointer; margin: 10px 0 8px; }',
    '.ffa-ticks { display: flex; justify-content: space-between; font-size: 10px; color: #71717a; font-weight: 700; margin-bottom: 12px; }',
    '.ffa-lock-btn { width: 100%; padding: 12px; border: none; border-radius: 12px; background: linear-gradient(90deg, #db2777, #9333ea); color: #fff; font-size: 14px; font-weight: 900; cursor: pointer; }',
    '.ffa-locked-pill { margin-top: 12px; padding: 12px; border-radius: 14px; background: rgba(16,185,129,0.14); border: 1px solid rgba(16,185,129,0.45); color: #34d399; font-size: 13px; font-weight: 800; text-align: center; }',

    /* Dramatic Round Score Reveal */
    '.ffa-reveal-banner { background: linear-gradient(135deg, rgba(245,158,11,0.16), rgba(219,39,119,0.22), rgba(147,51,234,0.22)); border: 2px solid #fbbf24; border-radius: 20px; padding: 22px; text-align: center; animation: ffaPopScore 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards; }',
    '.ffa-reveal-grid { display: grid; grid-template-columns: 1fr auto 1fr; gap: 14px; align-items: center; max-width: 640px; margin: 14px auto 18px; }',
    '.ffa-gain-card { background: rgba(9,9,11,0.85); border: 1px solid #3f3f46; border-radius: 16px; padding: 16px; }',
    '.ffa-gain-big { font-size: 40px; font-weight: 900; line-height: 1.1; background: linear-gradient(90deg, #fbbf24, #f472b6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }',

    /* Victory Screen */
    '.ffa-victory { background: linear-gradient(135deg, rgba(245,158,11,0.2), rgba(219,39,119,0.28), rgba(147,51,234,0.28)); border: 2px solid #fbbf24; border-radius: 22px; padding: 30px 22px; text-align: center; animation: ffaPopScore 0.55s ease-out forwards; }',

    /* Bottom Controls (NO chat input — only Next Round, Reset, and Customizable Defeat Button) */
    '.ffa-footer { background: #18181b; border-top: 1px solid #27272a; padding: 12px 18px; flex-shrink: 0; }',
    '.ffa-footer-inner { max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }',
    '.ffa-next-btn { padding: 12px 26px; border: none; border-radius: 12px; background: linear-gradient(90deg, #10b981, #059669); color: #fff; font-size: 14px; font-weight: 900; cursor: pointer; box-shadow: 0 0 20px rgba(16,185,129,0.4); }',
    '.ffa-defeat-btn { min-width: 145px; min-height: 44px; padding: 10px 24px; border: none; border-radius: 12px; background: linear-gradient(90deg, #dc2626, #991b1b); color: #fff; font-size: 15px; font-weight: 900; letter-spacing: 1px; cursor: pointer; box-shadow: 0 0 22px rgba(220,38,38,0.5); }',
    '.ffa-defeat-btn:hover { background: linear-gradient(90deg, #ef4444, #b91c1c); }',

    '@media (max-width: 860px) {',
    '  .ffa-race-wrap { grid-template-columns: 1fr; gap: 8px; }',
    '  .ffa-vs-pill { justify-self: center; }',
    '  .ffa-seats, .ffa-upload-stage, .ffa-vs-stage, .ffa-reveal-grid { grid-template-columns: 1fr; }',
    '  .ffa-vs-center { margin: 4px auto; }',
    '}'
  ].join('\n');
  document.head.appendChild(style);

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
    if (typeof safeGet === 'function' && typeof NAME_KEY !== 'undefined') {
      var n = safeGet(NAME_KEY);
      if (n) return n;
    }
    var em = myEmail();
    return em ? em.split('@')[0] : 'Player';
  }

  function getSeat(st) {
    if (!st) return 0;
    var me = myEmail();
    if (st.p1_email && st.p1_email.toLowerCase() === me) return 1;
    if (st.p2_email && st.p2_email.toLowerCase() === me) return 2;
    return 0;
  }

  // 2. Inject Launch Button in Battle Header + Mobile Bar + Build #ffa-shell
  function mountFFA() {
    // Button in Battle Header
    var bHeader = document.querySelector('#battle-shell .battle-header');
    if (bHeader && !document.getElementById('ffa-open-btn')) {
      var launchBtn = document.createElement('button');
      launchBtn.id = 'ffa-open-btn';
      launchBtn.className = 'ffa-mode-launch-btn';
      launchBtn.textContent = '\u26A1 Free-For-All (200)';
      launchBtn.onclick = function () { window.gpOpenFFA(); };
      bHeader.appendChild(launchBtn);
    }

    // Mobile tab button
    var mTabs = document.querySelector('.gp-mobile-tabs');
    if (mTabs && !document.getElementById('mtab-ffa')) {
      var mBtn = document.createElement('button');
      mBtn.id = 'mtab-ffa';
      mBtn.className = 'gp-mobile-tab-btn';
      mBtn.textContent = '\u26A1 FFA 200';
      mBtn.onclick = function () { window.gpOpenFFA(); };
      mTabs.appendChild(mBtn);
    }

    // Main FFA Shell
    if (!document.getElementById('ffa-shell')) {
      var defeatLabel = (FFA_DEFEAT_BTN_TEXT && FFA_DEFEAT_BTN_TEXT.trim())
        ? esc(FFA_DEFEAT_BTN_TEXT)
        : '&nbsp;';

      var shell = document.createElement('div');
      shell.id = 'ffa-shell';
      shell.innerHTML = ''
        + '<div class="ffa-topbar">'
        + '  <div class="ffa-top-row">'
        + '    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">'
        + '      <div class="ffa-title">\u26A1 FREE-FOR-ALL BATTLE &bull; <span id="ffa-round-tag">ROUND 1</span></div>'
        + '      <span style="font-size:11px;color:#a1a1aa;background:#09090b;border:1px solid #27272a;padding:3px 9px;border-radius:999px;">First to ' + FFA_TARGET_SCORE + ' pts &bull; No Chat, Pure Rating</span>'
        + '    </div>'
        + '    <button class="ffa-back-btn" onclick="window.gpCloseFFA()">&#8592; Back to Chat &amp; Deck</button>'
        + '  </div>'
        + '  <div class="ffa-race-wrap">'
        + '    <div class="ffa-race-player">'
        + '      <div class="ffa-race-meta"><span id="ffa-p1-name" style="color:#f472b6;">Player 1</span><span><strong id="ffa-p1-score" style="color:#fff;font-size:15px;">0</strong> <span style="color:#71717a;">/ ' + FFA_TARGET_SCORE + '</span></span></div>'
        + '      <div class="ffa-race-track"><div id="ffa-p1-bar" class="ffa-race-fill-p1"></div></div>'
        + '    </div>'
        + '    <div class="ffa-vs-pill">VS</div>'
        + '    <div class="ffa-race-player">'
        + '      <div class="ffa-race-meta"><span id="ffa-p2-name" style="color:#c084fc;">Player 2</span><span><strong id="ffa-p2-score" style="color:#fff;font-size:15px;">0</strong> <span style="color:#71717a;">/ ' + FFA_TARGET_SCORE + '</span></span></div>'
        + '      <div class="ffa-race-track"><div id="ffa-p2-bar" class="ffa-race-fill-p2"></div></div>'
        + '    </div>'
        + '  </div>'
        + '</div>'
        + '<div class="ffa-body">'
        + '  <div class="ffa-inner">'
        + '    <div id="ffa-warn" class="ffa-warn"></div>'
        + '    <div id="ffa-victory-box" style="display:none;"></div>'
        + '    <div id="ffa-seats-box" class="ffa-seats"></div>'
        + '    <div id="ffa-reveal-box" style="display:none;"></div>'
        + '    <div id="ffa-upload-box" style="display:none;"></div>'
        + '    <div id="ffa-vs-box" style="display:none;">'
        + '      <div class="ffa-vs-stage">'
        + '        <div id="ffa-col-p1">'
        + '          <div id="ffa-card-p1"></div>'
        + '          <div id="ffa-rate-p1"></div>'
        + '        </div>'
        + '        <div class="ffa-vs-center">VS</div>'
        + '        <div id="ffa-col-p2">'
        + '          <div id="ffa-card-p2"></div>'
        + '          <div id="ffa-rate-p2"></div>'
        + '        </div>'
        + '      </div>'
        + '    </div>'
        + '  </div>'
        + '</div>'
        + '<div class="ffa-footer">'
        + '  <div class="ffa-footer-inner">'
        + '    <div style="display:flex;gap:10px;flex-wrap:wrap;">'
        + '      <button id="ffa-next-btn" class="ffa-next-btn" style="display:none;" onclick="window.gpFFANextRound()">Next Round &#8594;</button>'
        + '      <button class="ffa-back-btn" onclick="window.gpFFAReset()">Reset 200-Pt Match</button>'
        + '    </div>'
        + '    <button id="ffa-defeat-btn" class="ffa-defeat-btn" style="display:none;" onclick="window.gpFFADefeat()">' + defeatLabel + '</button>'
        + '  </div>'
        + '</div>'
        + '<input id="ffa-file-input" type="file" accept="image/*,video/*" style="display:none;" />';
      document.body.appendChild(shell);

      var fileInput = document.getElementById('ffa-file-input');
      if (fileInput) {
        fileInput.addEventListener('change', function () {
          if (fileInput.files && fileInput.files[0]) {
            handleFileUpload(fileInput.files[0]);
            fileInput.value = '';
          }
        });
      }
    }

    // Dramatic Fullscreen VS Splash
    if (!document.getElementById('ffa-vs-splash')) {
      var splash = document.createElement('div');
      splash.id = 'ffa-vs-splash';
      splash.innerHTML = ''
        + '<div style="font-size:14px;font-weight:900;letter-spacing:4px;color:#fbbf24;text-transform:uppercase;margin-bottom:8px;">BOTH LOCKED IN</div>'
        + '<div id="ffa-splash-names" style="font-size:36px;font-weight:900;color:#fff;text-shadow:0 0 30px rgba(236,72,153,0.9);">P1 VS P2</div>'
        + '<div style="font-size:74px;font-weight:900;font-style:italic;background:linear-gradient(90deg,#fbbf24,#f472b6,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1.05;">VERSUS!</div>';
      document.body.appendChild(splash);
    }
  }

  function showFFAWarn(msg) {
    var el = document.getElementById('ffa-warn');
    if (!el) return;
    if (!msg) { el.style.display = 'none'; return; }
    el.textContent = msg;
    el.style.display = 'block';
  }

  function triggerVsSplash(p1Name, p2Name) {
    var splash = document.getElementById('ffa-vs-splash');
    var namesEl = document.getElementById('ffa-splash-names');
    if (!splash) return;
    if (namesEl) namesEl.textContent = (p1Name || 'P1') + '  \u26A1  ' + (p2Name || 'P2');
    splash.classList.remove('show');
    void splash.offsetWidth; // restart animation
    splash.classList.add('show');
    setTimeout(function () { splash.classList.remove('show'); }, 1750);
  }

  // ===== FAST IMAGE COMPRESSION (Makes photo uploads instant!) =====
  function compressImageIfPossible(file) {
    return new Promise(function (resolve) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0 || file.type === 'image/gif') {
        resolve({ blob: file, ext: (file.name.split('.').pop() || 'bin').toLowerCase(), mime: file.type || 'application/octet-stream' });
        return;
      }
      var img = new Image();
      var objUrl = URL.createObjectURL(file);
      img.onload = function () {
        URL.revokeObjectURL(objUrl);
        var maxSide = 1280;
        var w = img.width;
        var h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w > h) { h = Math.round(h * maxSide / w); w = maxSide; }
          else { w = Math.round(w * maxSide / h); h = maxSide; }
        }
        var canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        canvas.toBlob(function (blob) {
          if (blob && blob.size < file.size) {
            resolve({ blob: blob, ext: 'webp', mime: 'image/webp' });
          } else {
            canvas.toBlob(function (jpgBlob) {
              if (jpgBlob && jpgBlob.size < file.size) {
                resolve({ blob: jpgBlob, ext: 'jpg', mime: 'image/jpeg' });
              } else {
                resolve({ blob: file, ext: (file.name.split('.').pop() || 'jpg').toLowerCase(), mime: file.type });
              }
            }, 'image/jpeg', 0.84);
          }
        }, 'image/webp', 0.82);
      };
      img.onerror = function () {
        URL.revokeObjectURL(objUrl);
        resolve({ blob: file, ext: (file.name.split('.').pop() || 'jpg').toLowerCase(), mime: file.type });
      };
      img.src = objUrl;
    });
  }

  // ===== UPLOAD TO SUPABASE STORAGE (WITH LIVE PROGRESS BAR) =====
  function handleFileUpload(file) {
    if (isUploading || !ffaState) return;
    var seat = getSeat(ffaState);
    if (seat === 0) {
      alert('আগে Join P1 অথবা Join P2 দিয়ে সিটে বসো!');
      return;
    }

    var isVideo = file.type && file.type.indexOf('video/') === 0;
    var isImage = file.type && file.type.indexOf('image/') === 0;
    if (!isVideo && !isImage) {
      showFFAWarn('শুধুমাত্র ছবি (JPG/PNG/GIF/WEBP) অথবা ভিডিও (MP4/WEBM/MOV) আপলোড করা যাবে।');
      return;
    }

    // Supabase Free Storage limit per file is 50MB
    if (file.size > 50 * 1024 * 1024) {
      showFFAWarn('ফাইলটি 50MB-এর চেয়ে বড়! ফ্রি টিয়ারে সর্বোচ্চ 50MB পর্যন্ত ভিডিও আপলোড করা যায়।');
      return;
    }

    isUploading = true;
    showFFAWarn('');
    setUploadProgress(5, isImage ? 'Optimizing photo...' : 'Uploading video...');

    compressImageIfPossible(file).then(function (prepared) {
      var safeExt = prepared.ext.replace(/[^a-z0-9]/g, '') || (isVideo ? 'mp4' : 'webp');
      var filePath = 'r' + (ffaState.round_num || 1) + '_p' + seat + '_' + Date.now() + '.' + safeExt;
      var uploadUrl = SUPABASE_URL + '/storage/v1/object/ffa-media/' + filePath;

      var xhr = new XMLHttpRequest();
      xhr.open('POST', uploadUrl, true);
      xhr.setRequestHeader('apikey', SUPABASE_KEY);
      xhr.setRequestHeader('Authorization', 'Bearer ' + currentToken);
      xhr.setRequestHeader('Content-Type', prepared.mime);
      xhr.setRequestHeader('x-upsert', 'true');

      xhr.upload.onprogress = function (e) {
        if (e.lengthComputable) {
          var pct = Math.min(98, Math.round((e.loaded / e.total) * 100));
          setUploadProgress(pct, 'Uploading... ' + pct + '%');
        }
      };

      xhr.onload = function () {
        isUploading = false;
        if (xhr.status >= 200 && xhr.status < 300) {
          setUploadProgress(100, 'Done!');
          var publicUrl = SUPABASE_URL + '/storage/v1/object/public/ffa-media/' + filePath;
          var mediaObj = {
            url: publicUrl,
            type: isVideo ? 'video' : 'image',
            uploaded_at: new Date().toISOString()
          };
          var patch = (seat === 1) ? { p1_media: mediaObj } : { p2_media: mediaObj };
          patchFFA(patch);
        } else {
          setUploadProgress(0, '');
          showFFAWarn('Upload failed (' + xhr.status + '): Supabase-এ FFA SQL কোডটা রান করা আছে কিনা চেক করো। ' + xhr.responseText);
        }
      };

      xhr.onerror = function () {
        isUploading = false;
        setUploadProgress(0, '');
        showFFAWarn('Network error during upload. Try again.');
      };

      xhr.send(prepared.blob);
    });
  }

  function setUploadProgress(pct, label) {
    var bar = document.getElementById('ffa-up-bar');
    var fill = document.getElementById('ffa-up-fill');
    var txt = document.getElementById('ffa-up-txt');
    if (bar) bar.style.display = pct > 0 ? 'block' : 'none';
    if (fill) fill.style.width = pct + '%';
    if (txt && label) txt.textContent = label;
  }

  // Allow Ctrl+V pasting screenshots/images directly in FFA mode!
  window.addEventListener('paste', function (e) {
    if (!ffaActive || !ffaState || isUploading) return;
    if (ffaState.status === 'finished') return;
    var seat = getSeat(ffaState);
    if (seat === 0) return;
    var myMedia = (seat === 1) ? ffaState.p1_media : ffaState.p2_media;
    if (myMedia) return;

    var items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (var i = 0; i < items.length; i++) {
      if (items[i].type && (items[i].type.indexOf('image/') === 0 || items[i].type.indexOf('video/') === 0)) {
        var f = items[i].getAsFile();
        if (f) {
          e.preventDefault();
          handleFileUpload(f);
          return;
        }
      }
    }
  });

  // ===== SUPABASE SYNC =====
  function fetchFFAState() {
    if (!currentToken || !ffaActive) return;
    fetch(SUPABASE_URL + '/rest/v1/ffa_battle?id=eq.1&select=*', {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken
      }
    }).then(function (r) {
      if (r.status === 401) {
        showFFAWarn('Session expired. Logout and sign in again.');
        return null;
      }
      if (!r.ok) {
        showFFAWarn('FFA Battle database not ready yet. Run the FFA SQL query in Supabase SQL Editor first.');
        return null;
      }
      showFFAWarn('');
      return r.json();
    }).then(function (rows) {
      if (!rows || rows.length === 0) return;
      ffaState = rows[0];
      renderFFA(ffaState);
    }).catch(function () {});
  }

  function patchFFA(fields) {
    fields.updated_at = new Date().toISOString();
    return fetch(SUPABASE_URL + '/rest/v1/ffa_battle?id=eq.1', {
      method: 'PATCH',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify(fields)
    }).then(function (r) {
      if (!r.ok) {
        r.text().then(function (t) { showFFAWarn('Update error (' + r.status + '): ' + t); });
        return null;
      }
      return r.json();
    }).then(function (rows) {
      if (rows && rows.length > 0) {
        ffaState = rows[0];
        renderFFA(ffaState);
      }
    }).catch(function () {
      showFFAWarn('Network error updating FFA Battle.');
    });
  }

  // Lock video playback inside FFA cards
  function lockFFAVideo(videoEl, soundBtn) {
    if (!videoEl) return;
    videoEl._audioLocked = false;
    videoEl.muted = false;
    videoEl.volume = 1.0;

    videoEl.addEventListener('volumechange', function () {
      if (videoEl._audioLocked && (videoEl.muted || videoEl.volume < 1.0)) {
        videoEl.muted = false;
        videoEl.volume = 1.0;
      }
    });
    videoEl.addEventListener('pause', function () {
      if (!videoEl.ended) {
        try { videoEl.play(); } catch (e) {}
      }
    });

    var p = videoEl.play();
    if (p && typeof p.then === 'function') {
      p.then(function () {
        videoEl._audioLocked = true;
      }).catch(function () {
        videoEl._audioLocked = false;
        videoEl.muted = true;
        try { videoEl.play(); } catch (e) {}
        if (soundBtn) soundBtn.style.display = 'inline-block';
      });
    } else {
      videoEl._audioLocked = true;
    }
  }

  window.gpFFAUnlockSound = function (slotNum, btn) {
    var v = document.getElementById('ffa-vid-p' + slotNum);
    if (v) {
      v.muted = false;
      v.volume = 1.0;
      v._audioLocked = true;
      try { v.play(); } catch (e) {}
    }
    if (btn) btn.style.display = 'none';
  };

  function renderFFACard(slotNum, mediaObj, ownerName, roundNum) {
    var box = document.getElementById('ffa-card-p' + slotNum);
    if (!box) return;

    var key = roundNum + '|' + (mediaObj ? mediaObj.url : 'none');
    if (slotNum === 1 && key === lastP1MediaKey) return;
    if (slotNum === 2 && key === lastP2MediaKey) return;

    if (slotNum === 1) lastP1MediaKey = key;
    if (slotNum === 2) lastP2MediaKey = key;

    if (!mediaObj) {
      box.innerHTML = '';
      return;
    }

    var isVideo = (mediaObj.type === 'video');
    var mediaHtml = isVideo
      ? '<video id="ffa-vid-p' + slotNum + '" src="' + esc(mediaObj.url) + '" autoplay loop playsinline preload="auto" disablePictureInPicture controlsList="nodownload noplaybackrate nofullscreen"></video><div class="ffa-shield" oncontextmenu="return false"></div>'
      : '<img src="' + esc(mediaObj.url) + '" alt="Round ' + roundNum + '" />';

    var soundBtn = isVideo
      ? '<button id="ffa-snd-p' + slotNum + '" class="ffa-sound-btn" style="display:none;" onclick="window.gpFFAUnlockSound(' + slotNum + ', this)">&#128266; Sound</button>'
      : '';

    var animClass = (slotNum === 1) ? 'ffa-slam-left' : 'ffa-slam-right';
    box.innerHTML = ''
      + '<div class="ffa-media-card ' + (slotNum === 2 ? 'p2 ' : '') + animClass + '">'
      + '  <div class="ffa-media-head">'
      + '    <div style="font-size:14px;font-weight:900;color:#fff;">' + esc(ownerName || ('Player ' + slotNum)) + '</div>'
      + '    <div style="display:flex;align-items:center;gap:6px;">'
      +        soundBtn
      + '      <span style="font-size:10px;font-weight:800;text-transform:uppercase;color:#fbbf24;background:rgba(0,0,0,0.45);padding:3px 8px;border-radius:999px;">' + (isVideo ? 'VIDEO' : 'PHOTO') + '</span>'
      + '    </div>'
      + '  </div>'
      + '  <div class="ffa-media-wrap" oncontextmenu="return false">' + mediaHtml + '</div>'
      + '</div>';

    if (isVideo) {
      lockFFAVideo(
        document.getElementById('ffa-vid-p' + slotNum),
        document.getElementById('ffa-snd-p' + slotNum)
      );
    }
  }

  function renderFFARater(targetSlotNum, st, seat) {
    // targetSlotNum = 2 -> P2's card rated by P1 (stored in p1_rating_given)
    // targetSlotNum = 1 -> P1's card rated by P2 (stored in p2_rating_given)
    var box = document.getElementById('ffa-rate-p' + targetSlotNum);
    if (!box) return;

    var ownerName = (targetSlotNum === 1) ? (st.p1_name || 'Player 1') : (st.p2_name || 'Player 2');
    var ratingForThisCard = (targetSlotNum === 1) ? st.p2_rating_given : st.p1_rating_given;
    var shouldIRate = (st.status !== 'finished') && ((targetSlotNum === 2 && seat === 1) || (targetSlotNum === 1 && seat === 2));

    if (st.round_scored) {
      box.innerHTML = '<div class="ffa-locked-pill">Scored: <strong style="color:#fbbf24;font-size:16px;">+' + ratingForThisCard + ' / 10</strong> to ' + esc(ownerName) + '</div>';
      return;
    }

    if (ratingForThisCard !== null && ratingForThisCard !== undefined) {
      box.innerHTML = '<div class="ffa-locked-pill">&#10003; Rating Locked! Waiting for other player to reveal scores...</div>';
      return;
    }

    if (!shouldIRate) {
      box.innerHTML = '<div style="margin-top:12px;text-align:center;font-size:12px;color:#a1a1aa;padding:10px;background:rgba(24,24,27,0.7);border-radius:12px;">Waiting for opponent to rate your upload...</div>';
      return;
    }

    // Do not overwrite slider while player is dragging it
    if (document.getElementById('ffa-slider-' + targetSlotNum)) return;

    ffaSliderVal = 5;
    box.innerHTML = ''
      + '<div class="ffa-rate-box">'
      + '  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">'
      + '    <div>'
      + '      <div style="font-size:12px;font-weight:900;color:#fff;letter-spacing:0.6px;">RATE THIS UPLOAD</div>'
      + '      <div style="font-size:11px;color:#a1a1aa;">Drag 1 to 10 (points go to ' + esc(ownerName) + ')</div>'
      + '    </div>'
      + '    <div id="ffa-sval-' + targetSlotNum + '" class="ffa-rate-num">5<span style="font-size:13px;color:#a1a1aa;">/10</span></div>'
      + '  </div>'
      + '  <input id="ffa-slider-' + targetSlotNum + '" class="ffa-slider" type="range" min="1" max="10" step="1" value="5" oninput="window.gpFFASlide(' + targetSlotNum + ', this.value)" />'
      + '  <div class="ffa-ticks"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span></div>'
      + '  <button class="ffa-lock-btn" onclick="window.gpFFALockRating(' + targetSlotNum + ')">Lock In Rating (<span id="ffa-bval-' + targetSlotNum + '">5</span>/10)</button>'
      + '</div>';
  }

  function renderFFA(st) {
    var seat = getSeat(st);
    var target = st.target_score || FFA_TARGET_SCORE;
    var p1Score = st.p1_score || 0;
    var p2Score = st.p2_score || 0;

    // Top Race-to-200 Bars
    var rTag = document.getElementById('ffa-round-tag');
    if (rTag) rTag.textContent = (st.status === 'finished') ? 'MATCH OVER' : ('ROUND ' + (st.round_num || 1));

    document.getElementById('ffa-p1-name').textContent = (st.p1_name || 'Player 1') + (seat === 1 ? ' (You)' : '');
    document.getElementById('ffa-p2-name').textContent = (st.p2_name || 'Player 2') + (seat === 2 ? ' (You)' : '');
    document.getElementById('ffa-p1-score').textContent = p1Score;
    document.getElementById('ffa-p2-score').textContent = p2Score;
    document.getElementById('ffa-p1-bar').style.width = Math.min(100, Math.round((p1Score / target) * 100)) + '%';
    document.getElementById('ffa-p2-bar').style.width = Math.min(100, Math.round((p2Score / target) * 100)) + '%';

    // Seats Bar
    var seatsBox = document.getElementById('ffa-seats-box');
    var bothSeated = !!(st.p1_email && st.p2_email);
    if (seatsBox) {
      if (bothSeated && st.status !== 'finished') {
        seatsBox.style.display = 'none';
      } else {
        seatsBox.style.display = 'grid';
        var p1S = st.p1_email
          ? '<div><div style="font-size:10px;color:#f472b6;font-weight:800;">PLAYER 1</div><div style="font-size:15px;font-weight:900;">' + esc(st.p1_name) + (seat === 1 ? ' (You)' : '') + '</div></div>'
          : '<div><div style="font-size:10px;color:#71717a;font-weight:800;">PLAYER 1</div><div style="font-size:13px;color:#a1a1aa;">Open Seat</div></div>'
            + (seat === 0 ? '<button class="ffa-join-btn" onclick="window.gpFFAJoin(1)">Join P1</button>' : '');

        var p2S = st.p2_email
          ? '<div><div style="font-size:10px;color:#c084fc;font-weight:800;">PLAYER 2</div><div style="font-size:15px;font-weight:900;">' + esc(st.p2_name) + (seat === 2 ? ' (You)' : '') + '</div></div>'
          : '<div><div style="font-size:10px;color:#71717a;font-weight:800;">PLAYER 2</div><div style="font-size:13px;color:#a1a1aa;">Open Seat</div></div>'
            + (seat === 0 ? '<button class="ffa-join-btn" onclick="window.gpFFAJoin(2)">Join P2</button>' : '');

        seatsBox.innerHTML = ''
          + '<div class="ffa-seat' + (seat === 1 ? ' me' : '') + '">' + p1S + '</div>'
          + '<div class="ffa-seat' + (seat === 2 ? ' me' : '') + '">' + p2S + '</div>';
      }
    }

    var victoryBox = document.getElementById('ffa-victory-box');
    var uploadBox = document.getElementById('ffa-upload-box');
    var vsBox = document.getElementById('ffa-vs-box');
    var revealBox = document.getElementById('ffa-reveal-box');
    var nextBtn = document.getElementById('ffa-next-btn');
    var defeatBtn = document.getElementById('ffa-defeat-btn');

    // 1. FINISHED / VICTORY STATE
    if (st.status === 'finished') {
      uploadBox.style.display = 'none';
      vsBox.style.display = 'none';
      revealBox.style.display = 'none';
      nextBtn.style.display = 'none';
      defeatBtn.style.display = 'none';

      var reasonMsg = (st.win_reason === 'defeat')
        ? (esc(st.loser_name || 'Opponent') + ' hit the defeat button!')
        : ('Reached ' + target + ' points first! Final Score: ' + p1Score + ' vs ' + p2Score);

      victoryBox.style.display = 'block';
      victoryBox.innerHTML = ''
        + '<div class="ffa-victory">'
        + '  <div style="font-size:12px;font-weight:900;letter-spacing:3px;color:#fbbf24;text-transform:uppercase;">CHAMPION CROWNED</div>'
        + '  <div style="font-size:38px;font-weight:900;color:#fff;margin:8px 0;">\uD83C\uDFC6 ' + esc(st.winner_name || 'Winner') + ' WINS!</div>'
        + '  <div style="font-size:14px;color:#e4e4e7;margin-bottom:20px;">' + reasonMsg + '</div>'
        + '  <button class="ffa-join-btn" style="padding:12px 28px;font-size:14px;" onclick="window.gpFFAReset()">Play Another 200-Pt Match</button>'
        + '</div>';
      return;
    }

    victoryBox.style.display = 'none';
    defeatBtn.style.display = (seat > 0 && bothSeated) ? 'inline-block' : 'none';

    if (!bothSeated) {
      uploadBox.style.display = 'none';
      vsBox.style.display = 'none';
      revealBox.style.display = 'none';
      nextBtn.style.display = 'none';
      return;
    }

    var bothUploaded = !!(st.p1_media && st.p2_media);

    // 2. UPLOAD PHASE (Until both players upload a photo or video)
    if (!bothUploaded) {
      vsBox.style.display = 'none';
      revealBox.style.display = 'none';
      nextBtn.style.display = 'none';
      uploadBox.style.display = 'block';

      if (!isUploading) {
        renderUploadStage(st, seat);
      }
      return;
    }

    // 3. BOTH UPLOADED -> DRAMATIC VS MODE & RATING
    uploadBox.style.display = 'none';
    vsBox.style.display = 'block';

    var vsKey = 'r' + st.round_num + '|' + st.p1_media.url + '|' + st.p2_media.url;
    if (vsKey !== lastVsKey && !st.round_scored) {
      lastVsKey = vsKey;
      triggerVsSplash(st.p1_name, st.p2_name);
    }

    renderFFACard(1, st.p1_media, st.p1_name, st.round_num);
    renderFFACard(2, st.p2_media, st.p2_name, st.round_num);

    renderFFARater(1, st, seat);
    renderFFARater(2, st, seat);

    // 4. BOTH RATED -> DRAMATIC ROUND SCORE REVEAL + NEXT ROUND
    if (st.round_scored) {
      nextBtn.style.display = (seat > 0) ? 'inline-block' : 'none';
      var revKey = 'rev|' + st.round_num + '|' + st.p1_score + '|' + st.p2_score;
      revealBox.style.display = 'block';
      if (revKey !== lastRevealKey) {
        lastRevealKey = revKey;
        var g1 = st.last_round_p1_gain || st.p2_rating_given || 0;
        var g2 = st.last_round_p2_gain || st.p1_rating_given || 0;
        var roundLeader = (g1 > g2)
          ? (esc(st.p1_name) + ' dominated Round ' + st.round_num + '!')
          : (g2 > g1 ? (esc(st.p2_name) + ' dominated Round ' + st.round_num + '!') : 'Round ' + st.round_num + ' was a tie!');

        revealBox.innerHTML = ''
          + '<div class="ffa-reveal-banner">'
          + '  <div style="font-size:11px;font-weight:900;letter-spacing:3px;color:#fbbf24;text-transform:uppercase;">ROUND ' + st.round_num + ' RESULTS</div>'
          + '  <div style="font-size:20px;font-weight:900;color:#fff;margin-top:4px;">' + roundLeader + '</div>'
          + '  <div class="ffa-reveal-grid">'
          + '    <div class="ffa-gain-card">'
          + '      <div style="font-size:12px;color:#f472b6;font-weight:800;">' + esc(st.p1_name) + '</div>'
          + '      <div class="ffa-gain-big">+' + g1 + '</div>'
          + '      <div style="font-size:12px;color:#a1a1aa;">Total: <strong style="color:#fff;">' + p1Score + '</strong> / ' + target + '</div>'
          + '    </div>'
          + '    <div style="font-size:18px;font-weight:900;color:#71717a;">VS</div>'
          + '    <div class="ffa-gain-card">'
          + '      <div style="font-size:12px;color:#c084fc;font-weight:800;">' + esc(st.p2_name) + '</div>'
          + '      <div class="ffa-gain-big">+' + g2 + '</div>'
          + '      <div style="font-size:12px;color:#a1a1aa;">Total: <strong style="color:#fff;">' + p2Score + '</strong> / ' + target + '</div>'
          + '    </div>'
          + '  </div>'
          + '  <button class="ffa-next-btn" onclick="window.gpFFANextRound()">Start Round ' + ((st.round_num || 1) + 1) + ' &#8594;</button>'
          + '</div>';
      }
    } else {
      revealBox.style.display = 'none';
      nextBtn.style.display = 'none';
    }
  }

  function renderUploadStage(st, seat) {
    var uploadBox = document.getElementById('ffa-upload-box');
    if (!uploadBox) return;

    function buildSlot(slotNum, name, mediaObj) {
      var isMine = (seat === slotNum);
      if (mediaObj) {
        return ''
          + '<div class="ffa-drop-card ready">'
          + '  <div style="font-size:28px;margin-bottom:8px;">&#10003;</div>'
          + '  <div style="font-size:16px;font-weight:900;color:#34d399;">' + esc(name) + ' &mdash; LOCKED IN!</div>'
          + '  <div style="font-size:12px;color:#a1a1aa;margin-top:6px;">' + (mediaObj.type === 'video' ? 'Video' : 'Photo') + ' uploaded &amp; hidden until both players are ready.</div>'
          + (isMine ? '<button class="ffa-back-btn" style="margin-top:14px;" onclick="window.gpFFAPickFile()">Change File</button>' : '')
          + '</div>';
      }
      if (isMine) {
        return ''
          + '<div id="ffa-my-drop" class="ffa-drop-card mine" onclick="window.gpFFAPickFile()" ondragover="window.gpFFADrag(event, true)" ondragleave="window.gpFFADrag(event, false)" ondrop="window.gpFFADrop(event)">'
          + '  <div style="font-size:32px;margin-bottom:8px;">&#128228;</div>'
          + '  <div style="font-size:17px;font-weight:900;color:#fff;">Upload Your Photo or Video</div>'
          + '  <div id="ffa-up-txt" style="font-size:12px;color:#a1a1aa;margin-top:6px;">Click here, drag &amp; drop, or press Ctrl+V to paste</div>'
          + '  <div style="font-size:11px;color:#f472b6;margin-top:6px;font-weight:700;">Photos auto-optimize for instant upload &bull; Videos up to 50MB</div>'
          + '  <div id="ffa-up-bar" class="ffa-progress-bar"><div id="ffa-up-fill" class="ffa-progress-fill"></div></div>'
          + '</div>';
      }
      return ''
        + '<div class="ffa-drop-card">'
        + '  <div style="font-size:28px;margin-bottom:8px;">&#9203;</div>'
        + '  <div style="font-size:15px;font-weight:800;color:#d4d4d8;">Waiting for ' + esc(name) + '...</div>'
        + '  <div style="font-size:12px;color:#71717a;margin-top:6px;">Dramatic VS starts the instant both upload!</div>'
        + '</div>';
    }

    uploadBox.innerHTML = ''
      + '<div class="ffa-upload-stage">'
      +    buildSlot(1, st.p1_name || 'Player 1', st.p1_media)
      +    buildSlot(2, st.p2_name || 'Player 2', st.p2_media)
      + '</div>';
  }

  // ===== ACTIONS =====
  window.gpOpenFFA = function () {
    ffaActive = true;
    var shell = document.getElementById('ffa-shell');
    if (shell) shell.classList.add('active');
    fetchFFAState();
    stopFFAPolling();
    ffaPollTimer = setInterval(fetchFFAState, 1800);
  };

  window.gpCloseFFA = function () {
    ffaActive = false;
    stopFFAPolling();
    var shell = document.getElementById('ffa-shell');
    if (shell) shell.classList.remove('active');
    // Pause any playing FFA videos when closing
    [1, 2].forEach(function (n) {
      var v = document.getElementById('ffa-vid-p' + n);
      if (v) { v._audioLocked = false; try { v.pause(); } catch (e) {} }
    });
  };

  window.gpFFAPickFile = function () {
    if (isUploading) return;
    var inp = document.getElementById('ffa-file-input');
    if (inp) inp.click();
  };

  window.gpFFADrag = function (e, over) {
    e.preventDefault();
    var el = document.getElementById('ffa-my-drop');
    if (el) el.classList.toggle('dragover', !!over);
  };

  window.gpFFADrop = function (e) {
    e.preventDefault();
    var el = document.getElementById('ffa-my-drop');
    if (el) el.classList.remove('dragover');
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  window.gpFFAJoin = function (seatNum) {
    var patch = { status: 'playing', target_score: FFA_TARGET_SCORE };
    if (seatNum === 1) {
      patch.p1_email = currentEmail || 'player1';
      patch.p1_name = myName();
    } else {
      patch.p2_email = currentEmail || 'player2';
      patch.p2_name = myName();
    }
    patchFFA(patch);
  };

  window.gpFFASlide = function (targetSlotNum, val) {
    ffaSliderVal = parseInt(val, 10) || 5;
    var sv = document.getElementById('ffa-sval-' + targetSlotNum);
    var bv = document.getElementById('ffa-bval-' + targetSlotNum);
    if (sv) sv.innerHTML = ffaSliderVal + '<span style="font-size:13px;color:#a1a1aa;">/10</span>';
    if (bv) bv.textContent = ffaSliderVal;
  };

  window.gpFFALockRating = function (targetSlotNum) {
    if (!ffaState) return;
    var slider = document.getElementById('ffa-slider-' + targetSlotNum);
    var val = slider ? (parseInt(slider.value, 10) || 5) : ffaSliderVal;

    // targetSlotNum = 2 means P1 is rating P2's card -> save in p1_rating_given
    if (targetSlotNum === 2) {
      patchFFA({ p1_rating_given: val });
    } else {
      patchFFA({ p2_rating_given: val });
    }
  };

  window.gpFFANextRound = function () {
    if (!ffaState) return;
    lastP1MediaKey = '';
    lastP2MediaKey = '';
    lastVsKey = '';
    lastRevealKey = '';
    patchFFA({
      round_num: (ffaState.round_num || 1) + 1,
      p1_media: null,
      p2_media: null,
      p1_rating_given: null,
      p2_rating_given: null,
      round_scored: false
    });
  };

  window.gpFFADefeat = function () {
    if (!ffaState) return;
    var btnName = (FFA_DEFEAT_BTN_TEXT && FFA_DEFEAT_BTN_TEXT.trim()) ? FFA_DEFEAT_BTN_TEXT : 'Defeat';
    if (!confirm('Confirm "' + btnName + '"? Your opponent wins the match immediately!')) return;

    var seat = getSeat(ffaState);
    var loser = myName();
    var winner = (seat === 1) ? (ffaState.p2_name || 'Player 2') : (ffaState.p1_name || 'Player 1');

    patchFFA({
      status: 'finished',
      winner_name: winner,
      loser_name: loser,
      win_reason: 'defeat'
    });
  };

  window.gpFFAReset = function () {
    if (!confirm('Reset the Free-For-All 200-pt match, scores, and seats?')) return;
    lastP1MediaKey = '';
    lastP2MediaKey = '';
    lastVsKey = '';
    lastRevealKey = '';
    patchFFA({
      status: 'lobby',
      round_num: 1,
      target_score: FFA_TARGET_SCORE,
      p1_email: null,
      p1_name: null,
      p1_score: 0,
      p1_media: null,
      p1_rating_given: null,
      p2_email: null,
      p2_name: null,
      p2_score: 0,
      p2_media: null,
      p2_rating_given: null,
      last_round_p1_gain: 0,
      last_round_p2_gain: 0,
      round_scored: false,
      winner_name: null,
      loser_name: null,
      win_reason: null
    });
  };

  function stopFFAPolling() {
    if (ffaPollTimer) {
      clearInterval(ffaPollTimer);
      ffaPollTimer = null;
    }
  }

  // Stop FFA cleanly if user logs out
  var origLogout = window.gpLogout;
  window.gpLogout = function () {
    window.gpCloseFFA();
    if (typeof origLogout === 'function') origLogout();
  };

  mountFFA();
})();
