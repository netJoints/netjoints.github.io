/* Light / dark theme toggle.
   The inline script from templates/_theme_init.html.j2 has already set
   <html data-theme> (what is shown) and data-theme-pref (what the reader
   chose: system, light or dark) before first paint. This file wires the nav
   button, which cycles system → light → dark, saves the choice, and follows
   OS changes while the preference is "system". */
(function () {
  'use strict';
  var root = document.documentElement;
  var KEY = 'nj-theme';
  var ORDER = ['system', 'light', 'dark'];
  var LABEL = { system: 'Theme: match device', light: 'Theme: light', dark: 'Theme: dark' };
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

  function systemTheme() { return mq && mq.matches ? 'light' : 'dark'; }

  function apply(pref) {
    root.dataset.themePref = pref;
    root.dataset.theme = pref === 'system' ? systemTheme() : pref;
    var btn = document.getElementById('themeToggle');
    if (btn) {
      var next = ORDER[(ORDER.indexOf(pref) + 1) % ORDER.length];
      btn.setAttribute('aria-label', LABEL[pref] + '. Switch to ' + (next === 'system' ? 'match device' : next) + '.');
      btn.title = LABEL[pref];
    }
  }

  function save(pref) {
    try {
      if (pref === 'system') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, pref);
    } catch (e) { /* storage blocked: the choice lasts for this page only */ }
  }

  var initial = root.dataset.themePref;
  apply(ORDER.indexOf(initial) === -1 ? 'system' : initial);

  var btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var pref = ORDER[(ORDER.indexOf(root.dataset.themePref) + 1) % ORDER.length];
      save(pref);
      apply(pref);
    });
  }

  if (mq) {
    var onChange = function () { if (root.dataset.themePref === 'system') apply('system'); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  // Another tab changed the theme: follow it.
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) apply(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'system');
  });
})();
