// ===================== GOONPIGS BATTLE MODE (battle.js) =====================
//
// ============================================================================
//  >>> ১. বাটনের নাম ও মিটারের নাম এখান থেকে নিজের মতো বদলে নাও <<<
// ============================================================================
var DEFEAT_BTN_TEXT = 'DEFEAT (I LOST)';   // হার মানার বাটনের নাম এখানে এডিট করো
var METER_TITLE     = 'EDGING METER';      // মিটারের নাম চাইলে এখানে এডিট করো

// ============================================================================
//  >>> ২. এখানে তুমি তোমার নতুন কার্ড (ছবি বা ভিডিও) অ্যাড করবে <<<
// ============================================================================
//  নিয়ম:
//  1. ছবি বা ভিডিও ফাইলটা GitHub-এ (যেখানে index.html আছে) আপলোড করো।
//     যেমন: card1.jpg বা clip1.mp4 (অথবা সরাসরি ইন্টারনেটের লিংকও দিতে পারো)।
//  2. নিচের CARDS_DECK লিস্টে নতুন ১টা লাইন যোগ করো:
//     - ছবির জন্য:   type: 'image'
//     - ভিডিওর জন্য: type: 'video'
//  3. প্রতিটা কার্ডের id যেন আলাদা হয় (যেমন: 'c1', 'c2', 'c3', 'c4'...)।
// ============================================================================
var CARDS_DECK = [
  { id: 'c1', name: 'Scarlett Johansson', type: 'image', src: 'https://cdn.discordapp.com/attachments/1581041020261638289/1582220129956143245/RDT_20260120_192835.mp4?ex=6b31c6d3&is=6b307553&hm=67d7ef222629fba395d9d3337ecae1540db29887fdcc60f532f961afbaddba87&' },
  { id: 'c2', name: 'Card 2 (Demo Photo)', type: 'image', src: 'https://placehold.co/600x800/18181b/a855f7?text=Card+2' },
  { id: 'c3', name: 'Card 3 (Intro Video)', type: 'video', src: './intro.mp4' }
  // নিচে এভাবে নতুন ছবি বা ভিডিও অ্যাড করো (আগের লাইনের শেষে কমা ',' দিতে ভুলো না):
  // ,{ id: 'c4', name: 'Video Card Name', type: 'video', src: './myvideo.mp4' }
  // ,{ id: 'c5', name: 'Photo Card Name', type: 'image', src: './myphoto.jpg' }
];

// ============================================================================
//  নিচের কোডে হাত দেওয়ার দরকার নেই (Battle Mode Engine)
// ============================================================================
(function () {
  var battlePollTimer = null;
  var currentState = null;
  var lastP1CardKey = '';
  var lastP2CardKey = '';
  var currentSliderVal = 5;

  // 1. Inject Split-Screen + Battle Mode CSS
  var style = document.createElement('style');
  style.textContent = [
    /* Split-Screen Layout on Desktop: Left = Chat, Right = Battle Mode */
    '#screen-chat { padding: 0 !important; flex-direction: row !important; height: 100vh !important; align-items: stretch !important; justify-content: stretch !important; overflow: hidden; }',
    '.chat-shell { width: 36% !important; min-width: 300px; max-width: 440px !important; margin: 0 !important; height: 100vh !important; flex-shrink: 0; border-left: none !important; border-right: 1px solid #27272a !important; }',

    /* Mobile Tab Switcher */
    '.gp-mobile-tabs { display: none; position: fixed; top: 0; left: 0; right: 0; height: 46px; background: #18181b; border-bottom: 1px solid #27272a; z-index: 60; }',
    '.gp-mobile-tab-btn { flex: 1; border: none; background: transparent; color: #a1a1aa; font-weight: 800; font-size: 13px; cursor: pointer; }',
    '.gp-mobile-tab-btn.active { color: #fff; background: linear-gradient(90deg, rgba(219,39,119,0.28), rgba(147,51,234,0.28)); border-bottom: 2px solid #ec4899; }',

    /* Right Side: Battle Panel */
    '#battle-shell { flex: 1; display: flex; flex-direction: column; height: 100vh; background: radial-gradient(circle at top right, #1a0b1c 0%, #09090b 55%); overflow: hidden; min-width: 0; }',
    '.battle-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 18px; background: #18181b; border-bottom: 1px solid #27272a; flex-shrink: 0; }',
    '.battle-title { font-size: 16px; font-weight: 900; letter-spacing: 0.5px; background: linear-gradient(90deg, #f472b6, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }',
    '.battle-scoreboard { display: flex; align-items: center; gap: 10px; background: #09090b; border: 1px solid #27272a; border-radius: 12px; padding: 6px 12px; font-size: 12px; font-weight: 700; }',
    '.score-pill { display: inline-flex; align-items: center; gap: 6px; }',
    '.score-num { background: #27272a; color: #f472b6; padding: 2px 8px; border-radius: 999px; font-weight: 900; font-size: 13px; }',
    '.battle-body { flex: 1; overflow-y: auto; padding: 18px; display: flex; flex-direction: column; gap: 16px; }',
    '.battle-warn { display: none; padding: 10px 14px; border-radius: 12px; background: rgba(245,158,11,0.12); border: 1px solid rgba(245,158,11,0.35); color: #fbbf24; font-size: 12px; text-align: center; }',

    /* Player Seats */
    '.seats-bar { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }',
    '.seat-box { background: #18181b; border: 1px solid #27272a; border-radius: 14px; padding: 12px 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.seat-box.me { border-color: rgba(236,72,153,0.65); }',
    '.seat-join-btn { padding: 7px 14px; border: none; border-radius: 9px; background: linear-gradient(90deg, #db2777, #9333ea); color: #fff; font-weight: 700; font-size: 12px; cursor: pointer; }',
    '.seat-join-btn:hover { opacity: 0.9; }',

    /* Face-to-Face Card Arena */
    '.arena-stage { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: start; }',
    '.card-slot-wrap { display: flex; flex-direction: column; gap: 10px; min-width: 0; }',

    /* Designed Card Frame — inner photo/video stays 100% clear with natural aspect ratio */
    '.gp-card { background: linear-gradient(145deg, #27272a, #18181b); border: 2px solid #ec4899; border-radius: 18px; overflow: hidden; box-shadow: 0 12px 32px rgba(236, 72, 153, 0.22); }',
    '.gp-card.p2-theme { border-color: #a855f7; box-shadow: 0 12px 32px rgba(168, 85, 247, 0.22); }',
    '.gp-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 14px; background: linear-gradient(90deg, rgba(219,39,119,0.24), rgba(147,51,234,0.20)); border-bottom: 1px solid rgba(255,255,255,0.08); }',
    '.gp-card-name { font-size: 14px; font-weight: 900; color: #fff; letter-spacing: 0.3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.gp-card-owner { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #f9a8d4; background: rgba(0,0,0,0.45); padding: 3px 8px; border-radius: 999px; flex-shrink: 0; }',
    '.gp-card-media-box { position: relative; background: #000; width: 100%; display: flex; align-items: center; justify-content: center; }',
    '.gp-card-media-box img, .gp-card-media-box video { width: 100%; height: auto; max-height: 520px; object-fit: contain; display: block; filter: none !important; opacity: 1 !important; pointer-events: none; user-select: none; }',
    '.gp-video-shield { position: absolute; inset: 0; z-index: 5; background: transparent; cursor: default; }',
    '.gp-unmute-mini { padding: 3px 9px; border-radius: 999px; border: 1px solid #f472b6; background: #db2777; color: #fff; font-size: 10px; font-weight: 800; cursor: pointer; }',

    '.gp-card-empty { min-height: 230px; background: rgba(24,24,27,0.65); border: 2px dashed #3f3f46; border-radius: 18px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 20px; color: #71717a; font-size: 13px; }',

    /* Edging Meter (1-10 Drag Slider) */
    '.edge-meter-box { background: #18181b; border: 1px solid rgba(236,72,153,0.45); border-radius: 16px; padding: 14px 16px; }',
    '.edge-meter-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }',
    '.edge-score-big { font-size: 26px; font-weight: 900; color: #f472b6; line-height: 1; }',
    '.edge-slider { width: 100%; accent-color: #ec4899; height: 8px; cursor: pointer; margin: 8px 0 10px; }',
    '.edge-ticks { display: flex; justify-content: space-between; font-size: 10px; color: #71717a; font-weight: 700; margin-bottom: 12px; padding: 0 2px; }',
    '.edge-submit-btn { width: 100%; padding: 11px 16px; border: none; border-radius: 11px; background: linear-gradient(90deg, #db2777, #9333ea); color: #fff; font-weight: 800; font-size: 13px; cursor: pointer; }',
    '.edge-submit-btn:hover { opacity: 0.92; }',
    '.edge-done-badge { text-align: center; padding: 10px; border-radius: 12px; background: rgba(16,185,129,0.14); border: 1px solid rgba(16,185,129,0.4); color: #34d399; font-size: 12px; font-weight: 700; }',

    /* Deck Picker */
    '.deck-section { background: #18181b; border: 1px solid #27272a; border-radius: 16px; padding: 14px; }',
    '.deck-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(125px, 1fr)); gap: 10px; margin-top: 10px; }',
    '.deck-item { background: #09090b; border: 1px solid #27272a; border-radius: 12px; overflow: hidden; cursor: pointer; transition: border-color 0.15s, transform 0.12s; text-align: left; }',
    '.deck-item:hover { border-color: #ec4899; transform: translateY(-2px); }',
    '.deck-item.picked { border-color: #34d399; box-shadow: 0 0 0 2px rgba(52,211,153,0.3); }',
    '.deck-thumb { width: 100%; height: 88px; background: #18181b; display: flex; align-items: center; justify-content: center; overflow: hidden; position: relative; }',
    '.deck-thumb img, .deck-thumb video { width: 100%; height: 100%; object-fit: cover; pointer-events: none; }',
    '.deck-type-tag { position: absolute; top: 5px; right: 5px; font-size: 9px; font-weight: 900; text-transform: uppercase; background: rgba(0,0,0,0.78); color: #f472b6; padding: 2px 6px; border-radius: 6px; }',
    '.deck-label { padding: 7px 8px; font-size: 11px; font-weight: 700; color: #f4f4f5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',

    /* Bottom Action Bar */
    '.battle-controls { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 18px; background: #18181b; border-top: 1px solid #27272a; flex-shrink: 0; }',
    '.defeat-btn { padding: 11px 24px; border: none; border-radius: 12px; background: linear-gradient(90deg, #dc2626, #991b1b); color: #fff; font-size: 14px; font-weight: 900; letter-spacing: 0.8px; cursor: pointer; box-shadow: 0 0 20px rgba(220,38,38,0.45); }',
    '.defeat-btn:hover { background: linear-gradient(90deg, #ef4444, #b91c1c); }',
    '.next-round-btn { padding: 11px 20px; border: none; border-radius: 12px; background: linear-gradient(90deg, #10b981, #059669); color: #fff; font-size: 13px; font-weight: 800; cursor: pointer; }',
    '.reset-btn { padding: 9px 14px; border: 1px solid #3f3f46; border-radius: 10px; background: #27272a; color: #e4e4e7; font-size: 12px; font-weight: 700; cursor: pointer; }',

    /* Winner Banner */
    '.winner-banner { background: linear-gradient(135deg, rgba(219,39,119,0.22), rgba(147,51,234,0.22)); border: 2px solid #ec4899; border-radius: 18px; padding: 22px; text-align: center; }',

    /* Responsive Mobile Layout */
    '@media (max-width: 860px) {',
    '  .gp-mobile-tabs { display: flex; }',
    '  #screen-chat { padding-top: 46px !important; }',
    '  .chat-shell { width: 100% !important; max-width: none !important; min-width: 0 !important; height: calc(100vh - 46px) !important; border-right: none !important; }',
    '  #battle-shell { width: 100%; height: calc(100vh - 46px); }',
    '  #screen-chat.mobile-show-chat #battle-shell { display: none; }',
    '  #screen-chat.mobile-show-battle .chat-shell { display: none; }',
    '  .arena-stage { grid-template-columns: 1fr; }',
    '  .seats-bar { grid-template-columns: 1fr; }',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  // 2. Mount Battle Shell right next to .chat-shell inside #screen-chat
  var screenChat = document.getElementById('screen-chat');
  if (screenChat) {
    screenChat.classList.add('mobile-show-chat');

    var mobileTabs = document.createElement('div');
    mobileTabs.className = 'gp-mobile-tabs';
    mobileTabs.innerHTML = ''
      + '<button id="mtab-chat" class="gp-mobile-tab-btn active" onclick="window.gpSwitchMobile(\'chat\')">Chat Lounge</button>'
      + '<button id="mtab-battle" class="gp-mobile-tab-btn" onclick="window.gpSwitchMobile(\'battle\')">Battle Mode</button>';
    screenChat.insertBefore(mobileTabs, screenChat.firstChild);

    var battleShell = document.createElement('div');
    battleShell.id = 'battle-shell';
    battleShell.innerHTML = ''
      + '<div class="battle-header">'
      + '  <div class="battle-title">BATTLE MODE &bull; <span id="b-round-label">ROUND 1</span></div>'
      + '  <div class="battle-scoreboard">'
      + '    <span class="score-pill"><span id="b-p1-slabel">Player 1</span> <span id="b-p1-score" class="score-num">0</span></span>'
      + '    <span style="color:#52525b;">VS</span>'
      + '    <span class="score-pill"><span id="b-p2-slabel">Player 2</span> <span id="b-p2-score" class="score-num">0</span></span>'
      + '  </div>'
      + '</div>'
      + '<div class="battle-body">'
      + '  <div id="b-warn" class="battle-warn"></div>'
      + '  <div id="b-winner-area" style="display:none;"></div>'
      + '  <div id="b-seats" class="seats-bar"></div>'
      + '  <div class="arena-stage">'
      + '    <div class="card-slot-wrap">'
      + '      <div id="b-slot-p1"></div>'
      + '      <div id="b-meter-for-p1"></div>'
      + '    </div>'
      + '    <div class="card-slot-wrap">'
      + '      <div id="b-slot-p2"></div>'
      + '      <div id="b-meter-for-p2"></div>'
      + '    </div>'
      + '  </div>'
      + '  <div id="b-deck-section" class="deck-section"></div>'
      + '</div>'
      + '<div class="battle-controls">'
      + '  <div style="display:flex;gap:8px;flex-wrap:wrap;">'
      + '    <button id="b-next-btn" class="next-round-btn" style="display:none;" onclick="window.gpNextRound()">Next Round &#8594;</button>'
      + '    <button class="reset-btn" onclick="window.gpResetBattle()">Reset Battle</button>'
      + '  </div>'
      + '  <button id="b-defeat-btn" class="defeat-btn" style="display:none;" onclick="window.gpDeclareDefeat()">' + escapeHtml(DEFEAT_BTN_TEXT) + '</button>'
      + '</div>';
    screenChat.appendChild(battleShell);
  }

  window.gpSwitchMobile = function (view) {
    if (!screenChat) return;
    screenChat.classList.toggle('mobile-show-chat', view === 'chat');
    screenChat.classList.toggle('mobile-show-battle', view === 'battle');
    var tc = document.getElementById('mtab-chat');
    var tb = document.getElementById('mtab-battle');
    if (tc) tc.classList.toggle('active', view === 'chat');
    if (tb) tb.classList.toggle('active', view === 'battle');
  };

  function myEmailLower() {
    return (currentEmail || '').toLowerCase();
  }

  function myDisplayName() {
    return safeGet(NAME_KEY) || (currentEmail ? currentEmail.split('@')[0] : 'Player');
  }

  function getMySeat(state) {
    if (!state) return 0;
    var me = myEmailLower();
    if (state.p1_email && state.p1_email.toLowerCase() === me) return 1;
    if (state.p2_email && state.p2_email.toLowerCase() === me) return 2;
    return 0;
  }

  function showBattleWarn(msg) {
    var el = document.getElementById('b-warn');
    if (!el) return;
    if (!msg) {
      el.style.display = 'none';
      return;
    }
    el.textContent = msg;
    el.style.display = 'block';
  }

  function patchBattle(fields) {
    fields.updated_at = new Date().toISOString();
    return fetch(SUPABASE_URL + '/rest/v1/battle_state?id=eq.1', {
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
        r.text().then(function (t) { showBattleWarn('Battle update error (' + r.status + '): ' + t); });
        return null;
      }
      return r.json();
    }).then(function (rows) {
      if (rows && rows.length > 0) {
        currentState = rows[0];
        renderBattle(currentState);
      }
    }).catch(function () {
      showBattleWarn('Network error updating battle.');
    });
  }

  function fetchBattleState() {
    if (!currentToken) return;
    fetch(SUPABASE_URL + '/rest/v1/battle_state?id=eq.1&select=*', {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken
      }
    }).then(function (r) {
      if (r.status === 401) {
        showBattleWarn('Session expired. Logout and sign in again.');
        return null;
      }
      if (!r.ok) {
        showBattleWarn('Battle database not ready. Run the Battle SQL query in Supabase SQL Editor.');
        return null;
      }
      showBattleWarn('');
      return r.json();
    }).then(function (rows) {
      if (!rows || rows.length === 0) return;
      currentState = rows[0];
      renderBattle(currentState);
    }).catch(function () {});
  }

  // Lock card video: plays continuously with sound, cannot be paused, muted, or scrubbed
  function lockCardVideo(videoEl, unmuteBtnEl) {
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
        // If browser requires 1 click before unmuted audio, start muted and show Sound button
        videoEl._audioLocked = false;
        videoEl.muted = true;
        try { videoEl.play(); } catch (e) {}
        if (unmuteBtnEl) unmuteBtnEl.style.display = 'inline-block';
      });
    } else {
      videoEl._audioLocked = true;
    }
  }

  window.gpUnlockCardAudio = function (slotNum, btn) {
    var v = document.getElementById('b-video-p' + slotNum);
    if (v) {
      v.muted = false;
      v.volume = 1.0;
      v._audioLocked = true;
      try { v.play(); } catch (e) {}
    }
    if (btn) btn.style.display = 'none';
  };

  function renderCardSlot(slotNum, cardObj, ownerName, roundNum) {
    var slotEl = document.getElementById('b-slot-p' + slotNum);
    if (!slotEl) return;

    var key = cardObj
      ? (roundNum + '|' + cardObj.id + '|' + cardObj.src + '|' + cardObj.name)
      : ('empty|' + roundNum + '|' + (ownerName || ''));

    if (slotNum === 1 && key === lastP1CardKey) return;
    if (slotNum === 2 && key === lastP2CardKey) return;

    if (slotNum === 1) lastP1CardKey = key;
    if (slotNum === 2) lastP2CardKey = key;

    if (!cardObj) {
      slotEl.innerHTML = ''
        + '<div class="gp-card-empty">'
        + '  <div style="font-weight:800;color:#d4d4d8;margin-bottom:4px;">' + escapeHtml(ownerName || ('Player ' + slotNum)) + '</div>'
        + '  <div>Waiting to play a card...</div>'
        + '</div>';
      return;
    }

    var isVideo = (cardObj.type === 'video');
    var themeClass = (slotNum === 2) ? ' p2-theme' : '';
    var mediaHtml = isVideo
      ? '<video id="b-video-p' + slotNum + '" src="' + escapeHtml(cardObj.src) + '" autoplay loop playsinline disablePictureInPicture controlsList="nodownload noplaybackrate nofullscreen"></video><div class="gp-video-shield" oncontextmenu="return false"></div>'
      : '<img src="' + escapeHtml(cardObj.src) + '" alt="' + escapeHtml(cardObj.name) + '" onerror="this.src=\'https://placehold.co/600x800/18181b/f472b6?text=Missing+File\'" />';

    var unmuteBtnHtml = isVideo
      ? '<button id="b-unmute-p' + slotNum + '" class="gp-unmute-mini" style="display:none;" onclick="window.gpUnlockCardAudio(' + slotNum + ', this)">&#128266; Sound</button>'
      : '';

    slotEl.innerHTML = ''
      + '<div class="gp-card' + themeClass + '">'
      + '  <div class="gp-card-top">'
      + '    <div class="gp-card-name">' + escapeHtml(cardObj.name) + '</div>'
      + '    <div style="display:flex;align-items:center;gap:6px;">'
      +        unmuteBtnHtml
      + '      <span class="gp-card-owner">' + escapeHtml(ownerName || ('P' + slotNum)) + '</span>'
      + '    </div>'
      + '  </div>'
      + '  <div class="gp-card-media-box" oncontextmenu="return false">' + mediaHtml + '</div>'
      + '</div>';

    if (isVideo) {
      lockCardVideo(
        document.getElementById('b-video-p' + slotNum),
        document.getElementById('b-unmute-p' + slotNum)
      );
    }
  }

  function renderEdgingMeter(targetSlotNum, state, mySeat) {
    // targetSlotNum = 2 -> P2's card rated by P1 (adds points to P2)
    // targetSlotNum = 1 -> P1's card rated by P2 (adds points to P1)
    var box = document.getElementById('b-meter-for-p' + targetSlotNum);
    if (!box) return;

    var card = (targetSlotNum === 1) ? state.p1_card : state.p2_card;
    var ownerName = (targetSlotNum === 1) ? (state.p1_name || 'Player 1') : (state.p2_name || 'Player 2');
    var ratingGiven = (targetSlotNum === 1) ? state.p2_rated_p1 : state.p1_rated_p2;
    var shouldIRate = (state.status !== 'finished') && ((targetSlotNum === 2 && mySeat === 1) || (targetSlotNum === 1 && mySeat === 2));

    if (!card) {
      box.innerHTML = '';
      return;
    }

    if (ratingGiven !== null && ratingGiven !== undefined) {
      box.innerHTML = '<div class="edge-done-badge">' + escapeHtml(METER_TITLE) + ': <strong>' + ratingGiven + ' / 10</strong> (+' + ratingGiven + ' pts to ' + escapeHtml(ownerName) + ')</div>';
      return;
    }

    if (!shouldIRate) {
      box.innerHTML = '<div style="text-align:center;font-size:12px;color:#71717a;padding:8px;">Waiting for opponent to rate on ' + escapeHtml(METER_TITLE) + '...</div>';
      return;
    }

    // Preserve slider while user is dragging
    if (document.getElementById('edge-slider-' + targetSlotNum)) return;

    currentSliderVal = 5;
    box.innerHTML = ''
      + '<div class="edge-meter-box">'
      + '  <div class="edge-meter-head">'
      + '    <div>'
      + '      <div style="font-size:12px;font-weight:800;color:#fff;">' + escapeHtml(METER_TITLE) + '</div>'
      + '      <div style="font-size:11px;color:#a1a1aa;">Slide from 1 to 10 to score this card</div>'
      + '    </div>'
      + '    <div id="edge-val-' + targetSlotNum + '" class="edge-score-big">5<span style="font-size:13px;color:#a1a1aa;">/10</span></div>'
      + '  </div>'
      + '  <input id="edge-slider-' + targetSlotNum + '" class="edge-slider" type="range" min="1" max="10" step="1" value="5" oninput="window.gpSliderMove(' + targetSlotNum + ', this.value)" />'
      + '  <div class="edge-ticks"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span></div>'
      + '  <button class="edge-submit-btn" onclick="window.gpSubmitEdgeScore(' + targetSlotNum + ')">Confirm Score (+<span id="edge-btn-val-' + targetSlotNum + '">5</span> pts to ' + escapeHtml(ownerName) + ')</button>'
      + '</div>';
  }

  window.gpSliderMove = function (targetSlotNum, val) {
    currentSliderVal = parseInt(val, 10) || 5;
    var vEl = document.getElementById('edge-val-' + targetSlotNum);
    var bEl = document.getElementById('edge-btn-val-' + targetSlotNum);
    if (vEl) vEl.innerHTML = currentSliderVal + '<span style="font-size:13px;color:#a1a1aa;">/10</span>';
    if (bEl) bEl.textContent = currentSliderVal;
  };

  window.gpSubmitEdgeScore = function (targetSlotNum) {
    if (!currentState) return;
    var slider = document.getElementById('edge-slider-' + targetSlotNum);
    var score = slider ? (parseInt(slider.value, 10) || 5) : currentSliderVal;

    if (targetSlotNum === 2) {
      if (currentState.p1_rated_p2 !== null && currentState.p1_rated_p2 !== undefined) return;
      patchBattle({
        p1_rated_p2: score,
        p2_score: (currentState.p2_score || 0) + score
      });
    } else {
      if (currentState.p2_rated_p1 !== null && currentState.p2_rated_p1 !== undefined) return;
      patchBattle({
        p2_rated_p1: score,
        p1_score: (currentState.p1_score || 0) + score
      });
    }
  };

  function renderDeck(state, mySeat) {
    var deckEl = document.getElementById('b-deck-section');
    if (!deckEl) return;

    if (mySeat === 0 || state.status === 'finished') {
      deckEl.style.display = 'none';
      return;
    }
    deckEl.style.display = 'block';

    var myCard = (mySeat === 1) ? state.p1_card : state.p2_card;
    var alreadyRated = (mySeat === 1)
      ? (state.p2_rated_p1 !== null && state.p2_rated_p1 !== undefined)
      : (state.p1_rated_p2 !== null && state.p1_rated_p2 !== undefined);

    var cardsHtml = '';
    for (var i = 0; i < CARDS_DECK.length; i++) {
      var c = CARDS_DECK[i];
      var isPicked = (myCard && myCard.id === c.id);
      var thumb = (c.type === 'video')
        ? '<video src="' + escapeHtml(c.src) + '" muted playsinline preload="metadata"></video><span class="deck-type-tag">VIDEO</span>'
        : '<img src="' + escapeHtml(c.src) + '" alt="' + escapeHtml(c.name) + '" onerror="this.src=\'https://placehold.co/300x200/18181b/f472b6?text=Card\'" /><span class="deck-type-tag">PIC</span>';

      cardsHtml += ''
        + '<div class="deck-item' + (isPicked ? ' picked' : '') + '" onclick="window.gpPlayCard(\'' + escapeHtml(c.id) + '\')">'
        + '  <div class="deck-thumb">' + thumb + '</div>'
        + '  <div class="deck-label">' + escapeHtml(c.name) + '</div>'
        + '</div>';
    }

    var hint = alreadyRated
      ? 'Scored for this round — click Next Round for new cards'
      : (myCard ? 'Card played! Click another to swap.' : 'Click any card below to play');

    deckEl.innerHTML = ''
      + '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">'
      + '  <div style="font-size:13px;font-weight:800;color:#fff;">Card Deck (Round ' + (state.round_num || 1) + ')</div>'
      + '  <div style="font-size:11px;color:#a1a1aa;">' + escapeHtml(hint) + '</div>'
      + '</div>'
      + '<div class="deck-grid">' + cardsHtml + '</div>';
  }

  function renderBattle(state) {
    var mySeat = getMySeat(state);

    var rl = document.getElementById('b-round-label');
    if (rl) rl.textContent = (state.status === 'finished') ? 'FINISHED' : ('ROUND ' + (state.round_num || 1));

    var p1L = document.getElementById('b-p1-slabel');
    var p2L = document.getElementById('b-p2-slabel');
    var p1S = document.getElementById('b-p1-score');
    var p2S = document.getElementById('b-p2-score');
    if (p1L) p1L.textContent = state.p1_name || 'Player 1';
    if (p2L) p2L.textContent = state.p2_name || 'Player 2';
    if (p1S) p1S.textContent = state.p1_score || 0;
    if (p2S) p2S.textContent = state.p2_score || 0;

    // Winner Banner
    var winArea = document.getElementById('b-winner-area');
    if (winArea) {
      if (state.status === 'finished') {
        winArea.style.display = 'block';
        winArea.innerHTML = ''
          + '<div class="winner-banner">'
          + '  <div style="font-size:11px;font-weight:900;letter-spacing:2px;color:#f472b6;text-transform:uppercase;">BATTLE OVER</div>'
          + '  <div style="font-size:26px;font-weight:900;color:#fff;margin:6px 0;">' + escapeHtml(state.winner_name || 'Opponent') + ' WINS!</div>'
          + '  <div style="font-size:13px;color:#d4d4d8;margin-bottom:14px;">' + escapeHtml(state.loser_name || 'Player') + ' admitted defeat.</div>'
          + '  <button class="seat-join-btn" style="padding:10px 24px;font-size:13px;" onclick="window.gpResetBattle()">Start New Battle</button>'
          + '</div>';
      } else {
        winArea.style.display = 'none';
      }
    }

    // Player Seats
    var seatsEl = document.getElementById('b-seats');
    if (seatsEl) {
      var p1Html = state.p1_email
        ? '<div><div style="font-size:10px;color:#f472b6;font-weight:800;">PLAYER 1</div><div style="font-size:14px;font-weight:800;">' + escapeHtml(state.p1_name) + (mySeat === 1 ? ' (You)' : '') + '</div></div>'
        : '<div><div style="font-size:10px;color:#71717a;font-weight:800;">PLAYER 1</div><div style="font-size:13px;color:#a1a1aa;">Empty Seat</div></div>'
          + (mySeat === 0 ? '<button class="seat-join-btn" onclick="window.gpJoinSeat(1)">Join P1</button>' : '');

      var p2Html = state.p2_email
        ? '<div><div style="font-size:10px;color:#c084fc;font-weight:800;">PLAYER 2</div><div style="font-size:14px;font-weight:800;">' + escapeHtml(state.p2_name) + (mySeat === 2 ? ' (You)' : '') + '</div></div>'
        : '<div><div style="font-size:10px;color:#71717a;font-weight:800;">PLAYER 2</div><div style="font-size:13px;color:#a1a1aa;">Empty Seat</div></div>'
          + (mySeat === 0 ? '<button class="seat-join-btn" onclick="window.gpJoinSeat(2)">Join P2</button>' : '');

      seatsEl.innerHTML = ''
        + '<div class="seat-box' + (mySeat === 1 ? ' me' : '') + '">' + p1Html + '</div>'
        + '<div class="seat-box' + (mySeat === 2 ? ' me' : '') + '">' + p2Html + '</div>';
    }

    // Side-by-Side Cards
    renderCardSlot(1, state.p1_card, state.p1_name || 'Player 1', state.round_num || 1);
    renderCardSlot(2, state.p2_card, state.p2_name || 'Player 2', state.round_num || 1);

    // Edging Meters
    renderEdgingMeter(1, state, mySeat);
    renderEdgingMeter(2, state, mySeat);

    // Card Deck
    renderDeck(state, mySeat);

    // Bottom Buttons
    var nextBtn = document.getElementById('b-next-btn');
    var defeatBtn = document.getElementById('b-defeat-btn');
    var bothPlayed = !!(state.p1_card && state.p2_card);

    if (nextBtn) {
      nextBtn.style.display = (mySeat > 0 && state.status !== 'finished' && bothPlayed) ? 'inline-block' : 'none';
    }
    if (defeatBtn) {
      defeatBtn.style.display = (mySeat > 0 && state.status !== 'finished') ? 'inline-block' : 'none';
    }
  }

  // ===== PLAYER ACTIONS =====
  window.gpJoinSeat = function (seatNum) {
    var payload = { status: 'playing' };
    if (seatNum === 1) {
      payload.p1_email = currentEmail || 'player1';
      payload.p1_name = myDisplayName();
    } else {
      payload.p2_email = currentEmail || 'player2';
      payload.p2_name = myDisplayName();
    }
    patchBattle(payload);
  };

  window.gpPlayCard = function (cardId) {
    if (!currentState) return;
    var mySeat = getMySeat(currentState);
    if (mySeat === 0) return;

    var alreadyRated = (mySeat === 1)
      ? (currentState.p2_rated_p1 !== null && currentState.p2_rated_p1 !== undefined)
      : (currentState.p1_rated_p2 !== null && currentState.p1_rated_p2 !== undefined);
    if (alreadyRated) {
      alert('Your card was already scored this round. Click Next Round to play a new card.');
      return;
    }

    var card = null;
    for (var i = 0; i < CARDS_DECK.length; i++) {
      if (CARDS_DECK[i].id === cardId) { card = CARDS_DECK[i]; break; }
    }
    if (!card) return;

    if (mySeat === 1) {
      patchBattle({ p1_card: card });
    } else {
      patchBattle({ p2_card: card });
    }
  };

  window.gpNextRound = function () {
    if (!currentState) return;
    lastP1CardKey = '';
    lastP2CardKey = '';
    patchBattle({
      round_num: (currentState.round_num || 1) + 1,
      p1_card: null,
      p2_card: null,
      p1_rated_p2: null,
      p2_rated_p1: null
    });
  };

  window.gpDeclareDefeat = function () {
    if (!currentState) return;
    if (!confirm('Confirm "' + DEFEAT_BTN_TEXT + '"? Your opponent will automatically win!')) return;

    var mySeat = getMySeat(currentState);
    var loser = myDisplayName();
    var winner = (mySeat === 1) ? (currentState.p2_name || 'Player 2') : (currentState.p1_name || 'Player 1');

    patchBattle({
      status: 'finished',
      loser_name: loser,
      winner_name: winner
    });
  };

  window.gpResetBattle = function () {
    if (!confirm('Reset the battle, scores, and seats?')) return;
    lastP1CardKey = '';
    lastP2CardKey = '';
    patchBattle({
      status: 'lobby',
      round_num: 1,
      p1_email: null,
      p1_name: null,
      p1_score: 0,
      p1_card: null,
      p1_rated_p2: null,
      p2_email: null,
      p2_name: null,
      p2_score: 0,
      p2_card: null,
      p2_rated_p1: null,
      winner_name: null,
      loser_name: null
    });
  };

  // ===== LIFECYCLE HOOKS =====
  function stopBattlePolling() {
    if (battlePollTimer) {
      clearInterval(battlePollTimer);
      battlePollTimer = null;
    }
  }

  function startBattlePolling() {
    fetchBattleState();
    stopBattlePolling();
    battlePollTimer = setInterval(fetchBattleState, 2000);
  }

  var origOpenNotebook = window.openNotebook;
  window.openNotebook = function (myName, isoDate) {
    if (typeof origOpenNotebook === 'function') origOpenNotebook(myName, isoDate);
    startBattlePolling();
  };

  var origLogout = window.gpLogout;
  window.gpLogout = function () {
    stopBattlePolling();
    if (typeof origLogout === 'function') origLogout();
  };

  var origChangeName = window.gpChangeName;
  window.gpChangeName = function () {
    stopBattlePolling();
    if (typeof origChangeName === 'function') origChangeName();
  };

  var origReplay = window.gpReplayIntro;
  window.gpReplayIntro = function () {
    stopBattlePolling();
    if (typeof origReplay === 'function') origReplay();
  };

  // If chat screen is already visible when script loads, start polling immediately
  if (screenChat && screenChat.style.display === 'flex') {
    startBattlePolling();
  }
})();
