// Shared behaviour for case-study pages (same as the homepage)
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Glass nav after scrolling
  var nav = document.getElementById('nav');
  var onScroll = function () { nav.classList.toggle('scrolled', scrollY > 12); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile menu
  var btn = document.getElementById('menuBtn');
  var setMenu = function (open) {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  document.querySelectorAll('#mobileMenu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Ambient light: drifts on its own, eases toward the cursor
  var ls = document.querySelectorAll('.ambient i'), l1 = ls[0], l2 = ls[1];
  var tx = innerWidth * .78, ty = innerHeight * .3, x1 = tx, y1 = ty, x2 = tx - 200, y2 = ty + 180, t = 0, mouse = false;
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { mouse = true; tx = e.clientX; ty = e.clientY; } }, { passive: true });
  addEventListener('resize', function () { if (!mouse) { tx = innerWidth * .78; ty = innerHeight * .3; } });
  (function tick() {
    t += .004;
    var dx = Math.sin(t) * 60, dy = Math.cos(t * .8) * 40;
    x1 += (tx + dx - x1) * .04; y1 += (ty + dy - y1) * .04;
    x2 += (tx - 160 - dx - x2) * .02; y2 += (ty + 140 - dy - y2) * .02;
    l1.style.transform = 'translate3d(' + x1 + 'px,' + y1 + 'px,0)';
    l2.style.transform = 'translate3d(' + x2 + 'px,' + y2 + 'px,0)';
    if (!reduce) requestAnimationFrame(tick);
  })();

  // Cursor sheen on glass surfaces
  document.querySelectorAll('.glass').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Findings bubbles: pop in one by one, then float gently
  var bub = document.getElementById('bubbles');
  if (bub) {
    var bo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        bub.classList.add('in'); bo.disconnect();
        if (!reduce) setTimeout(function () { bub.classList.add('float'); }, 1600);
      });
    }, { threshold: .25 });
    bo.observe(bub);
  }

  // Gentle reveal on scroll
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // Count-up for numbers
  var so = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      so.unobserve(e.target);
      var el = e.target, raw = el.dataset.target, suf = el.dataset.suffix || '';
      var sign = raw[0] === '-' ? '−' : raw[0] === '+' ? '+' : '', to = Math.abs(parseFloat(raw));
      if (reduce) { el.textContent = sign + to + suf; return; }
      var start = performance.now();
      (function step(now) {
        var p = Math.min((now - start) / 1400, 1), v = Math.round((1 - Math.pow(1 - p, 3)) * to);
        el.textContent = sign + v + suf;
        if (p < 1) requestAnimationFrame(step);
      })(start);
    });
  }, { threshold: .5 });
  document.querySelectorAll('[data-target]').forEach(function (el) { so.observe(el); });
})();
