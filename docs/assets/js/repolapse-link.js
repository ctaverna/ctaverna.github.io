// Makes a link to the web player for a history file that is online.
// Everything happens in the page: nothing is sent anywhere.
(function () {
  'use strict';

  var PLAYER = 'https://ctaverna.github.io/repolapse/play/';
  var SCENERY = {
    skyline: ['trees', 'weather', 'traffic'],
    treemap: ['gaps', 'flash', 'fade'],
    petri: ['motion', 'life', 'flash', 'fade']
  };
  var PANELS = ['header', 'board', 'calendar', 'ticker', 'summary'];
  var PANELS_DEFAULT = ['header', 'board', 'calendar', 'ticker'];

  var root = document.getElementById('rl-maker');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var src = $('rl-src'), style = $('rl-style'), sceneryBox = $('rl-scenery'), panelBox = $('rl-panels'),
    out = $('rl-link'), frameOut = $('rl-iframe'), openLink = $('rl-open'), copy = $('rl-copy'), note = $('rl-note');

  function box(parent, name, value, on) {
    var l = document.createElement('label');
    var i = document.createElement('input');
    i.type = 'checkbox'; i.value = value; i.checked = on;
    i.addEventListener('change', update);
    l.append(i, ' ' + name);
    parent.append(l);
  }

  function fillScenery() {
    sceneryBox.textContent = '';
    SCENERY[style.value].forEach(function (n) { box(sceneryBox, n, n, true); });
  }

  function checked(parent) {
    return Array.prototype.filter.call(parent.querySelectorAll('input'), function (i) { return i.checked; })
      .map(function (i) { return i.value; });
  }

  // A page of github.com is turned into the address of the file itself.
  function address(text) {
    var t = text.trim();
    var m = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/.exec(t);
    if (m) return 'https://raw.githubusercontent.com/' + m[1] + '/' + m[2] + '/' + m[3];
    return t;
  }

  function update() {
    var a = address(src.value);
    note.textContent = '';
    if (!/^https:\/\/[^\s]+$/.test(a)) {
      out.textContent = 'Paste the address of a history file (https) to get the link.';
      frameOut.textContent = '';
      openLink.hidden = true; copy.hidden = true;
      return;
    }
    var u = new URL(PLAYER);
    u.searchParams.set('src', a);
    if (style.value !== 'skyline') u.searchParams.set('style', style.value);
    var all = SCENERY[style.value], on = checked(sceneryBox);
    if (on.length === 0) u.searchParams.set('scenery', 'none');
    else if (on.length < all.length) u.searchParams.set('scenery', on.join(','));
    var panels = checked(panelBox);
    var same = panels.length === PANELS_DEFAULT.length && PANELS_DEFAULT.every(function (p) { return panels.indexOf(p) >= 0; });
    if (panels.length === 0) u.searchParams.set('hud', 'none');
    else if (!same) u.searchParams.set('hud', PANELS.filter(function (p) { return panels.indexOf(p) >= 0; }).join(','));
    var d = Number($('rl-duration').value);
    if (d > 0 && d !== 60) u.searchParams.set('duration', String(Math.min(600, d)));
    if ($('rl-loop').checked) u.searchParams.set('loop', '1');
    var link = u.href;
    out.textContent = link;
    var e = new URL(link);
    e.searchParams.set('embed', '1');
    frameOut.textContent = '<iframe src="' + e.href + '" width="800" height="500" allow="fullscreen"></iframe>';
    openLink.href = link; openLink.hidden = false; copy.hidden = false;
    if (/^https:\/\/raw\.githubusercontent\.com\//.test(a) === false && /github\.com/.test(a)) {
      note.textContent = 'This looks like a page of GitHub, not the file. Open the file on GitHub and use its Raw address.';
    }
  }

  PANELS.forEach(function (p) { box(panelBox, p, p, PANELS_DEFAULT.indexOf(p) >= 0); });
  fillScenery();
  style.addEventListener('change', function () { fillScenery(); update(); });
  src.addEventListener('input', update);
  $('rl-duration').addEventListener('input', update);
  $('rl-loop').addEventListener('change', update);
  // A count for Google Analytics (already on the page). The address of the file is never sent.
  function track(name) {
    if (typeof window.gtag === 'function') window.gtag('event', name, { style: style.value });
  }
  openLink.addEventListener('click', function () { track('repolapse_link_opened'); });
  copy.addEventListener('click', function () {
    track('repolapse_link_copied');
    if (navigator.clipboard) navigator.clipboard.writeText(out.textContent).then(function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy the link'; }, 1500); });
  });
  update();
})();
