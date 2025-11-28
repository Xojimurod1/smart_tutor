// Basic interactions for index.html
document.addEventListener('DOMContentLoaded', function () {
  // set year in footer
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();
      var id = href.slice(1);
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // CTA button scroll to contact
  var getEarly = document.getElementById('getEarly');
  if (getEarly) {
    getEarly.addEventListener('click', function () {
      var contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var navlinks = document.querySelector('.navlinks');
  if (navToggle && navlinks) {
    navToggle.addEventListener('click', function () {
      if (navlinks.style.display === 'flex') {
        navlinks.style.display = 'none';
      } else {
        navlinks.style.display = 'flex';
        navlinks.style.flexDirection = 'column';
        navlinks.style.position = 'absolute';
        navlinks.style.right = '16px';
        navlinks.style.top = '64px';
        navlinks.style.background = 'rgba(255,255,255,0.98)';
        navlinks.style.padding = '12px';
        navlinks.style.borderRadius = '8px';
        navlinks.style.boxShadow = '0 8px 20px rgba(12,20,50,0.08)';
      }
    });

    // close nav when clicking outside (mobile)
    document.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!navlinks.contains(target) && target !== navToggle && window.innerWidth <= 980) {
        navlinks.style.display = 'none';
      }
    });

    // make nav adaptive on resize
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980) {
        navlinks.style.display = 'flex';
        navlinks.style.position = 'static';
        navlinks.style.flexDirection = 'row';
        navlinks.style.boxShadow = 'none';
      } else {
        navlinks.style.display = 'none';
      }
    });
  }

  // Respect reduced motion if user prefers
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // disable smooth scroll if user prefers reduced motion
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.removeEventListener && a.removeEventListener('click', null);
    });
  }
});
