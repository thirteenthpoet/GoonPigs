// ===================== GOONPIGS CHAT MODULE (chat.js) =====================
(function () {
  var chatPollTimer = null;
  var myChatName = '';
  var lastRenderedCount = 0;

  // 1. Inject Chat CSS automatically (so index.html stays clean)
  var style = document.createElement('style');
  style.textContent = [
    '#screen-chat { padding: 0; flex-direction: column; height: 100vh; align-items: stretch; justify-content: flex-start; }',
    '.chat-shell { display: flex; flex-direction: column; height: 100vh; max-width: 900px; width: 100%; margin: 0 auto; background: #09090b; border-left: 1px solid #27272a; border-right: 1px solid #27272a; }',
    '.chat-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 18px; background: #18181b; border-bottom: 1px solid #27272a; flex-shrink: 0; }',
    '.chat-brand { display: flex; align-items: center; gap: 10px; }',
    '.chat-badge { width: 36px; height: 36px; border-radius: 10px; background: linear-gradient(135deg, #db2777, #9333ea); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 14px; color: #fff; }',
    '.chat-actions { display: flex; gap: 8px; flex-wrap: wrap; }',
    '.chat-mini-btn { background: #27272a; border: none; color: #e4e4e7; padding: 7px 12px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; }',
    '.chat-mini-btn:hover { background: #3f3f46; }',
    '.chat-mini-btn.red { background: rgba(239,68,68,0.15); color: #f87171; }',
    '.chat-messages { flex: 1; overflow-y: auto; padding: 18px; display: flex; flex-direction: column; gap: 12px; }',
    '.msg-row { display: flex; flex-direction: column; max-width: 78%; }',
    '.msg-row.mine { align-self: flex-end; align-items: flex-end; }',
    '.msg-row.other { align-self: flex-start; align-items: flex-start; }',
    '.msg-meta { font-size: 11px; color: #a1a1aa; margin-bottom: 4px; padding: 0 4px; }',
    '.msg-bubble { padding: 10px 14px; border-radius: 16px; font-size: 14px; line-height: 1.45; word-break: break-word; white-space: pre-wrap; }',
    '.msg-row.mine .msg-bubble { background: linear-gradient(135deg, #db2777, #9333ea); color: #fff; border-bottom-right-radius: 4px; }',
    '.msg-row.other .msg-bubble { background: #18181b; border: 1px solid #27272a; color: #f4f4f5; border-bottom-left-radius: 4px; }',
    '.chat-status-bar { font-size: 12px; color: #fbbf24; background: rgba(245,158,11,0.12); padding: 8px 16px; display: none; text-align: center; border-bottom: 1px solid rgba(245,158,11,0.3); }',
    '.chat-input-bar { display: flex; gap: 10px; padding: 14px 16px; background: #18181b; border-top: 1px solid #27272a; flex-shrink: 0; }',
    '.chat-input { flex: 1; background: #09090b; border: 1px solid #3f3f46; border-radius: 12px; padding: 12px 14px; color: #fff; font-size: 14px; outline: none; }',
    '.chat-input:focus { border-color: #ec4899; }',
    '.chat-send-btn { padding: 0 22px; border: none; border-radius: 12px; background: linear-gradient(90deg, #db2777, #9333ea); color: #fff; font-weight: 700; font-size: 14px; cursor: pointer; }',
    '.chat-send-btn:disabled { opacity: 0.5; cursor: not-allowed; }'
  ].join('\n');
  document.head.appendChild(style);

  // 2. Build Chat UI inside #screen-chat
  var chatRoot = document.getElementById('screen-chat');
  if (chatRoot) {
    chatRoot.innerHTML = ''
      + '<div class="chat-shell">'
      + '  <div class="chat-header">'
      + '    <div class="chat-brand">'
      + '      <div class="chat-badge">GP</div>'
      + '      <div>'
      + '        <div style="font-weight:900;font-size:16px;color:#fff;">GoonPigs Lounge</div>'
      + '        <div id="chat-my-tag" style="font-size:11px;color:#f472b6;"></div>'
      + '      </div>'
      + '    </div>'
      + '    <div class="chat-actions">'
      + '      <button class="chat-mini-btn" onclick="window.gpChangeName()">Change Name</button>'
      + '      <button class="chat-mini-btn" onclick="window.gpReplayIntro()">Video</button>'
      + '      <button class="chat-mini-btn red" onclick="window.gpLogout()">Logout</button>'
      + '    </div>'
      + '  </div>'
      + '  <div id="chat-status-bar" class="chat-status-bar"></div>'
      + '  <div id="chat-messages" class="chat-messages"></div>'
      + '  <div class="chat-input-bar">'
      + '    <input id="chat-input" class="chat-input" type="text" maxlength="500" placeholder="Type a message..." />'
      + '    <button id="chat-send-btn" class="chat-send-btn" onclick="window.gpSendMessage()">Send</button>'
      + '  </div>'
      + '</div>';
  }

  // Update Name Screen button label to match Chat
  var saveBtn = document.getElementById('save-name-btn');
  if (saveBtn) saveBtn.textContent = 'Enter Chat Room';

  var inputEl = document.getElementById('chat-input');
  if (inputEl) {
    inputEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        window.gpSendMessage();
      }
    });
  }

  function showChatWarning(msg) {
    var bar = document.getElementById('chat-status-bar');
    if (!bar) return;
    if (!msg) {
      bar.style.display = 'none';
      return;
    }
    bar.textContent = msg;
    bar.style.display = 'block';
  }

  function stopChatPolling() {
    if (chatPollTimer) {
      clearInterval(chatPollTimer);
      chatPollTimer = null;
    }
  }

  function formatMsgTime(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  }

  function fetchMessages(forceScroll) {
    if (!currentToken) return;
    fetch(SUPABASE_URL + '/rest/v1/messages?select=*&order=created_at.asc&limit=100', {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken
      }
    }).then(function (res) {
      if (res.status === 401) {
        showChatWarning('Session expired. Please Logout and Sign in again.');
        return null;
      }
      if (!res.ok) {
        showChatWarning('Chat database not ready. Run the SQL query in Supabase SQL Editor first.');
        return null;
      }
      showChatWarning('');
      return res.json();
    }).then(function (rows) {
      if (!rows) return;
      renderMessages(rows, forceScroll);
    }).catch(function () {
      showChatWarning('Connection issue... retrying');
    });
  }

  function renderMessages(rows, forceScroll) {
    var box = document.getElementById('chat-messages');
    if (!box) return;

    var nearBottom = (box.scrollHeight - box.scrollTop - box.clientHeight) < 80;

    if (rows.length === 0) {
      box.innerHTML = '<div style="text-align:center;color:#71717a;font-size:13px;margin:auto;">No messages yet. Say hi to start the chat!</div>';
      lastRenderedCount = 0;
      return;
    }

    if (!forceScroll && rows.length === lastRenderedCount) return;
    lastRenderedCount = rows.length;

    var html = '';
    for (var i = 0; i < rows.length; i++) {
      var m = rows[i];
      var isMine = (m.sender_email && currentEmail && m.sender_email.toLowerCase() === currentEmail.toLowerCase());
      html += '<div class="msg-row ' + (isMine ? 'mine' : 'other') + '">'
        + '<div class="msg-meta">' + escapeHtml(m.sender_name || 'Member') + ' • ' + escapeHtml(formatMsgTime(m.created_at)) + '</div>'
        + '<div class="msg-bubble">' + escapeHtml(m.content) + '</div>'
        + '</div>';
    }
    box.innerHTML = html;

    if (forceScroll || nearBottom) {
      box.scrollTop = box.scrollHeight;
    }
  }

  window.gpSendMessage = function () {
    var input = document.getElementById('chat-input');
    var btn = document.getElementById('chat-send-btn');
    var text = (input.value || '').trim();
    if (!text) return;

    btn.disabled = true;
    input.value = '';

    fetch(SUPABASE_URL + '/rest/v1/messages', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + currentToken,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sender_email: currentEmail || 'unknown',
        sender_name: myChatName || 'Member',
        content: text,
        msg_type: 'text'
      })
    }).then(function (res) {
      btn.disabled = false;
      if (!res.ok) {
        showChatWarning('Could not send message. Make sure the SQL table is created in Supabase.');
        input.value = text;
        return;
      }
      fetchMessages(true);
      input.focus();
    }).catch(function () {
      btn.disabled = false;
      input.value = text;
      showChatWarning('Network error while sending message.');
    });
  };

  function openChatRoom(displayName) {
    myChatName = displayName || safeGet(NAME_KEY) || 'Member';
    var tag = document.getElementById('chat-my-tag');
    if (tag) tag.textContent = 'Signed in as ' + myChatName;

    showOnly('screen-chat');
    lastRenderedCount = -1;
    fetchMessages(true);

    stopChatPolling();
    chatPollTimer = setInterval(function () {
      fetchMessages(false);
    }, 2500);

    if (inputEl) inputEl.focus();
  }

  // Override openNotebook from index.html so login goes straight to Chat
  window.openNotebook = function (myName) {
    openChatRoom(myName);
  };

  window.gpChangeName = function () {
    stopChatPolling();
    changeMyName();
  };

  window.gpReplayIntro = function () {
    stopChatPolling();
    replayIntro();
  };

  window.gpLogout = function () {
    stopChatPolling();
    logout();
  };
})();