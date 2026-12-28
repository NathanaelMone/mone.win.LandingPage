/* mone.win — under construction */
(function () {
  'use strict';

  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  var metaTheme = document.getElementById('meta-theme-color');
  if (!btn) return;

  function sync() {
    var isDark = root.getAttribute('data-theme') === 'dark';
    btn.textContent = isDark ? 'Light' : 'Dark';
    btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#141413' : '#faf9f6');
  }

  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('mone-theme', next);
    } catch (e) {}
    sync();
  });

  sync();
}());
