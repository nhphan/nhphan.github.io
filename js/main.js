(function () {
  'use strict';

  /* ---------- Navbar: mobile toggle + scrolled style ---------- */
  var nav = document.getElementById('mainNav');
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('navMenu');

  function closeMenu() {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  var toTop = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle('is-scrolled', y > 40);
    toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0 });
  });

  /* ---------- Active nav link while scrolling ---------- */
  var links = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------- Toggle boxes (Short Bio, ...) ---------- */
  document.querySelectorAll('[data-toggle-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = document.getElementById(btn.getAttribute('data-toggle-target'));
      if (!box) return;
      box.hidden = !box.hidden;
      btn.setAttribute('aria-expanded', box.hidden ? 'false' : 'true');
    });
  });

  /* ---------- Email (assembled at runtime to avoid scrapers) ---------- */
  document.querySelectorAll('[data-email-user]').forEach(function (el) {
    var addr = el.getAttribute('data-email-user') + '@' + el.getAttribute('data-email-domain');
    el.setAttribute('href', 'mailto:' + addr);
  });

  /* ---------- Publication filter tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-pub-filter]'));
  var pubs = Array.prototype.slice.call(document.querySelectorAll('.pub'));

  function matches(p, view) {
    if (view === 'all') return p.getAttribute('data-status') !== 'review';
    if (view === 'selected') return p.hasAttribute('data-selected');
    return p.getAttribute('data-status') === view;
  }

  function setFilter(view) {
    pubs.forEach(function (p) {
      p.hidden = !matches(p, view);
    });
    tabs.forEach(function (t) {
      var active = t.getAttribute('data-pub-filter') === view;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  tabs.forEach(function (t) {
    var view = t.getAttribute('data-pub-filter');
    t.addEventListener('click', function () { setFilter(view); });
  });
  setFilter('selected');

  /* ---------- Image lightbox for photo links ---------- */
  var box = document.getElementById('lightbox');
  var boxImg = box.querySelector('img');
  var spinner = box.querySelector('.spinner');

  function openBox(src, alt) {
    spinner.hidden = false;
    boxImg.style.visibility = 'hidden';
    boxImg.onload = function () {
      spinner.hidden = true;
      boxImg.style.visibility = 'visible';
    };
    boxImg.src = src;
    boxImg.alt = alt || '';
    box.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeBox() {
    box.hidden = true;
    boxImg.removeAttribute('src');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('a[data-lightbox]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // allow open in new tab
      e.preventDefault();
      openBox(a.getAttribute('href'), a.getAttribute('data-lightbox'));
    });
  });
  box.addEventListener('click', closeBox);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !box.hidden) closeBox();
  });

  /* ---------- Footer year ---------- */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
