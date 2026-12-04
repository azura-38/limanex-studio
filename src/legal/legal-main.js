(function () {
  var STORAGE_KEY = 'limanex-theme-mode';

  function getSavedMode() {
    try {
      var m = window.localStorage.getItem(STORAGE_KEY);
      if (m === 'dark' || m === 'light') {
        return m;
      }
    } catch (_) {}
    return 'light';
  }

  function applyMode(mode) {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', mode === 'dark' ? '#111317' : '#F7F6F2');
    }
  }

  var currentMode = getSavedMode();
  applyMode(currentMode);

  // Inject synced Light/Dark toggle button in header actions
  var navActions = document.querySelector('.nav-actions');
  var menuToggle = document.getElementById('menu-toggle');
  if (navActions) {
    var themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'btn btn-sm btn-theme-toggle';

    function renderButtonState(mode) {
      var nextLabel = mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
      themeBtn.setAttribute('aria-label', nextLabel);
      themeBtn.title = nextLabel;
      themeBtn.textContent = mode === 'light' ? 'Dark' : 'Light';
    }

    renderButtonState(currentMode);

    themeBtn.addEventListener('click', function () {
      currentMode = currentMode === 'light' ? 'dark' : 'light';
      try {
        window.localStorage.setItem(STORAGE_KEY, currentMode);
      } catch (_) {}
      applyMode(currentMode);
      renderButtonState(currentMode);
    });

    var navCta = navActions.querySelector('.nav-cta-desktop');
    if (navCta && navCta.parentNode === navActions) {
      navActions.insertBefore(themeBtn, navCta);
    } else if (menuToggle && menuToggle.parentNode === navActions) {
      navActions.insertBefore(themeBtn, menuToggle);
    } else {
      navActions.prepend(themeBtn);
    }
  }

  // Mobile navigation toggle
  var mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    function closeMobileNav() {
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
    }

    menuToggle.addEventListener('click', function () {
      var isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
      mobileNav.hidden = isExpanded;
    });

    var mobileLinks = mobileNav.querySelectorAll('a');
    for (var i = 0; i < mobileLinks.length; i++) {
      mobileLinks[i].addEventListener('click', closeMobileNav);
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        closeMobileNav();
        menuToggle.focus();
      }
    });
  }
})();
