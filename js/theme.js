/* Theme switch: follows the computer's setting until the visitor clicks the button, then remembers the choice. */
(function () {
  var KEY = 'theme';
  var mq = window.matchMedia('(prefers-color-scheme: light)');

  function saved() {
    try { var v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null; } catch (e) { return null; }
  }
  function fromSystem() { return mq.matches ? 'light' : 'dark'; }

  function apply(theme) {
    var root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#faf8f5' : '#0a0a0a');
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      var label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
  }

  // apply immediately (the inline head script already did this, this keeps the state in sync)
  apply(saved() || fromSystem());

  // while the visitor has not chosen a theme, follow the computer when its setting changes
  if (mq.addEventListener) {
    mq.addEventListener('change', function () { if (!saved()) apply(fromSystem()); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: the choice lasts until reload */ }
      apply(next);
    });
    apply(document.documentElement.dataset.theme);
  });
})();
