// Theme toggle + mobile menu. The initial theme is set by a small inline
// script in each page's <head> so there is no flash of the wrong colours.
(function () {
  var root = document.documentElement;
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function storedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  // ----- Theme -----
  var themeBtn = document.querySelector('[data-theme-toggle]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  applyTheme(root.getAttribute('data-theme') || (prefersDark.matches ? 'dark' : 'light'));

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
    });
  }

  // Follow the OS setting live, unless the visitor has picked a theme.
  if (prefersDark.addEventListener) {
    prefersDark.addEventListener('change', function (e) {
      if (!storedTheme()) applyTheme(e.matches ? 'dark' : 'light');
    });
  }

  // ----- Mobile menu -----
  var header = document.querySelector('.site-header');
  var menuBtn = document.querySelector('[data-menu-toggle]');
  if (!header || !menuBtn) return;

  function setMenu(open) {
    if (open) header.setAttribute('data-menu-open', '');
    else header.removeAttribute('data-menu-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  menuBtn.addEventListener('click', function () {
    setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuBtn.focus();
    }
  });

  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) setMenu(false);
  });

  var wide = window.matchMedia('(min-width: 47.5625rem)');
  if (wide.addEventListener) {
    wide.addEventListener('change', function (e) { if (e.matches) setMenu(false); });
  }
})();
