// Nav dropdowns (Channels, Tech Alliances): open on hover or focus (CSS), and on click/tap for touch.
// Opening one closes the others.
(function () {
  'use strict';
  var items = Array.prototype.slice.call(document.querySelectorAll('.nav-dd'));
  if (!items.length) return;
  function set(item, open) {
    item.classList.toggle('is-open', open);
    var btn = item.querySelector('.nav-dd-btn');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  items.forEach(function (item) {
    var btn = item.querySelector('.nav-dd-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = !item.classList.contains('is-open');
      items.forEach(function (other) { if (other !== item) set(other, false); });
      set(item, open);
    });
  });
  document.addEventListener('click', function (e) {
    items.forEach(function (item) { if (!item.contains(e.target)) set(item, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') items.forEach(function (item) { set(item, false); });
  });
})();
