// ===================== GOONPIGS AUTO PHOTO DECK (cards.js) =====================
//
// >>> এখানে নতুন কারো নাম অ্যাড বা বাদ দিতে পারো <<<
var CELEB_LIST = [
  'Ana de Armas',
  'Aurora Aksnes',
  'Millie Bobby Brown',
  'Dua Lipa',
  'Pokimane',
  "Charli D'Amelio",
  'Jenna Ortega',
  'Taylor Swift',
  'Brooke Monk',
  'Sydney Sweeney',
  'Olivia Rodrigo',
  'Elizabeth Olsen',
  'Scarlett Johansson',
  'Sabrina Carpenter',
  'Zendaya',
  'Billie Eilish',
  'Addison Rae',
  'Dakota Johnson',
  'Sadie Sink',
  'Madison Beer',
  'Florence Pugh',
  'Emilia Clarke',
  'Emma Watson',
  'McKenna Grace',
  'Hailee Steinfeld',
  'Brie Larson',
  'Margot Robbie',
  'Emma Myers'
];

var PHOTOS_PER_PERSON = 50;

// ============================================================================
//  নিচের কোডে হাত দেওয়ার দরকার নেই (Auto Photo Loader Engine)
// ============================================================================
(function () {
  var photoCache = {};
  var activeName = '';
  var isLoading = false;

  // 1. Inject CSS for Auto Photo Deck
  var style = document.createElement('style');
  style.textContent = [
    '#celeb-deck-section { background: #18181b; border: 1px solid #27272a; border-radius: 16px; padding: 14px; }',
    '.celeb-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 10px; }',
    '.celeb-select { flex: 1; min-width: 180px; background: #09090b; border: 1px solid #3f3f46; border-radius: 10px; padding: 9px 12px; color: #fff; font-size: 13px; font-weight: 700; outline: none; cursor: pointer; }',
    '.celeb-select:focus { border-color: #ec4899; }',
    '.celeb-search-input { flex: 1; min-width: 150px; background: #09090b; border: 1px solid #3f3f46; border-radius: 10px; padding: 9px 12px; color: #fff; font-size: 13px; outline: none; }',
    '.celeb-search-input:focus { border-color: #ec4899; }',
    '.celeb-load-btn { padding: 9px 16px; border: none; border-radius: 10px; background: linear-gradient(90deg, #db2777, #9333ea); color: #fff; font-size: 12px; font-weight: 800; cursor: pointer; white-space: nowrap; }',
    '.celeb-load-btn:hover { opacity: 0.92; }',
    '.celeb-load-btn:disabled { opacity: 0.5; cursor: not-allowed; }',
    '.celeb-status { font-size: 12px; color: #a1a1aa; margin-bottom: 8px; }',
    '.celeb-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(115px, 1fr)); gap: 9px; max-height: 360px; overflow-y: auto; padding-right: 4px; }',
    '.celeb-card-tile { background: #09090b; border: 1px solid #27272a; border-radius: 11px; overflow: hidden; cursor: pointer; transition: border-color 0.15s, transform 0.12s; }',
    '.celeb-card-tile:hover { border-color: #ec4899; transform: translateY(-2px); }',
    '.celeb-card-thumb { width: 100%; height: 115px; background: #111113; overflow: hidden; position: relative; }',
    '.celeb-card-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.celeb-card-num { position: absolute; bottom: 4px; right: 4px; background: rgba(0,0,0,0.75); color: #f9a8d4; font-size: 10px; font-weight: 800; padding: 1px 6px; border-radius: 6px; }',
    '.celeb-card-cap { padding: 6px 7px; font-size: 11px; font-weight: 700; color: #e4e4e7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }'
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

  // 2. Mount the Auto Photo Deck inside Battle Body (right above custom deck)
  function mountCelebDeck() {
    var battleBody = document.querySelector('#battle-shell .battle-body');
    var customDeck = document.getElementById('b-deck-section');
    if (!battleBody || document.getElementById('celeb-deck-section')) return;

    var optionsHtml = '<option value="">-- Select a Name (28 Ready) --</option>';
    for (var i = 0; i < CELEB_LIST.length; i++) {
      optionsHtml += '<option value="' + esc(CELEB_LIST[i]) + '">' + (i + 1) + '. ' + esc(CELEB_LIST[i]) + '</option>';
    }

    var box = document.createElement('div');
    box.id = 'celeb-deck-section';
    box.innerHTML = ''
      + '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">'
      + '  <div style="font-size:13px;font-weight:800;color:#fff;">Auto Photo Deck (Up to ' + PHOTOS_PER_PERSON + ' Photos Each)</div>'
      + '  <div style="font-size:11px;color:#f472b6;font-weight:700;">Click any photo to play as Battle Card</div>'
      + '</div>'
      + '<div class="celeb-bar">'
      + '  <select id="celeb-select" class="celeb-select" onchange="window.gpSelectCeleb(this.value)">' + optionsHtml + '</select>'
      + '  <input id="celeb-custom-search" class="celeb-search-input" type="text" placeholder="Or type any name..." onkeydown="if(event.key===\'Enter\') window.gpSearchCustomCeleb()" />'
      + '  <button id="celeb-search-btn" class="celeb-load-btn" onclick="window.gpSearchCustomCeleb()">Load 50</button>'
      + '</div>'
      + '<div id="celeb-status" class="celeb-status">Pick a name from the dropdown above to load photos instantly.</div>'
      + '<div id="celeb-grid" class="celeb-grid"></div>';

    if (customDeck && customDeck.parentNode === battleBody) {
      battleBody.insertBefore(box, customDeck);
    } else {
      battleBody.appendChild(box);
    }
  }

  function setStatus(msg) {
    var el = document.getElementById('celeb-status');
    if (el) el.textContent = msg;
  }

  function isGoodPhoto(title, info) {
    if (!info) return false;
    var mime = (info.mime || '').toLowerCase();
    if (mime !== 'image/jpeg' && mime !== 'image/png' && mime !== 'image/webp') return false;
    if (info.width && info.width < 220) return false;
    if (info.height && info.height < 220) return false;

    var lowerTitle = (title || '').toLowerCase();
    var banned = ['signature', 'autograph', 'logo', 'wordmark', 'icon', 'flag_of', 'map_of', 'coat_of_arms', 'diagram', 'screenshot', 'album_cover', 'poster_text'];
    for (var i = 0; i < banned.length; i++) {
      if (lowerTitle.indexOf(banned[i]) !== -1) return false;
    }
    return !!(info.thumburl || info.url);
  }

  function queryWikimedia(searchTerm, limit) {
    var api = 'https://commons.wikimedia.org/w/api.php'
      + '?action=query'
      + '&format=json'
      + '&origin=*'
      + '&generator=search'
      + '&gsrnamespace=6'
      + '&gsrlimit=' + encodeURIComponent(limit)
      + '&gsrsearch=' + encodeURIComponent(searchTerm)
      + '&prop=imageinfo'
      + '&iiprop=url|mime|size'
      + '&iiurlwidth=700';

    return fetch(api)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !data.query || !data.query.pages) return [];
        var pagesObj = data.query.pages;
        var pages = [];
        for (var k in pagesObj) {
          if (Object.prototype.hasOwnProperty.call(pagesObj, k)) {
            pages.push(pagesObj[k]);
          }
        }
        pages.sort(function (a, b) { return (a.index || 999) - (b.index || 999); });

        var cards = [];
        for (var i = 0; i < pages.length; i++) {
          var p = pages[i];
          var info = (p.imageinfo && p.imageinfo.length > 0) ? p.imageinfo[0] : null;
          if (!isGoodPhoto(p.title, info)) continue;
          cards.push({
            pageid: p.pageid,
            thumb: info.thumburl || info.url,
            full: info.thumburl || info.url
          });
        }
        return cards;
      })
      .catch(function () { return []; });
  }

  function fetchPhotosForName(personName) {
    var cleanName = (personName || '').trim();
    if (!cleanName) return;

    activeName = cleanName;
    if (photoCache[cleanName]) {
      renderCelebPhotos(cleanName, photoCache[cleanName]);
      return;
    }

    if (isLoading) return;
    isLoading = true;
    var btn = document.getElementById('celeb-search-btn');
    if (btn) btn.disabled = true;

    setStatus('Loading photos for ' + cleanName + '...');
    var grid = document.getElementById('celeb-grid');
    if (grid) grid.innerHTML = '';

    // 1st query: exact quoted name for high accuracy
    queryWikimedia('"' + cleanName + '" filetype:bitmap', 50).then(function (firstBatch) {
      if (firstBatch.length >= 25) {
        return firstBatch;
      }
      // 2nd fallback query: unquoted if fewer than 25 results
      return queryWikimedia(cleanName + ' filetype:bitmap', 50).then(function (secondBatch) {
        var seen = {};
        var merged = [];
        var all = firstBatch.concat(secondBatch);
        for (var i = 0; i < all.length; i++) {
          if (!seen[all[i].pageid]) {
            seen[all[i].pageid] = true;
            merged.push(all[i]);
          }
        }
        return merged;
      });
    }).then(function (items) {
      isLoading = false;
      if (btn) btn.disabled = false;

      var cards = [];
      var maxCount = Math.min(items.length, PHOTOS_PER_PERSON);
      var slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '_');

      for (var i = 0; i < maxCount; i++) {
        cards.push({
          id: 'wiki_' + slug + '_' + items[i].pageid,
          name: cleanName + ' #' + (i + 1),
          type: 'image',
          src: items[i].full
        });
      }

      photoCache[cleanName] = cards;
      renderCelebPhotos(cleanName, cards);
    }).catch(function () {
      isLoading = false;
      if (btn) btn.disabled = false;
      setStatus('Could not load photos right now. Try again in a moment.');
    });
  }

  function renderCelebPhotos(personName, cards) {
    var grid = document.getElementById('celeb-grid');
    if (!grid) return;

    if (!cards || cards.length === 0) {
      setStatus('No free public photos found for "' + personName + '" on Wikimedia Commons. You can add custom links in battle.js.');
      grid.innerHTML = '';
      return;
    }

    setStatus('Loaded ' + cards.length + ' photos for ' + personName + ' — click any card to throw it into Battle!');

    var html = '';
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      html += ''
        + '<div class="celeb-card-tile" onclick="window.gpPlayAutoCard(' + i + ')">'
        + '  <div class="celeb-card-thumb">'
        + '    <img src="' + esc(c.src) + '" alt="' + esc(c.name) + '" loading="lazy" />'
        + '    <span class="celeb-card-num">#' + (i + 1) + '</span>'
        + '  </div>'
        + '  <div class="celeb-card-cap">' + esc(c.name) + '</div>'
        + '</div>';
    }
    grid.innerHTML = html;
  }

  window.gpSelectCeleb = function (name) {
    if (!name) return;
    var input = document.getElementById('celeb-custom-search');
    if (input) input.value = '';
    fetchPhotosForName(name);
  };

  window.gpSearchCustomCeleb = function () {
    var input = document.getElementById('celeb-custom-search');
    var select = document.getElementById('celeb-select');
    var typed = input ? input.value.trim() : '';
    var chosen = typed || (select ? select.value : '');
    if (!chosen) {
      setStatus('Select a name from the dropdown or type a name first.');
      return;
    }
    fetchPhotosForName(chosen);
  };

  window.gpPlayAutoCard = function (index) {
    var list = photoCache[activeName];
    if (!list || !list[index]) return;

    // Make sure player joined P1 or P2 first
    var customDeck = document.getElementById('b-deck-section');
    if (customDeck && customDeck.style.display === 'none') {
      alert('আগে ওপর থেকে Join P1 অথবা Join P2 বাটনে ক্লিক করে সিটে বসো!');
      return;
    }

    var card = list[index];
    if (typeof CARDS_DECK === 'undefined' || typeof window.gpPlayCard !== 'function') {
      alert('Battle Mode loaded হয়নি—index.html-এ battle.js এর নিচে cards.js বসাও।');
      return;
    }

    // Temporarily add to CARDS_DECK so battle.js plays it cleanly without cluttering custom deck
    CARDS_DECK.push(card);
    try {
      window.gpPlayCard(card.id);
    } finally {
      CARDS_DECK.pop();
    }
  };

  mountCelebDeck();
})();
