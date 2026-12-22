(function () {
  var htmlEl = document.documentElement;
  var langBtn = document.getElementById('lang-switch');
  var navToggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');

  // 1. Bilingual EN / ZH toggle with localStorage persistence
  function setLang(lang) {
    var normalized = lang === 'zh' ? 'zh' : 'en';
    htmlEl.setAttribute('data-lang', normalized);
    htmlEl.setAttribute('lang', normalized === 'zh' ? 'zh-CN' : 'en');
    document.title = normalized === 'zh' ? '陈鑫哲 | 个人学术主页' : 'Xinzhe Chen (陈鑫哲)';
    try {
      localStorage.setItem('site-lang', normalized);
    } catch (e) {}
  }

  setLang(htmlEl.getAttribute('data-lang') || 'en');

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var current = htmlEl.getAttribute('data-lang') || 'en';
      setLang(current === 'en' ? 'zh' : 'en');
    });
  }

  // 2. Mobile navigation menu toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Active section indicator on scroll
  var sections = Array.from(document.querySelectorAll('section.content-section[id]'));
  var navAnchorMap = {};
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
    navAnchorMap[a.getAttribute('href').slice(1)] = a;
  });

  function updateActiveNav() {
    var scrollY = window.scrollY + 130;
    var activeId = 'about-me';
    for (var i = 0; i < sections.length; i++) {
      var sec = sections[i];
      var top = sec.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollY) {
        activeId = sec.id;
      }
    }
    Object.keys(navAnchorMap).forEach(function (id) {
      navAnchorMap[id].classList.toggle('is-active', id === activeId);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // 4. Lightbox for enlarging paper teaser figures
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.pub-card__media[data-lightbox]').forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = thumb.getAttribute('data-lightbox');
      lightboxImg.alt = thumb.getAttribute('data-caption') || '';
      if (lightboxCaption) {
        lightboxCaption.textContent = thumb.getAttribute('data-caption') || '';
      }
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });
})();
