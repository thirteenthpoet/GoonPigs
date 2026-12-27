// ===================== GOONPIGS PROFILE & PERMANENT LOGIN (profile.js) =====================
// Features:
//  1. Permanent Login via Supabase Refresh Token (auto-refreshes forever, no more "Session expired")
//  2. Account Profile (Display Name, Custom Profile Picture, Combined Wins & Losses, Win Rate)
//  3. Chat Avatars on every message + Click any avatar to inspect their Profile & Stats
//  4. Members Leaderboard inside Profile Modal
// ===========================================================================================
(function () {
  var REFRESH_KEY = 'gp_refresh_token';
  var AVATAR_KEY  = 'gp_avatar_url';

  var membersByEmail = {};
  var membersByName  = {};
  var membersList    = [];
  var latestChatRows = [];
  var pendingSetupFile = null;
  var refreshInFlight = null;
  var membersPollTimer = null;
  var tokenCheckTimer  = null;
  var isMutatingChat   = false;
  var chatObserver     = null;
  var originalFetch    = window.fetch.bind(window);

  // ===== 1. INJECT CSS =====
  var style = document.createElement('style');
  style.textContent = [
    /* Chat Avatar Row Styling */
    '.msg-row.gp-has-avatar { flex-direction: row !important; align-items: flex-end !important; gap: 9px; max-width: 86% !important; }',
    '.msg-row.mine.gp-has-avatar { flex-direction: row-reverse !important; }',
    '.gp-msg-body { display: flex; flex-direction: column; min-width: 0; }',
    '.msg-row.mine .gp-msg-body { align-items: flex-end; }',
    '.msg-row.other .gp-msg-body { align-items: flex-start; }',
    '.gp-chat-avatar { width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0; border: 2px solid #3f3f46; cursor: pointer; background: linear-gradient(135deg, #db2777, #9333ea); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 13px; color: #fff; overflow: hidden; transition: transform 0.12s, border-color 0.12s; }',
    '.gp-chat-avatar:hover { transform: scale(1.08); border-color: #ec4899; }',
    '.gp-chat-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.gp-meta-clickable { cursor: pointer; }',
    '.gp-meta-clickable:hover { color: #f472b6 !important; text-decoration: underline; }',

    /* Header Profile Pill */
    '.gp-header-avatar { width: 38px; height: 38px; border-radius: 50%; border: 2px solid #ec4899; overflow: hidden; background: linear-gradient(135deg, #db2777, #9333ea); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 14px; color: #fff; cursor: pointer; flex-shrink: 0; }',
    '.gp-header-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.gp-profile-btn { background: linear-gradient(90deg, rgba(219,39,119,0.22), rgba(147,51,234,0.22)) !important; border: 1px solid rgba(236,72,153,0.5) !important; color: #f9a8d4 !important; }',
    '.gp-profile-btn:hover { background: linear-gradient(90deg, rgba(219,39,119,0.38), rgba(147,51,234,0.38)) !important; }',

    /* Setup Screen Avatar Picker */
    '.gp-setup-avatar-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; margin-bottom: 20px; }',
    '.gp-avatar-circle-lg { width: 96px; height: 96px; border-radius: 50%; border: 3px solid #ec4899; overflow: hidden; background: linear-gradient(135deg, #db2777, #9333ea); display: flex; align-items: center; justify-content: center; font-size: 34px; font-weight: 900; color: #fff; box-shadow: 0 0 26px rgba(236,72,153,0.35); cursor: pointer; position: relative; }',
    '.gp-avatar-circle-lg img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.gp-pic-btn { padding: 7px 14px; border-radius: 999px; border: 1px solid #3f3f46; background: #27272a; color: #e4e4e7; font-size: 12px; font-weight: 700; cursor: pointer; }',
    '.gp-pic-btn:hover { background: #3f3f46; border-color: #ec4899; }',

    /* Profile Modal */
    '#gp-profile-modal { display: none; position: fixed; inset: 0; z-index: 200; background: rgba(0,0,0,0.82); backdrop-filter: blur(6px); align-items: center; justify-content: center; padding: 16px; }',
    '#gp-profile-modal.open { display: flex; }',
    '.gp-prof-card { background: #18181b; border: 1px solid #27272a; border-radius: 24px; max-width: 460px; width: 100%; max-height: 92vh; overflow-y: auto; box-shadow: 0 25px 70px rgba(0,0,0,0.85); }',
    '.gp-prof-top { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-bottom: 1px solid #27272a; }',
    '.gp-prof-tabs { display: flex; gap: 6px; }',
    '.gp-prof-tab { padding: 6px 12px; border-radius: 9px; border: none; background: #27272a; color: #a1a1aa; font-size: 12px; font-weight: 800; cursor: pointer; }',
    '.gp-prof-tab.active { background: linear-gradient(90deg, #db2777, #9333ea); color: #fff; }',
    '.gp-prof-close { width: 32px; height: 32px; border-radius: 9px; border: none; background: #27272a; color: #e4e4e7; font-size: 16px; font-weight: 900; cursor: pointer; }',
    '.gp-prof-close:hover { background: #3f3f46; }',
    '.gp-prof-body { padding: 22px 20px; }',
    '.gp-stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 18px 0; }',
    '.gp-stat-box { background: #09090b; border: 1px solid #27272a; border-radius: 14px; padding: 12px 8px; text-align: center; }',
    '.gp-stat-val { font-size: 26px; font-weight: 900; line-height: 1.1; }',
    '.gp-stat-lbl { font-size: 10px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #a1a1aa; margin-top: 4px; }',
    '.gp-prof-input { width: 100%; background: #09090b; border: 1px solid #3f3f46; border-radius: 12px; padding: 12px 14px; color: #fff; font-size: 14px; outline: none; margin-top: 6px; margin-bottom: 14px; }',
    '.gp-prof-input:focus { border-color: #ec4899; }',
    '.gp-prof-save { width: 100%; padding: 12px; border: none; border-radius: 12px; background: linear-gradient(90deg, #db2777, #9333ea); color: #fff; font-size: 14px; font-weight: 800; cursor: pointer; }',
    '.gp-prof-save:disabled { opacity: 0.55; cursor: not-allowed; }',
    '.gp-prof-msg { margin-top: 10px; font-size: 12px; text-align: center; min-height: 18px; }',

    /* Leaderboard list inside modal */
    '.gp-lb-item { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; background: #09090b; border: 1px solid #27272a; border-radius: 14px; margin-bottom: 8px; cursor: pointer; }',
    '.gp-lb-item:hover { border-color: #ec4899; }',
    '.gp-lb-left { display: flex; align-items: center; gap: 10px; min-width: 0; }',
    '.gp-lb-name { font-size: 14px; font-weight: 800; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.gp-lb-wl { display: flex; gap: 6px; font-size: 11px; font-weight: 800; flex-shrink: 0; }',
    '.gp-pill-w { background: rgba(16,185,129,0.16); color: #34d399; padding: 3px 8px; border-radius: 999px; }',
    '.gp-pill-l { background: rgba(239,68,68,0.16); color: #f87171; padding: 3px 8px; border-radius: 999px; }'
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

  function getInitials(name) {
    var s = String(name || 'P').trim();
    if (!s) return 'P';
    var parts = s.split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return s.slice(0, 2).toUpperCase();
  }

  function myEmailLower() {
    return (typeof currentEmail !== 'undefined' && currentEmail) ? currentEmail.toLowerCase() : '';
  }

  function getMyMemberObj() {
    var em = myEmailLower();
    if (em && membersByEmail[em]) return membersByEmail[em];
    return {
      email: em,
      display_name: safeGet(NAME_KEY) || (em ? em.split('@')[0] : 'Member'),
      avatar_url: safeGet(AVATAR_KEY) || '',
      wins: 0,
      losses: 0
    };
  }

  function tokenNeedsRefresh(tok, bufferSec) {
    if (!tok) return true;
    var p = parseJwt(tok);
    if (!p || !p.exp) return false;
    var now = Math.floor(Date.now() / 1000);
    return (p.exp - now) <= (bufferSec || 300);
  }

  // ===== 3. PERMANENT SESSION REFRESH ENGINE =====
  function refreshSessionToken(force) {
    var rt = safeGet(REFRESH_KEY);
    if (!rt) return Promise.resolve(false);
    if (!force && currentToken && !tokenNeedsRefresh(currentToken, 600)) {
      return Promise.resolve(true);
    }
    if (refreshInFlight) return refreshInFlight;

    refreshInFlight = originalFetch(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ refresh_token: rt })
    }).then(function (res) {
      if (!res.ok) return null;
      return res.json();
    }).then(function (data) {
      refreshInFlight = null;
      if (!data || !data.access_token) return false;

      currentToken = data.access_token;
      safeSet(TOKEN_KEY, data.access_token);
      if (data.refresh_token) {
        safeSet(REFRESH_KEY, data.refresh_token);
      }

      var email = (data.user && data.user.email) || '';
      if (!email) {
        var p = parseJwt(data.access_token);
        if (p && p.email) email = p.email;
      }
      if (email) {
        currentEmail = email.toLowerCase();
        safeSet(EMAIL_KEY, currentEmail);
      }
      return true;
    }).catch(function () {
      refreshInFlight = null;
      return false;
    });

    return refreshInFlight;
  }

  // Sync fresh tokens across open tabs in the same browser
  window.addEventListener('storage', function (e) {
    if (e.key === TOKEN_KEY && e.newValue) {
      currentToken = e.newValue;
    }
    if (e.key === EMAIL_KEY && e.newValue) {
      currentEmail = e.newValue;
    }
  });

  // Refresh immediately when user wakes laptop or returns to tab
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && safeGet(REFRESH_KEY)) {
      if (tokenNeedsRefresh(currentToken, 600)) {
        refreshSessionToken(true);
      }
    }
  });
  window.addEventListener('focus', function () {
    if (safeGet(REFRESH_KEY) && tokenNeedsRefresh(currentToken, 600)) {
      refreshSessionToken(true);
    }
  });

  // ===== 4. SMART FETCH WRAPPER (AUTO-RETRY ON 401 + CAPTURE CHAT ROWS + SYNC SENDER NAME) =====
  window.fetch = function (input, init) {
    var url = (typeof input === 'string') ? input : (input && input.url ? input.url : '');
    var opts = init ? Object.assign({}, init) : {};
    var isSupabase = url && url.indexOf(SUPABASE_URL) === 0;
    var isRefreshCall = url && url.indexOf('/auth/v1/token') !== -1;

    // Keep chat sender_name synced with latest Profile Name when sending messages
    if (isSupabase && url.indexOf('/rest/v1/messages') !== -1 && opts.method === 'POST' && typeof opts.body === 'string') {
      try {
        var bodyObj = JSON.parse(opts.body);
        var latestName = safeGet(NAME_KEY);
        if (latestName && bodyObj.sender_name !== latestName) {
          bodyObj.sender_name = latestName;
          opts.body = JSON.stringify(bodyObj);
        }
      } catch (e) {}
    }

    function executeWithCurrentToken(reqOpts) {
      if (isSupabase && !isRefreshCall && currentToken && reqOpts.headers) {
        var h = Object.assign({}, reqOpts.headers);
        if (h.Authorization || h.authorization) {
          h.Authorization = 'Bearer ' + currentToken;
          delete h.authorization;
          reqOpts = Object.assign({}, reqOpts, { headers: h });
        }
      }
      return originalFetch(input, reqOpts);
    }

    var preCheck = (isSupabase && !isRefreshCall && safeGet(REFRESH_KEY) && tokenNeedsRefresh(currentToken, 120))
      ? refreshSessionToken(false)
      : Promise.resolve(false);

    return preCheck.then(function () {
      return executeWithCurrentToken(opts);
    }).then(function (res) {
      // Automatic silent recovery if Supabase returns 401 Unauthorized
      if (isSupabase && !isRefreshCall && res.status === 401 && safeGet(REFRESH_KEY)) {
        return refreshSessionToken(true).then(function (ok) {
          if (!ok) return res;
          return executeWithCurrentToken(opts);
        });
      }
      return res;
    }).then(function (res) {
      // Capture chat message list so we can attach exact Profile Pictures to every chat bubble
      if (isSupabase && res.ok && url.indexOf('/rest/v1/messages') !== -1 && (!opts.method || opts.method.toUpperCase() === 'GET')) {
        try {
          res.clone().json().then(function (rows) {
            if (Array.isArray(rows)) {
              latestChatRows = rows;
              setTimeout(refreshChatAvatars, 20);
            }
          }).catch(function () {});
        } catch (e) {}
      }
      // Refresh members stats immediately when a battle finishes
      if (isSupabase && res.ok && (url.indexOf('/rest/v1/battle_state') !== -1 || url.indexOf('/rest/v1/ffa_battle') !== -1)) {
        if (opts.method && opts.method.toUpperCase() === 'PATCH' && typeof opts.body === 'string' && opts.body.indexOf('finished') !== -1) {
          setTimeout(fetchMembersDirectory, 700);
        }
      }
      return res;
    });
  };

  // ===== 5. MEMBERS DIRECTORY (AVATARS, NAMES, WINS, LOSSES) =====
  function fetchMembersDirectory() {
    if (!currentToken) return Promise.resolve([]);
    return window.fetch(SUPABASE_URL + '/rest/v1/members?select=email,display_name,avatar_url,wins,losses,created_at&order=wins.desc,created_at.asc', {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken
      }
    }).then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (rows) {
      if (!Array.isArray(rows)) return [];
      membersList = rows;
      membersByEmail = {};
      membersByName = {};
      for (var i = 0; i < rows.length; i++) {
        var m = rows[i];
        var em = (m.email || '').toLowerCase();
        var nm = (m.display_name || '').toLowerCase();
        if (em) membersByEmail[em] = m;
        if (nm) membersByName[nm] = m;
      }
      var mine = membersByEmail[myEmailLower()];
      if (mine) {
        if (mine.display_name) safeSet(NAME_KEY, mine.display_name);
        if (mine.avatar_url) safeSet(AVATAR_KEY, mine.avatar_url);
      }
      updateHeaderProfileUI();
      refreshChatAvatars();
      return rows;
    }).catch(function () { return []; });
  }

  // ===== 6. AVATAR SQUARE CROP & UPLOAD TO SUPABASE STORAGE =====
  function cropSquareAvatar(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0) {
        reject(new Error('শুধুমাত্র ছবি (JPG/PNG/WEBP) সিলেক্ট করো।'));
        return;
      }
      var img = new Image();
      var objUrl = URL.createObjectURL(file);
      img.onload = function () {
        URL.revokeObjectURL(objUrl);
        var size = 320;
        var minDim = Math.min(img.width, img.height);
        var sx = Math.floor((img.width - minDim) / 2);
        var sy = Math.floor((img.height - minDim) / 2);

        var canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);

        canvas.toBlob(function (blob) {
          if (blob) {
            resolve({ blob: blob, ext: 'webp', mime: 'image/webp' });
          } else {
            canvas.toBlob(function (jpgBlob) {
              if (jpgBlob) resolve({ blob: jpgBlob, ext: 'jpg', mime: 'image/jpeg' });
              else reject(new Error('ছবি প্রসেস করা যায়নি।'));
            }, 'image/jpeg', 0.86);
          }
        }, 'image/webp', 0.85);
      };
      img.onerror = function () {
        URL.revokeObjectURL(objUrl);
        reject(new Error('ছবি লোড করা যায়নি।'));
      };
      img.src = objUrl;
    });
  }

  function uploadAvatarFile(file) {
    return cropSquareAvatar(file).then(function (prep) {
      var slug = (myEmailLower() || 'user').replace(/[^a-z0-9]/g, '_').slice(0, 32);
      var path = slug + '_' + Date.now() + '.' + prep.ext;
      var uploadUrl = SUPABASE_URL + '/storage/v1/object/avatars/' + path;

      return window.fetch(uploadUrl, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + currentToken,
          'Content-Type': prep.mime,
          'x-upsert': 'true'
        },
        body: prep.blob
      }).then(function (r) {
        if (!r.ok) {
          return r.text().then(function (t) {
            throw new Error('Avatar upload failed (' + r.status + '): আগে Supabase-এ নতুন Profile SQL রান করো। ' + t);
          });
        }
        return SUPABASE_URL + '/storage/v1/object/public/avatars/' + path;
      });
    });
  }

  function saveMyProfileToCloud(displayName, avatarUrl) {
    var em = myEmailLower();
    if (!em || !currentToken) return Promise.resolve(false);
    var body = { email: em, display_name: displayName };
    if (avatarUrl !== undefined && avatarUrl !== null) {
      body.avatar_url = avatarUrl;
    }
    return window.fetch(SUPABASE_URL + '/rest/v1/members?on_conflict=email', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken,
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates,return=representation'
      },
      body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) return false;
      return r.json().then(function (rows) {
        if (rows && rows[0]) {
          membersByEmail[em] = rows[0];
          membersByName[(rows[0].display_name || '').toLowerCase()] = rows[0];
        }
        return true;
      });
    }).catch(function () { return false; });
  }

  // ===== 7. CHAT AVATARS ENHANCER =====
  function buildAvatarHtml(avatarUrl, name, email) {
    var safeEmail = esc(email || '');
    var safeName = esc(name || 'Member');
    var inner = avatarUrl
      ? '<img src="' + esc(avatarUrl) + '" alt="' + safeName + '" onerror="this.remove();" />'
      : esc(getInitials(name));
    return '<div class="gp-chat-avatar" title="View Profile" onclick="window.gpOpenProfile(\'' + safeEmail + '\', \'' + safeName + '\')">' + inner + '</div>';
  }

  function refreshChatAvatars() {
    var box = document.getElementById('chat-messages');
    if (!box || isMutatingChat) return;

    var rowEls = box.querySelectorAll('.msg-row');
    if (!rowEls || rowEls.length === 0) return;

    var nearBottom = (box.scrollHeight - box.scrollTop - box.clientHeight) < 90;
    isMutatingChat = true;

    try {
      for (var i = 0; i < rowEls.length; i++) {
        var rowEl = rowEls[i];
        var metaEl = rowEl.querySelector('.msg-meta');
        var bubbleEl = rowEl.querySelector('.msg-bubble');
        if (!metaEl || !bubbleEl) continue;

        var rowData = (latestChatRows.length === rowEls.length) ? latestChatRows[i] : null;
        var senderEmail = rowData && rowData.sender_email ? rowData.sender_email.toLowerCase() : '';
        var senderName  = (rowData && rowData.sender_name) ? rowData.sender_name : (metaEl.textContent || '').split('•')[0].trim();

        var member = (senderEmail && membersByEmail[senderEmail])
          || membersByName[(senderName || '').toLowerCase()]
          || null;

        var finalName   = (member && member.display_name) ? member.display_name : (senderName || 'Member');
        var finalAvatar = (member && member.avatar_url) ? member.avatar_url : '';
        var finalEmail  = (member && member.email) ? member.email : senderEmail;

        var existingAv = rowEl.querySelector('.gp-chat-avatar');
        var avKey = finalAvatar + '|' + finalName + '|' + finalEmail;

        if (!rowEl.classList.contains('gp-has-avatar')) {
          rowEl.classList.add('gp-has-avatar');
          var bodyWrap = document.createElement('div');
          bodyWrap.className = 'gp-msg-body';
          metaEl.classList.add('gp-meta-clickable');
          metaEl.setAttribute('onclick', 'window.gpOpenProfile(\'' + esc(finalEmail) + '\', \'' + esc(finalName) + '\')');

          bodyWrap.appendChild(metaEl);
          bodyWrap.appendChild(bubbleEl);
          rowEl.innerHTML = buildAvatarHtml(finalAvatar, finalName, finalEmail);
          rowEl.appendChild(bodyWrap);
          rowEl.dataset.gpAvKey = avKey;
        } else if (existingAv && rowEl.dataset.gpAvKey !== avKey) {
          var temp = document.createElement('div');
          temp.innerHTML = buildAvatarHtml(finalAvatar, finalName, finalEmail);
          existingAv.replaceWith(temp.firstChild);
          rowEl.dataset.gpAvKey = avKey;
        }
      }
    } finally {
      isMutatingChat = false;
    }

    if (nearBottom) {
      box.scrollTop = box.scrollHeight;
    }
  }

  function startChatObserver() {
    var box = document.getElementById('chat-messages');
    if (!box || chatObserver) return;
    chatObserver = new MutationObserver(function () {
      if (!isMutatingChat) refreshChatAvatars();
    });
    chatObserver.observe(box, { childList: true });
  }

  // ===== 8. UPGRADE CHAT HEADER & FIRST-TIME ACCOUNT SETUP SCREEN =====
  function updateHeaderProfileUI() {
    var mine = getMyMemberObj();
    var brand = document.querySelector('.chat-brand');
    if (brand) {
      var badge = brand.querySelector('.chat-badge, .gp-header-avatar');
      if (badge) {
        badge.className = 'gp-header-avatar';
        badge.title = 'My Profile';
        badge.onclick = function () { window.gpOpenProfile(myEmailLower()); };
        badge.innerHTML = mine.avatar_url
          ? '<img src="' + esc(mine.avatar_url) + '" alt="' + esc(mine.display_name) + '" onerror="this.remove();" />'
          : esc(getInitials(mine.display_name));
      }
    }
    var tag = document.getElementById('chat-my-tag');
    if (tag) {
      tag.textContent = mine.display_name + ' \u2022 ' + (mine.wins || 0) + 'W - ' + (mine.losses || 0) + 'L';
    }
  }

  function upgradeChatHeaderButtons() {
    var actions = document.querySelector('.chat-actions');
    if (!actions || document.getElementById('gp-open-profile-btn')) return;

    // Replace old "Change Name" button with "Profile" button
    var btns = actions.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].textContent && btns[i].textContent.indexOf('Change Name') !== -1) {
        btns[i].id = 'gp-open-profile-btn';
        btns[i].className = 'chat-mini-btn gp-profile-btn';
        btns[i].textContent = 'Profile';
        btns[i].onclick = function () { window.gpOpenProfile(myEmailLower()); };
        return;
      }
    }

    var pBtn = document.createElement('button');
    pBtn.id = 'gp-open-profile-btn';
    pBtn.className = 'chat-mini-btn gp-profile-btn';
    pBtn.textContent = 'Profile';
    pBtn.onclick = function () { window.gpOpenProfile(myEmailLower()); };
    actions.insertBefore(pBtn, actions.firstChild);
  }

  function upgradeAccountSetupScreen() {
    var nameCard = document.querySelector('#screen-name .name-card');
    var nameInput = document.getElementById('member-name-input');
    if (!nameCard || !nameInput || document.getElementById('gp-setup-avatar-wrap')) return;

    var wrap = document.createElement('div');
    wrap.id = 'gp-setup-avatar-wrap';
    wrap.className = 'gp-setup-avatar-wrap';
    wrap.innerHTML = ''
      + '<div id="gp-setup-avatar-preview" class="gp-avatar-circle-lg" onclick="document.getElementById(\'gp-setup-pic-input\').click()">GP</div>'
      + '<button type="button" class="gp-pic-btn" onclick="document.getElementById(\'gp-setup-pic-input\').click()">+ Upload Profile Picture</button>'
      + '<input id="gp-setup-pic-input" type="file" accept="image/*" style="display:none;" />';

    var labelEl = nameCard.querySelector('.input-label');
    if (labelEl) nameCard.insertBefore(wrap, labelEl);
    else nameCard.insertBefore(wrap, nameInput);

    var h2 = nameCard.querySelector('h2');
    if (h2) h2.textContent = 'Create Your Profile';

    var saveBtn = document.getElementById('save-name-btn');
    if (saveBtn) saveBtn.textContent = 'Create Profile & Enter';

    var picInput = document.getElementById('gp-setup-pic-input');
    if (picInput) {
      picInput.addEventListener('change', function () {
        if (picInput.files && picInput.files[0]) {
          pendingSetupFile = picInput.files[0];
          var url = URL.createObjectURL(pendingSetupFile);
          var prev = document.getElementById('gp-setup-avatar-preview');
          if (prev) prev.innerHTML = '<img src="' + url + '" alt="Preview" />';
        }
      });
    }
  }

  // Override submitMemberName to save Name + Profile Picture together
  window.submitMemberName = function () {
    var input = document.getElementById('member-name-input');
    var errEl = document.getElementById('name-error');
    var btn   = document.getElementById('save-name-btn');
    var name  = (input && input.value ? input.value : '').trim();

    if (name.length < 2) {
      if (errEl) { errEl.textContent = 'কমপক্ষে ২ অক্ষরের একটা নাম লেখো।'; errEl.style.display = 'block'; }
      return;
    }
    if (errEl) errEl.style.display = 'none';
    if (btn) { btn.disabled = true; btn.textContent = 'Saving profile...'; }

    var nowIso = new Date().toISOString();
    safeSet(NAME_KEY, name);
    safeSet(DATE_KEY, nowIso);

    var uploadStep = pendingSetupFile
      ? uploadAvatarFile(pendingSetupFile).catch(function (err) {
          if (errEl) { errEl.textContent = err.message; errEl.style.display = 'block'; }
          return safeGet(AVATAR_KEY) || '';
        })
      : Promise.resolve(safeGet(AVATAR_KEY) || '');

    uploadStep.then(function (avatarUrl) {
      pendingSetupFile = null;
      if (avatarUrl) safeSet(AVATAR_KEY, avatarUrl);
      return saveMyProfileToCloud(name, avatarUrl);
    }).then(function () {
      if (btn) { btn.disabled = false; btn.textContent = 'Create Profile & Enter'; }
      fetchMembersDirectory();
      window.openNotebook(name, nowIso);
    });
  };

  // ===== 9. PROFILE MODAL (MY PROFILE + VIEW OTHER PLAYERS + LEADERBOARD) =====
  var modalTab = 'profile';
  var viewingEmail = '';
  var modalPendingFile = null;

  function buildProfileModal() {
    if (document.getElementById('gp-profile-modal')) return;
    var modal = document.createElement('div');
    modal.id = 'gp-profile-modal';
    modal.onclick = function (e) { if (e.target === modal) window.gpCloseProfile(); };
    modal.innerHTML = ''
      + '<div class="gp-prof-card">'
      + '  <div class="gp-prof-top">'
      + '    <div class="gp-prof-tabs">'
      + '      <button id="gp-ptab-prof" class="gp-prof-tab active" onclick="window.gpSwitchProfTab(\'profile\')">Profile</button>'
      + '      <button id="gp-ptab-lb" class="gp-prof-tab" onclick="window.gpSwitchProfTab(\'leaderboard\')">All Members</button>'
      + '    </div>'
      + '    <button class="gp-prof-close" onclick="window.gpCloseProfile()">&times;</button>'
      + '  </div>'
      + '  <div id="gp-prof-body" class="gp-prof-body"></div>'
      + '  <input id="gp-modal-pic-input" type="file" accept="image/*" style="display:none;" />'
      + '</div>';
    document.body.appendChild(modal);

    var mInput = document.getElementById('gp-modal-pic-input');
    if (mInput) {
      mInput.addEventListener('change', function () {
        if (mInput.files && mInput.files[0]) {
          modalPendingFile = mInput.files[0];
          var prevUrl = URL.createObjectURL(modalPendingFile);
          var circle = document.getElementById('gp-modal-avatar-circle');
          if (circle) circle.innerHTML = '<img src="' + prevUrl + '" alt="Preview" />';
          setModalMsg('নতুন ছবি সিলেক্ট হয়েছে — নিচে Save Profile চাপো।', '#fbbf24');
          mInput.value = '';
        }
      });
    }
  }

  function setModalMsg(text, color) {
    var el = document.getElementById('gp-prof-msg');
    if (!el) return;
    el.style.color = color || '#a1a1aa';
    el.textContent = text || '';
  }

  function renderProfileModalContent() {
    var body = document.getElementById('gp-prof-body');
    if (!body) return;

    var tProf = document.getElementById('gp-ptab-prof');
    var tLb   = document.getElementById('gp-ptab-lb');
    if (tProf) tProf.classList.toggle('active', modalTab === 'profile');
    if (tLb)   tLb.classList.toggle('active', modalTab === 'leaderboard');

    if (modalTab === 'leaderboard') {
      if (!membersList || membersList.length === 0) {
        body.innerHTML = '<div style="text-align:center;color:#71717a;padding:24px;font-size:13px;">No members loaded yet.</div>';
        return;
      }
      var html = '';
      for (var i = 0; i < membersList.length; i++) {
        var m = membersList[i];
        var em = (m.email || '').toLowerCase();
        var avInner = m.avatar_url
          ? '<img src="' + esc(m.avatar_url) + '" alt="' + esc(m.display_name) + '" onerror="this.remove();" />'
          : esc(getInitials(m.display_name));
        html += ''
          + '<div class="gp-lb-item" onclick="window.gpOpenProfile(\'' + esc(em) + '\')">'
          + '  <div class="gp-lb-left">'
          + '    <div class="gp-chat-avatar" style="width:38px;height:38px;">' + avInner + '</div>'
          + '    <div style="min-width:0;">'
          + '      <div class="gp-lb-name">' + esc(m.display_name || 'Member') + (em === myEmailLower() ? ' <span style="color:#f472b6;font-size:11px;">(You)</span>' : '') + '</div>'
          + '    </div>'
          + '  </div>'
          + '  <div class="gp-lb-wl">'
          + '    <span class="gp-pill-w">' + (m.wins || 0) + ' W</span>'
          + '    <span class="gp-pill-l">' + (m.losses || 0) + ' L</span>'
          + '  </div>'
          + '</div>';
      }
      body.innerHTML = html;
      return;
    }

    var targetEmail = (viewingEmail || myEmailLower()).toLowerCase();
    var isMe = (!targetEmail || targetEmail === myEmailLower());
    var prof = membersByEmail[targetEmail] || (isMe ? getMyMemberObj() : {
      email: targetEmail,
      display_name: viewingEmail || 'Member',
      avatar_url: '',
      wins: 0,
      losses: 0
    });

    var wins = prof.wins || 0;
    var losses = prof.losses || 0;
    var total = wins + losses;
    var winRate = total > 0 ? Math.round((wins / total) * 100) + '%' : '0%';
    var avHtml = prof.avatar_url
      ? '<img src="' + esc(prof.avatar_url) + '" alt="' + esc(prof.display_name) + '" onerror="this.remove();" />'
      : esc(getInitials(prof.display_name));

    var editBlock = isMe
      ? '<div style="margin-top:6px;">'
        + '  <label style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#a1a1aa;">Display Name</label>'
        + '  <input id="gp-modal-name-input" class="gp-prof-input" type="text" maxlength="32" value="' + esc(prof.display_name || '') + '" />'
        + '  <button id="gp-modal-save-btn" class="gp-prof-save" onclick="window.gpSaveModalProfile()">Save Profile</button>'
        + '  <div id="gp-prof-msg" class="gp-prof-msg"></div>'
        + '</div>'
      : '<div style="text-align:center;margin-top:8px;">'
        + '  <button class="gp-pic-btn" onclick="window.gpOpenProfile(\'' + esc(myEmailLower()) + '\')">View My Own Profile</button>'
        + '</div>';

    body.innerHTML = ''
      + '<div style="display:flex;flex-direction:column;align-items:center;text-align:center;">'
      + '  <div id="gp-modal-avatar-circle" class="gp-avatar-circle-lg"' + (isMe ? ' onclick="document.getElementById(\'gp-modal-pic-input\').click()"' : ' style="cursor:default;"') + '>' + avHtml + '</div>'
      + (isMe ? '<button class="gp-pic-btn" style="margin-top:10px;" onclick="document.getElementById(\'gp-modal-pic-input\').click()">Change Profile Picture</button>' : '')
      + '  <div style="font-size:22px;font-weight:900;color:#fff;margin-top:12px;">' + esc(prof.display_name || 'Member') + '</div>'
      + '  <div style="font-size:12px;color:#a1a1aa;margin-top:2px;">' + (isMe ? esc(myEmailLower()) : 'GoonPigs Member') + '</div>'
      + '</div>'
      + '<div class="gp-stats-grid">'
      + '  <div class="gp-stat-box"><div class="gp-stat-val" style="color:#34d399;">' + wins + '</div><div class="gp-stat-lbl">Wins</div></div>'
      + '  <div class="gp-stat-box"><div class="gp-stat-val" style="color:#f87171;">' + losses + '</div><div class="gp-stat-lbl">Losses</div></div>'
      + '  <div class="gp-stat-box"><div class="gp-stat-val" style="color:#f472b6;">' + winRate + '</div><div class="gp-stat-lbl">Win Rate</div></div>'
      + '</div>'
      + editBlock;
  }

  window.gpOpenProfile = function (email, fallbackName) {
    modalPendingFile = null;
    modalTab = 'profile';
    var em = (email || '').toLowerCase();
    if (!em && fallbackName) {
      var found = membersByName[fallbackName.toLowerCase()];
      if (found && found.email) em = found.email.toLowerCase();
    }
    viewingEmail = em || myEmailLower();

    var modal = document.getElementById('gp-profile-modal');
    if (modal) modal.classList.add('open');
    renderProfileModalContent();

    // Fetch latest Wins/Losses/Avatar from Supabase right when opening
    fetchMembersDirectory().then(function () {
      if (modal && modal.classList.contains('open')) {
        renderProfileModalContent();
      }
    });
  };

  window.gpCloseProfile = function () {
    modalPendingFile = null;
    var modal = document.getElementById('gp-profile-modal');
    if (modal) modal.classList.remove('open');
  };

  window.gpSwitchProfTab = function (tab) {
    modalTab = tab;
    renderProfileModalContent();
  };

  window.gpSaveModalProfile = function () {
    var nameInput = document.getElementById('gp-modal-name-input');
    var saveBtn   = document.getElementById('gp-modal-save-btn');
    var newName   = (nameInput && nameInput.value ? nameInput.value : '').trim();

    if (newName.length < 2) {
      setModalMsg('কমপক্ষে ২ অক্ষরের নাম দাও।', '#f87171');
      return;
    }

    if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = 'Saving...'; }
    setModalMsg(modalPendingFile ? 'Uploading profile picture...' : 'Saving...', '#a1a1aa');

    var curAvatar = getMyMemberObj().avatar_url || safeGet(AVATAR_KEY) || '';
    var step = modalPendingFile ? uploadAvatarFile(modalPendingFile) : Promise.resolve(curAvatar);

    step.then(function (finalAvatar) {
      modalPendingFile = null;
      safeSet(NAME_KEY, newName);
      if (finalAvatar) safeSet(AVATAR_KEY, finalAvatar);
      return saveMyProfileToCloud(newName, finalAvatar);
    }).then(function (ok) {
      if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = 'Save Profile'; }
      if (!ok) {
        setModalMsg('সেভ হয়নি — Supabase-এ নতুন Profile SQL রান করা আছে কিনা চেক করো।', '#f87171');
        return;
      }
      setModalMsg('প্রোফাইল আপডেট হয়েছে!', '#34d399');
      fetchMembersDirectory().then(function () {
        renderProfileModalContent();
      });
    }).catch(function (err) {
      if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = 'Save Profile'; }
      setModalMsg(err.message || 'Upload error', '#f87171');
    });
  };

  // ===== 10. LIFECYCLE & AUTO-RESTORE EXPIRED SESSION ON LOAD =====
  function startBackgroundServices() {
    upgradeChatHeaderButtons();
    startChatObserver();
    fetchMembersDirectory();

    if (!membersPollTimer) {
      membersPollTimer = setInterval(fetchMembersDirectory, 10000);
    }
    if (!tokenCheckTimer) {
      tokenCheckTimer = setInterval(function () {
        if (safeGet(REFRESH_KEY) && tokenNeedsRefresh(currentToken, 600)) {
          refreshSessionToken(true);
        }
      }, 120000);
    }
  }

  function stopBackgroundServices() {
    if (membersPollTimer) { clearInterval(membersPollTimer); membersPollTimer = null; }
    if (tokenCheckTimer)  { clearInterval(tokenCheckTimer);  tokenCheckTimer = null; }
  }

  // Wrap openNotebook so profile & avatar polling always start on entering Lounge
  var prevOpenNotebook = window.openNotebook;
  window.openNotebook = function (myName, isoDate) {
    if (typeof prevOpenNotebook === 'function') prevOpenNotebook(myName, isoDate);
    startBackgroundServices();
  };

  // Wrap FFA open so token is always fresh before uploading videos
  var prevOpenFFA = window.gpOpenFFA;
  if (typeof prevOpenFFA === 'function') {
    window.gpOpenFFA = function () {
      if (safeGet(REFRESH_KEY) && tokenNeedsRefresh(currentToken, 300)) {
        refreshSessionToken(true).then(function () { prevOpenFFA(); });
      } else {
        prevOpenFFA();
      }
    };
  }

  // Clear refresh token ONLY when user explicitly logs out
  var prevLogout = window.gpLogout;
  window.gpLogout = function () {
    stopBackgroundServices();
    window.gpCloseProfile();
    safeRemove(REFRESH_KEY);
    safeRemove(AVATAR_KEY);
    if (typeof prevLogout === 'function') prevLogout();
  };

  var origLogout = window.logout;
  window.logout = function () {
    stopBackgroundServices();
    window.gpCloseProfile();
    safeRemove(REFRESH_KEY);
    safeRemove(AVATAR_KEY);
    if (typeof origLogout === 'function') origLogout();
  };

  // Initialize UI enhancements
  upgradeAccountSetupScreen();
  upgradeChatHeaderButtons();
  buildProfileModal();

  // AUTO-RESTORE PERMANENT LOGIN:
  // If index.html saw an expired access_token and showed login screen,
  // but we have a saved gp_refresh_token -> silently restore session & skip login!
  if (!currentToken && safeGet(REFRESH_KEY)) {
    var statusEl = document.getElementById('js-status');
    if (statusEl) statusEl.textContent = 'Restoring your saved login...';

    refreshSessionToken(true).then(function (ok) {
      if (!ok) {
        if (statusEl) statusEl.textContent = 'GoonPigs v4.0 \u2022 Ready';
        return;
      }
      fetchMyCloudMember().then(function (existing) {
        if (existing && existing.display_name) {
          safeSet(NAME_KEY, existing.display_name);
          if (existing.avatar_url) safeSet(AVATAR_KEY, existing.avatar_url);
          window.openNotebook(existing.display_name, existing.created_at);
        } else if (safeGet(NAME_KEY)) {
          window.openNotebook(safeGet(NAME_KEY), safeGet(DATE_KEY));
        } else {
          startIntroVideo();
        }
      });
    });
  } else if (currentToken) {
    // Already logged in (e.g. fresh OAuth redirect or unexpired token)
    if (safeGet(REFRESH_KEY) && tokenNeedsRefresh(currentToken, 600)) {
      refreshSessionToken(true);
    }
    startBackgroundServices();
  }
})();
