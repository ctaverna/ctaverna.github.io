// The repolapse gallery: a player in an iframe and a grid of histories.
// The list and the files stay in the repolapse-gallery repository; this page only reads them.
// All text from index.json is set with textContent, never as HTML.
(function () {
  'use strict';

  var PLAYER = 'https://ctaverna.github.io/repolapse/play/';
  // To try a player built on this computer: gallery/?player=http://127.0.0.1:PORT/ (local addresses only).
  var asked = new URLSearchParams(location.search).get('player');
  if (asked && /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(asked)) PLAYER = asked;
  var FONT = '12'; // a small font gives the player more cells and a sharper picture
  var DATA = 'https://ctaverna.github.io/repolapse-gallery/gallery/';
  var PLAYER_ORIGIN = new URL(PLAYER).origin;

  var root = document.getElementById('rl-gallery');
  if (!root) return;
  var thumbs = root.getAttribute('data-thumbs');
  var $ = function (id) { return document.getElementById(id); };
  var frame = $('rl-player');
  var frameBox = $('rl-frame');
  var grid = $('rl-grid');
  var els = {
    name: $('rl-name'), meta: $('rl-meta'), summary: $('rl-summary'), watch: $('rl-watch'),
    full: $('rl-full'), open: $('rl-open'), repo: $('rl-repo'), next: $('rl-next'), filter: $('rl-filter'),
    sort: $('rl-sort'), count: $('rl-count'), error: $('rl-error')
  };

  var entries = [];   // in the order of index.json
  var shown = [];     // after filter and sort
  var current = null;
  var live = {};      // the choices of the visitor for the history on show (not carried to the next)

  function slug(e) { return e.file.replace(/\.json(\.gz)?$/, ''); }

  function years(e) {
    var a = e.first.slice(0, 4), b = e.last.slice(0, 4);
    return a === b ? a : a + '–' + b;
  }

  function describe(e) {
    return e.commits.toLocaleString('en') + ' commits · ' + e.authors.toLocaleString('en') +
      ' authors · ' + years(e);
  }

  function playerUrl(e, embed) {
    var u = new URL(PLAYER);
    if (embed) { u.searchParams.set('embed', '1'); u.searchParams.set('options', '1'); u.searchParams.set('controls', '1'); u.searchParams.set('font', FONT); }
    // Each history starts as the gallery's index says (style, scenery, hud); the visitor's own
    // choices in the player's panel are not carried over to the next one.
    // In a new tab, what the visitor chose for this history in the panel is kept.
    ['style', 'scenery', 'hud'].forEach(function (k) {
      var v = (!embed && k in live) ? live[k] : e[k];
      if (list(v)) u.searchParams.set(k, v);
    });
    if (typeof e.duration === 'number' && e.duration > 0 && e.duration <= 600) {
      u.searchParams.set('duration', String(e.duration));
    }
    u.searchParams.set('src', DATA + encodeURIComponent(e.file));
    return u.href;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function card(e) {
    var li = el('li');
    var a = el('a', 'rl-card');
    a.href = '#' + encodeURIComponent(slug(e));
    a.setAttribute('data-slug', slug(e));
    var img = el('img');
    img.src = thumbs + encodeURIComponent(slug(e)) + '.jpg';
    img.alt = '';
    img.width = 800; img.height = 420; img.loading = 'lazy';
    var body = el('span', 'rl-card-body');
    body.append(el('strong', 'rl-card-title', e.name),
      el('span', 'rl-meta', describe(e) + (e.anonymized ? ' · anonymized' : '')),
      el('span', 'rl-card-text', e.summary || ''));
    a.append(img, body);
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      select(e, true);
    });
    li.append(a);
    return li;
  }

  function mark() {
    var active = null;
    Array.prototype.forEach.call(grid.querySelectorAll('.rl-card'), function (a) {
      var on = current && a.getAttribute('data-slug') === slug(current);
      if (on) { a.setAttribute('aria-current', 'true'); active = a; } else a.removeAttribute('aria-current');
    });
    // Keep the playing card in view inside the scrolling list (only the list moves, not the page).
    if (active && grid.scrollHeight > grid.clientHeight) {
      var top = active.parentNode.offsetTop; // the grid is position: relative
      if (top < grid.scrollTop || top + active.offsetHeight > grid.scrollTop + grid.clientHeight) {
        grid.scrollTop = Math.max(0, top - 8);
      }
    }
  }

  // A count for Google Analytics (already on the page). Only the name of the history is sent.
  function track(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }

  function select(e, scroll) {
    current = e;
    live = {};
    track('repolapse_play', { history: slug(e), how: scroll ? 'chosen' : 'auto' });
    els.name.textContent = e.name;
    els.meta.textContent = describe(e);
    els.summary.textContent = e.summary || '';
    els.watch.textContent = e.watch ? 'Watch for: ' + e.watch : '';
    els.open.href = playerUrl(e, false);
    els.open.hidden = false;
    els.full.hidden = !frameBox.requestFullscreen;
    if (/^https:\/\//.test(e.url)) {
      els.repo.href = e.url;
      els.repo.textContent = e.url.replace(/^https:\/\//, '').replace(/\/+$/, '');
      els.repo.hidden = false;
    } else { els.repo.hidden = true; }
    frame.src = playerUrl(e, true);
    history.replaceState(null, '', '#' + encodeURIComponent(slug(e)));
    mark();
    // On a narrow screen the player is above the list: bring it back into view.
    if (scroll && window.matchMedia && window.matchMedia('(max-width: 991px)').matches) {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      frame.parentNode.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }
  }

  function render() {
    var q = els.filter.value.trim().toLowerCase();
    shown = entries.filter(function (e) {
      return !q || (e.name + ' ' + (e.summary || '') + ' ' + (e.watch || '')).toLowerCase().indexOf(q) >= 0;
    });
    var by = els.sort.value;
    var order = {
      commits: function (a, b) { return b.commits - a.commits; },
      authors: function (a, b) { return b.authors - a.authors; },
      newest: function (a, b) { return b.last.localeCompare(a.last); },
      oldest: function (a, b) { return a.first.localeCompare(b.first); }
    }[by];
    if (order) shown = shown.slice().sort(order);
    grid.textContent = '';
    shown.forEach(function (e) { grid.append(card(e)); });
    els.count.textContent = shown.length === entries.length
      ? entries.length + ' histories'
      : shown.length + ' of ' + entries.length + ' histories';
    mark();
  }

  function list(v) { return typeof v === 'string' && v.length <= 80 && /^[a-z, ]*$/i.test(v) ? v : ''; }

  window.addEventListener('message', function (ev) {
    if (ev.origin !== PLAYER_ORIGIN || ev.source !== frame.contentWindow || !ev.data) return;
    var d = ev.data;
    if (d.type === 'repolapse-options' && current) {
      ['style', 'scenery', 'hud'].forEach(function (k) { live[k] = list(d[k]); });
      els.open.href = playerUrl(current, false);
      return;
    }
    if (d.type !== 'repolapse-ended' || !els.next.checked || shown.length < 2) return;
    var i = shown.findIndex(function (e) { return current && slug(e) === slug(current); });
    select(shown[(i + 1) % shown.length], false);
  });

  els.open.addEventListener('click', function () { track('repolapse_open_in_player', { history: current ? slug(current) : '' }); });

  // Full screen: the frame fills the screen; Esc (or the same button) goes back to the page.
  els.full.addEventListener('click', function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else { frameBox.requestFullscreen(); track('repolapse_fullscreen'); }
  });

  // A tip about the gear, shown on the first visit only. The page remembers in this browser
  // (localStorage) that it was closed; nothing is sent anywhere.
  var tip = $('rl-tip');
  var TIP_KEY = 'repolapse-gallery-tip-seen';
  function tipSeen() { try { return localStorage.getItem(TIP_KEY) === '1'; } catch (e) { return true; } }
  function closeTip() {
    tip.hidden = true;
    try { localStorage.setItem(TIP_KEY, '1'); } catch (e) { /* private mode: show it again next time */ }
  }
  // The player is on the same site, so the tip can find the gear and point at it, and close
  // when the gear is used. With a player from another site the tip keeps its place from the CSS.
  function gear() {
    try { return frame.contentDocument && frame.contentDocument.getElementById('options-button'); } catch (e) { return null; }
  }
  function placeTip() {
    var g = gear();
    if (!g || tip.hidden) return;
    var r = g.getBoundingClientRect();
    if (!r.width) return;
    var box = frameBox.getBoundingClientRect();
    tip.style.bottom = Math.max(0, box.height - r.top + 10) + 'px';
    // The arrow is 23px from the right edge of the tip: put it over the middle of the gear.
    tip.style.right = Math.max(4, box.width - (r.left + r.width / 2) - 23) + 'px';
    if (!g.dataset.rlTip) {
      g.dataset.rlTip = '1';
      g.addEventListener('click', closeTip);
    }
  }
  if (tip && !tipSeen()) {
    // The player's bar can move while the history loads: follow it while the tip is open.
    setTimeout(function () {
      tip.hidden = false;
      placeTip();
      var follow = setInterval(function () { if (tip.hidden) clearInterval(follow); else placeTip(); }, 500);
    }, 1500);
    frame.addEventListener('load', function () { setTimeout(placeTip, 300); });
    window.addEventListener('resize', placeTip);
    $('rl-tip-ok').addEventListener('click', closeTip);
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !tip.hidden) closeTip(); });
  }

  els.filter.addEventListener('input', render);
  els.sort.addEventListener('change', render);

  fetch(DATA + 'index.json')
    .then(function (r) { if (!r.ok) throw new Error('index.json: ' + r.status); return r.json(); })
    .then(function (data) {
      if (data.version !== 1 || !Array.isArray(data.entries)) throw new Error('unknown format');
      entries = data.entries;
      if (!entries.length) { els.name.textContent = 'No histories yet'; return; }
      render();
      var wanted = decodeURIComponent(location.hash.slice(1));
      select(entries.find(function (e) { return slug(e) === wanted; }) || entries[0], false);
    })
    .catch(function (err) {
      els.name.textContent = 'The list could not be loaded';
      els.error.textContent = String(err.message || err);
      els.error.hidden = false;
    });
})();
