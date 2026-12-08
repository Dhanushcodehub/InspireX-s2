import * as THREE from 'three';

// Track the earth renderer and animation frames so we can destroy cleanly on route change
let earthRenderer = null;
let earthAnimFrame = null;
let sparkAnimFrame = null;
let glowAnimFrame = null;
let heroStarAnimFrame = null;
let aboutLogoAnimFrame = null;
let regCtaAnimFrame = null;
let speakersDeckAnimFrame = null;
let footerParticlesAnimFrame = null;
let animAbortController = null;

let loaderHasPlayed = false;

export function destroyEarth() {
  if (animAbortController) {
    animAbortController.abort();
    animAbortController = null;
  }
  if (earthAnimFrame) {
    cancelAnimationFrame(earthAnimFrame);
    earthAnimFrame = null;
  }
  if (heroStarAnimFrame) {
    cancelAnimationFrame(heroStarAnimFrame);
    heroStarAnimFrame = null;
  }
  if (aboutLogoAnimFrame) {
    cancelAnimationFrame(aboutLogoAnimFrame);
    aboutLogoAnimFrame = null;
  }
  if (regCtaAnimFrame) {
    cancelAnimationFrame(regCtaAnimFrame);
    regCtaAnimFrame = null;
  }
  if (speakersDeckAnimFrame) {
    cancelAnimationFrame(speakersDeckAnimFrame);
    speakersDeckAnimFrame = null;
  }
  if (footerParticlesAnimFrame) {
    cancelAnimationFrame(footerParticlesAnimFrame);
    footerParticlesAnimFrame = null;
  }
  if (sparkAnimFrame) {
    cancelAnimationFrame(sparkAnimFrame);
    sparkAnimFrame = null;
  }
  if (glowAnimFrame) {
    cancelAnimationFrame(glowAnimFrame);
    glowAnimFrame = null;
  }
  if (earthRenderer) {
    try { earthRenderer.dispose(); } catch(e) {}
    earthRenderer = null;
  }
  // Remove the canvas from the container so it doesn't duplicate
  var earthContainer = document.getElementById('earth-canvas-container');
  if (earthContainer) {
    while (earthContainer.firstChild) {
      earthContainer.removeChild(earthContainer.firstChild);
    }
  }
}

export function initAnimations() {
  destroyEarth();
  animAbortController = new AbortController();
  var signal = animAbortController.signal;

/* ============================================================
   INSPIRE X S2 — SHARED JAVASCRIPT
   Loader · Spark Canvas · Cursor · Nav · Reveal · Countdown ·
   FAQ · Card Tilt · Stats Count-up · Fill Bar · Back to Top ·
   3D Glowing Earth · Scroll Sequence · Space Starfield
============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isHome = window.location.pathname === '/' || window.location.pathname === '/index.html';

  /* ====================================================
     INJECT LOADER (centered Connect Club clockwise spin -> InspireX morph -> Hero handoff)
  ==================================================== */
  if (isHome && !loaderHasPlayed && !document.getElementById('loader')) {
    loaderHasPlayed = true;
    var loaderEl = document.createElement('div');
    loaderEl.id = 'loader';
    loaderEl.setAttribute('role', 'status');
    loaderEl.setAttribute('aria-label', 'Loading InspireX Season 2');
    loaderEl.innerHTML = `
      <div class="loader-aura" aria-hidden="true"></div>
      <div class="loader-emblem-center" id="loaderEmblemCenter" aria-hidden="true">
        <div class="loader-club-rotator">
          <img src="/connectclub-logo.png" class="loader-club-logo" alt="" />
        </div>
        <span class="loader-emblem-label">CONNECT CLUB</span>
      </div>
      <div class="loader-content">
        <div class="loader-pre">Connect Club Presents</div>
        <div class="loader-letters" id="loaderLetters"></div>
        <div class="loader-sub" id="loaderSub">SEASON &nbsp;2</div>
        <div class="loader-tagline" id="loaderTagline">Illuminating Minds &mdash; Building Bridges</div>
      </div>
      <div class="loader-curtain loader-curtain-l"></div>
      <div class="loader-curtain loader-curtain-r"></div>
    `;
    document.body.insertBefore(loaderEl, document.body.firstChild);
  }

  /* ====================================================
     LOADER
  ==================================================== */
  var loader = document.getElementById('loader');
  if (loader && !loader.dataset.ixInitialized) {
    loader.dataset.ixInitialized = '1';
    document.body.style.overflow = 'hidden';
    document.body.classList.add('ix-loading');

    /* Build InspireX Ahsing wordmark image inside #loaderLetters */
    var lettersEl = document.getElementById('loaderLetters');
    if (lettersEl && lettersEl.children.length === 0) {
      var wordImg = document.createElement('img');
      wordImg.src = '/inspirex-wordmark.png';
      wordImg.alt = 'InspireX';
      wordImg.className = 'loader-wordmark-img';
      lettersEl.appendChild(wordImg);
    }

    if (reduceMotion) {
      loader.classList.add('is-revealed');
      loader.classList.add('splitting');
      if (typeof window.revealHeroText === 'function') window.revealHeroText();
      document.body.classList.remove('ix-loading');
      loader.style.display = 'none';
      document.body.style.overflow = '';
    } else {
      /* Phase 2 — centered emblem pulse transitions directly into InspireX wordmark */
      setTimeout(function () {
        loader.classList.add('is-revealed');
      }, 1050);

      setTimeout(function () {
        var sub = document.getElementById('loaderSub');
        if (sub) sub.classList.add('visible');
      }, 1580);

      setTimeout(function () {
        var tag = document.getElementById('loaderTagline');
        if (tag) tag.classList.add('visible');
      }, 1740);

      /* Phase 3 — split curtains & morph INSPIREX 1:1 onto hero wordmark */
      setTimeout(function () {
        var lEl = document.getElementById('loaderLetters');
        var targetSpan = document.querySelector('.hero-wordmark-span');
        if (lEl && targetSpan) {
          var fromRect = lEl.getBoundingClientRect();
          var toRect = targetSpan.getBoundingClientRect();
          if (fromRect.width > 0 && fromRect.height > 0 && toRect.width > 0 && toRect.height > 0) {
            var dx = (toRect.left + toRect.width / 2) - (fromRect.left + fromRect.width / 2);
            var dy = (toRect.top + toRect.height / 2) - (fromRect.top + fromRect.height / 2);
            var sx = toRect.width / fromRect.width;
            var sy = toRect.height / fromRect.height;
            lEl.style.transform =
              'translate3d(' + dx.toFixed(2) + 'px, ' + dy.toFixed(2) + 'px, 0) scale(' + sx.toFixed(4) + ', ' + sy.toFixed(4) + ')';
          }
        }

        loader.classList.add('splitting');
        if (typeof window.revealHeroText === 'function') window.revealHeroText();

        setTimeout(function () {
          document.body.classList.remove('ix-loading');
          if (lEl) lEl.style.opacity = '0';
        }, 840);

        setTimeout(function () {
          loader.style.display = 'none';
          document.body.style.overflow = '';
        }, 1040);
      }, 2350);
    }
  } else if (isHome && (!loader || loader.style.display === 'none' || loader.dataset.ixInitialized === '1')) {
    // Loader already dismissed or re-initialized — ensure hero text stays revealed
    setTimeout(function () {
      if (typeof window.revealHeroText === 'function') window.revealHeroText();
    }, 100);
  }

  /* ====================================================
     HERO REVEAL FUNCTION
  ==================================================== */
  window.revealHeroText = function () {
    var seq = [
      { sel: '.hero-eyebrow-row',   delay: 140 },
      { sel: '.hero-season-corner', delay: 260 },
      { sel: '.hero-subhead',       delay: 340 },
      { sel: '.countdown',          delay: 460 }
    ];
    seq.forEach(function (item) {
      var el = document.querySelector(item.sel);
      if (!el) return;
      setTimeout(function () { el.classList.add('hero-show'); }, item.delay);
    });
  };

  /* ====================================================
     SPARK CANVAS — cursor trail (runs only while particles exist)
  ==================================================== */
  if (sparkAnimFrame) { cancelAnimationFrame(sparkAnimFrame); sparkAnimFrame = null; }

  var canvas = document.getElementById('sparkCanvas');
  var ctx, W = 0, H = 0, particles = [], lastSpawn = 0;

  function sparkLoop() {
    if (signal.aborted || !ctx) {
      sparkAnimFrame = null;
      return;
    }
    ctx.clearRect(0, 0, W, H);
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.026; p.life -= 0.02;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.fillStyle = 'rgba(' + p.col + ',' + p.life.toFixed(2) + ')';
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
    }
    if (particles.length > 0) {
      sparkAnimFrame = requestAnimationFrame(sparkLoop);
    } else {
      sparkAnimFrame = null;
    }
  }

  function spawn(x, y, n) {
    n = n || 3;
    for (var i = 0; i < n; i++) {
      particles.push({
        x: x, y: y,
        vx: (Math.random() - 0.5) * 2.2,
        vy: (Math.random() - 0.95) * 2.2,
        life: 1,
        size: Math.random() * 2.6 + 0.8,
        col: Math.random() > 0.38 ? '255,92,40' : '110,242,192'
      });
    }
    if (ctx && !sparkAnimFrame && !signal.aborted) {
      sparkAnimFrame = requestAnimationFrame(sparkLoop);
    }
  }
  window.ix_spawn = spawn;

  if (canvas) {
    ctx = canvas.getContext('2d');
    function resizeSpark() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
    window.addEventListener('resize', resizeSpark, { passive: true, signal: signal });
    resizeSpark();

    if (!reduceMotion) {
      window.addEventListener('pointermove', function (e) {
        var now = Date.now();
        if (now - lastSpawn > 24) { spawn(e.clientX, e.clientY, 2); lastSpawn = now; }
      }, { passive: true, signal: signal });
    }
  }

  /* ====================================================
     CURSOR GLOW (GPU transform + idle auto-stop)
  ==================================================== */
  var glow = document.getElementById('cursorGlow');
  if (glow && !reduceMotion) {
    var glX = -500, glY = -500, tX = -500, tY = -500;
    function glowLoop() {
      if (signal.aborted) { glowAnimFrame = null; return; }
      glX += (tX - glX) * 0.14;
      glY += (tY - glY) * 0.14;
      glow.style.transform = 'translate3d(' + glX.toFixed(1) + 'px, ' + glY.toFixed(1) + 'px, 0) translate(-50%, -50%)';
      if (Math.abs(tX - glX) > 0.4 || Math.abs(tY - glY) > 0.4) {
        glowAnimFrame = requestAnimationFrame(glowLoop);
      } else {
        glX = tX; glY = tY;
        glow.style.transform = 'translate3d(' + glX.toFixed(1) + 'px, ' + glY.toFixed(1) + 'px, 0) translate(-50%, -50%)';
        glowAnimFrame = null;
      }
    }
    window.addEventListener('pointermove', function (e) {
      tX = e.clientX;
      tY = e.clientY;
      if (!glowAnimFrame && !signal.aborted) {
        glowAnimFrame = requestAnimationFrame(glowLoop);
      }
    }, { passive: true, signal: signal });
  }

  /* ====================================================
     SCROLL PROGRESS BAR + NAV + SCROLLSPY + ANCHOR SCROLL
  ==================================================== */
  var meter = document.getElementById('ignitionMeter');
  var maxDocScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  function refreshDocScrollMax() {
    maxDocScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }
  window.addEventListener('resize', refreshDocScrollMax, { passive: true, signal: signal });
  if (typeof ResizeObserver !== 'undefined') {
    var bodyRO = new ResizeObserver(refreshDocScrollMax);
    bodyRO.observe(document.documentElement);
    signal.addEventListener('abort', function () { bodyRO.disconnect(); });
  }

  var siteHeader = document.getElementById('siteHeader');
  var navGlass = document.querySelector('.nav-glass');
  var hasHeroRegBtn = Boolean(document.getElementById('heroRegisterBtn'));
  var chromeRaf = null;
  function updateScrollChrome() {
    chromeRaf = null;
    if (signal.aborted) return;
    var y = window.scrollY || window.pageYOffset || 0;
    if (meter) {
      var prog = Math.min(1, Math.max(0, y / maxDocScroll));
      meter.style.transform = 'scaleX(' + prog.toFixed(4) + ')';
    }
    if (navGlass) {
      var isScrolled = y > 30;
      navGlass.classList.toggle('scrolled', isScrolled);
      if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', isScrolled);
        if (!hasHeroRegBtn) {
          siteHeader.classList.toggle('has-docked-cta', isScrolled);
        }
      }
    }
  }
  function onChromeScroll() {
    if (!chromeRaf) chromeRaf = requestAnimationFrame(updateScrollChrome);
  }
  window.addEventListener('scroll', onChromeScroll, { passive: true, signal: signal });
  updateScrollChrome();

  /* SCROLLSPY (zero layout thrash via IntersectionObserver) */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a');
  if (sections.length && navLinks.length && typeof IntersectionObserver !== 'undefined') {
    var navById = {};
    navLinks.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var hashIdx = href.indexOf('#');
      if (hashIdx >= 0) navById[href.slice(hashIdx + 1)] = a;
    });
    var spyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && navById[entry.target.id]) {
          navLinks.forEach(function (a) { a.classList.remove('active'); });
          navById[entry.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-38% 0px -52% 0px' });
    sections.forEach(function (sec) {
      if (navById[sec.id]) spyIO.observe(sec);
    });
    signal.addEventListener('abort', function () { spyIO.disconnect(); });
  }

  /* SMOOTH JS ANCHOR SCROLL (works reliably across sticky sections) */
  function getStaticDocumentTop(el) {
    var top = 0;
    var cur = el;
    var wasSticky = getComputedStyle(el).position === 'sticky';
    var prevPos = el.style.position;
    if (wasSticky) el.style.position = 'relative';
    while (cur) {
      top += cur.offsetTop;
      cur = cur.offsetParent;
    }
    if (wasSticky) el.style.position = prevPos;
    return top;
  }

  var anchorAnimRaf = null;
  function smoothScrollToY(targetY) {
    if (anchorAnimRaf) cancelAnimationFrame(anchorAnimRaf);
    if (reduceMotion) {
      window.scrollTo(0, targetY);
      return;
    }
    var startY = window.scrollY || window.pageYOffset || 0;
    var diff = targetY - startY;
    if (Math.abs(diff) < 2) return;
    var dur = Math.min(720, Math.max(280, Math.abs(diff) * 0.28));
    var startTime = performance.now();
    function step(now) {
      if (signal.aborted) { anchorAnimRaf = null; return; }
      var t = Math.min(1, (now - startTime) / dur);
      var ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      window.scrollTo(0, startY + diff * ease);
      if (t < 1) {
        anchorAnimRaf = requestAnimationFrame(step);
      } else {
        anchorAnimRaf = null;
      }
    }
    anchorAnimRaf = requestAnimationFrame(step);
  }

  document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href') || '';
      var hashIdx = href.indexOf('#');
      if (hashIdx < 0) return;
      var id = href.slice(hashIdx + 1);
      var target = document.getElementById(id);
      if (!target) return;
      if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
        e.preventDefault();
        var topY = getStaticDocumentTop(target);
        smoothScrollToY(Math.max(0, topY));
      }
    }, { signal: signal });
  });

  /* PAUSE OFFSCREEN CSS ANIMATIONS */
  if (typeof IntersectionObserver !== 'undefined') {
    var offscreenTargets = document.querySelectorAll('.hero, .brain-network-wrapper, .reviews, .train-animation');
    if (offscreenTargets.length) {
      var animVisIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle('ix-offscreen', !entry.isIntersecting);
        });
      }, { rootMargin: '250px 0px' });
      offscreenTargets.forEach(function (el) { animVisIO.observe(el); });
      signal.addEventListener('abort', function () { animVisIO.disconnect(); });
    }
  }

  /* ====================================================
     SCROLL REVEAL (IntersectionObserver)
  ==================================================== */
  var revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.11 });
  revealEls.forEach(function (el) { io.observe(el); });

  /* ====================================================
     STAT COUNT-UP
  ==================================================== */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var ioStat = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      ioStat.disconnect();
      var t0 = null, dur = 1500;
      requestAnimationFrame(function step(ts) {
        if (!t0) t0 = ts;
        var prog = Math.min((ts - t0) / dur, 1);
        var ease = 1 - Math.pow(1 - prog, 3);
        el.textContent = Math.round(target * ease);
        if (prog < 1) requestAnimationFrame(step);
        else el.textContent = target;
      });
    }, { threshold: 0.5 });
    ioStat.observe(el);
  });

  /* ====================================================
     COUNTDOWN
  ==================================================== */
  var cdTarget = new Date('2027-03-14T09:00:00+05:30');
  var cdEls = ['cdDays','cdHrs','cdMins','cdSecs'].map(function (id) {
    return document.getElementById(id);
  });
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick(el, val) {
    if (!el) return;
    var s = pad(val);
    if (el.textContent !== s) {
      el.textContent = s;
      el.classList.add('tick');
      setTimeout(function () { if (!signal.aborted) el.classList.remove('tick'); }, 220);
    }
  }
  function updateCD() {
    if (heroSection && heroSection.classList.contains('ix-offscreen')) return;
    var d = Math.max(0, cdTarget - new Date());
    tick(cdEls[0], Math.floor(d / 86400000));
    tick(cdEls[1], Math.floor((d % 86400000) / 3600000));
    tick(cdEls[2], Math.floor((d % 3600000)  / 60000));
    tick(cdEls[3], Math.floor((d % 60000)    / 1000));
  }
  if (cdEls[0]) {
    updateCD();
    var cdTimer = setInterval(updateCD, 1000);
    signal.addEventListener('abort', function () { clearInterval(cdTimer); });
  }

  /* ====================================================
     REGISTER PAGE COUNTDOWN
  ==================================================== */
  var regCdTarget = new Date('2026-09-13T08:00:00');
  var regCdEls = ['cd-days','cd-hours','cd-mins','cd-secs'].map(function (id) {
    return document.getElementById(id);
  });
  function updateRegCD() {
    var d = Math.max(0, regCdTarget - new Date());
    if (regCdEls[0]) regCdEls[0].textContent = pad(Math.floor(d / 86400000));
    if (regCdEls[1]) regCdEls[1].textContent = pad(Math.floor((d % 86400000) / 3600000));
    if (regCdEls[2]) regCdEls[2].textContent = pad(Math.floor((d % 3600000) / 60000));
    if (regCdEls[3]) regCdEls[3].textContent = pad(Math.floor((d % 60000) / 1000));
  }
  if (regCdEls[0]) {
    updateRegCD();
    var regCdTimer = setInterval(updateRegCD, 1000);
    signal.addEventListener('abort', function () { clearInterval(regCdTimer); });
  }

  /* ====================================================
     3D CARD TILT
  ==================================================== */
  if (!reduceMotion) {
    document.querySelectorAll('.tilt').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r  = card.getBoundingClientRect();
        var x  = e.clientX - r.left, y = e.clientY - r.top;
        var rx = ((y / r.height) - 0.5) * -11;
        var ry = ((x / r.width)  - 0.5) *  11;
        card.style.transform = 'perspective(800px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-6px)';
        card.style.setProperty('--mx', x + 'px');
        card.style.setProperty('--my', y + 'px');
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  /* ====================================================
     FAQ ACCORDION
  ==================================================== */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement;
      var ans  = item.querySelector('.faq-a');
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!wasOpen) {
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });
  var firstOpen = document.querySelector('.faq-item.open .faq-a');
  if (firstOpen) firstOpen.style.maxHeight = firstOpen.scrollHeight + 'px';

  /* ====================================================
     SEAT FILL BAR
  ==================================================== */
  var fillBar = document.getElementById('fillBar');
  if (fillBar) {
    var fbIO = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        fbIO.disconnect();
        setTimeout(function () { fillBar.style.width = '68%'; }, 300);
      }
    }, { threshold: 0.4 });
    fbIO.observe(fillBar);
  }

  /* ====================================================
     BACK TO TOP
  ==================================================== */
  var toTop = document.getElementById('toTop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ====================================================
     SCROLL INDICATOR
  ==================================================== */
  var scrollCue = document.querySelector('.scroll-cue');
  if (scrollCue) {
    var scrollTimer;
    window.addEventListener('scroll', function () {
      scrollCue.style.opacity = '0';
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        if (!signal.aborted && window.scrollY < 200) scrollCue.style.opacity = '1';
      }, 1200);
    }, { passive: true, signal: signal });
  }

  /* ====================================================
     HORIZONTAL SCROLL-DRIVEN TIMELINE (THE RUN OF SHOW)
  ==================================================== */
  (function () {
    var scheduleSec = document.getElementById('schedule');
    var trackViewport = document.getElementById('scheduleTrackViewport');
    var trackEl = document.getElementById('scheduleTrack');
    var ruleFill = document.getElementById('scheduleRuleFill');
    if (!scheduleSec || !trackViewport || !trackEl) return;

    var milestones = Array.from(trackEl.querySelectorAll('.sch-milestone'));
    var schTarget = 0;
    var schCurrent = 0;
    var schRaf = null;
    var schLastTs = 0;
    var cachedVpW = 720;
    var cachedMaxTrackX = 0;
    var cachedStartRulePx = 60;
    var cachedEndRulePx = 600;
    var cachedDotXs = [];

    function measureScheduleTrack() {
      cachedVpW = trackViewport.clientWidth || 720;
      cachedMaxTrackX = Math.max(0, trackEl.scrollWidth - cachedVpW + 40);
      cachedDotXs = milestones.map(function (ms) { return ms.offsetLeft + 18; });
      var firstDot = cachedDotXs[0] || 60;
      var lastDot = cachedDotXs.length ? cachedDotXs[cachedDotXs.length - 1] : trackEl.scrollWidth;
      cachedStartRulePx = Math.max(firstDot + 32, Math.min(cachedVpW * 0.54, lastDot));
      cachedEndRulePx = Math.max(cachedStartRulePx, lastDot + 90);
    }

    function clampS(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

    function updateScheduleTarget() {
      var rect = scheduleSec.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;
      if (rect.top > vh + 250 && schCurrent <= 0.0005) return;
      if (rect.bottom < -250 && schCurrent >= 0.9995) return;
      var maxScroll = Math.max(1, scheduleSec.offsetHeight - vh);
      var nextT = clampS(-rect.top / maxScroll);
      if (Math.abs(nextT - schTarget) < 0.0004 && Math.abs(schTarget - schCurrent) < 0.0004) return;
      schTarget = nextT;
      if (!schRaf) {
        schLastTs = performance.now();
        schRaf = requestAnimationFrame(tickSchedule);
      }
    }

    function applyScheduleFrame() {
      var p = schCurrent;
      var curX = p * cachedMaxTrackX;
      trackEl.style.transform = 'translate3d(-' + curX.toFixed(2) + 'px, 0, 0)';

      var ruleTipPx = cachedStartRulePx + p * (cachedEndRulePx - cachedStartRulePx);
      if (ruleFill) {
        ruleFill.style.width = ruleTipPx.toFixed(2) + 'px';
      }

      for (var i = 0; i < milestones.length; i++) {
        var landed = reduceMotion || cachedDotXs[i] <= ruleTipPx + 12;
        if (milestones[i]._landed !== landed) {
          milestones[i]._landed = landed;
          milestones[i].classList.toggle('is-landed', landed);
        }
      }
    }

    function tickSchedule(now) {
      if (signal.aborted) {
        schRaf = null;
        return;
      }
      if (reduceMotion) {
        schCurrent = schTarget;
        applyScheduleFrame();
        schRaf = null;
        return;
      }

      var dt = Math.min(0.05, Math.max(0.001, (now - schLastTs) * 0.001));
      schLastTs = now;
      var alpha = 1 - Math.exp(-dt * 15);
      schCurrent += (schTarget - schCurrent) * alpha;
      applyScheduleFrame();

      if (Math.abs(schTarget - schCurrent) > 0.0008) {
        schRaf = requestAnimationFrame(tickSchedule);
      } else {
        schCurrent = schTarget;
        applyScheduleFrame();
        schRaf = null;
      }
    }

    function onScheduleResize() {
      measureScheduleTrack();
      updateScheduleTarget();
    }

    measureScheduleTrack();
    window.addEventListener('scroll', updateScheduleTarget, { passive: true, signal: signal });
    window.addEventListener('resize', onScheduleResize, { passive: true, signal: signal });
    updateScheduleTarget();
    applyScheduleFrame();
  })();

  /* ====================================================
     3D GLOWING EARTH & SCROLL FRAME-BY-FRAME ANIMATION
  ==================================================== */
  var scrollState = { targetP: 0, currentP: 0 };

  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function createFallbackEarthTexture() {
    var c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    var g = c.getContext('2d');

    var oceanGrad = g.createLinearGradient(0, 0, 0, c.height);
    oceanGrad.addColorStop(0, '#09224a');
    oceanGrad.addColorStop(0.5, '#071a3d');
    oceanGrad.addColorStop(1, '#0b2956');
    g.fillStyle = oceanGrad;
    g.fillRect(0, 0, c.width, c.height);

    // Subtle landmass silhouettes & atmospheric swirls
    var blobs = [
      [180, 140, 120, 70], [260, 200, 75, 95], [300, 320, 65, 110],
      [520, 165, 110, 65], [560, 260, 85, 115], [700, 150, 175, 95],
      [780, 250, 95, 75], [840, 360, 75, 55]
    ];
    blobs.forEach(function (b, idx) {
      var rg = g.createRadialGradient(b[0], b[1], 10, b[0], b[1], Math.max(b[2], b[3]));
      rg.addColorStop(0, idx % 2 === 0 ? 'rgba(32, 115, 175, 0.85)' : 'rgba(26, 98, 155, 0.8)');
      rg.addColorStop(0.65, 'rgba(16, 65, 120, 0.5)');
      rg.addColorStop(1, 'rgba(8, 28, 66, 0)');
      g.fillStyle = rg;
      g.beginPath();
      g.ellipse(b[0], b[1], b[2], b[3], 0.25, 0, Math.PI * 2);
      g.fill();
    });

    // Subtle cloud bands
    g.fillStyle = 'rgba(180, 232, 255, 0.14)';
    for (var i = 0; i < 42; i++) {
      var cx = (i * 197) % c.width;
      var cy = 40 + ((i * 89) % (c.height - 80));
      g.beginPath();
      g.ellipse(cx, cy, 38 + (i % 5) * 18, 7 + (i % 3) * 4, 0.1, 0, Math.PI * 2);
      g.fill();
    }

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  var heroSection = document.querySelector('.hero');
  var globeAnchor = document.getElementById('heroGlobeAnchor');
  var heroContentWrap = document.getElementById('heroContentWrap');
  var heroScrollDetails = document.getElementById('heroScrollDetails');
  var heroScrollCtaWrap = document.getElementById('heroScrollCtaWrap');
  var heroRegisterBtn = document.getElementById('heroRegisterBtn');
  var rimFlareEl = document.getElementById('earthRimFlare');
  var earthContainer = document.getElementById('earth-canvas-container');
  var heroPlanet1 = document.getElementById('heroPlanet1');
  var heroPlanet2 = document.getElementById('heroPlanet2');
  var heroPlanet3 = document.getElementById('heroPlanet3');

  var isHeroVisible = true;
  if (heroSection && typeof IntersectionObserver !== 'undefined') {
    var heroVisIO = new IntersectionObserver(function (entries) {
      var vis = Boolean(entries[0] && entries[0].isIntersecting);
      if (vis !== isHeroVisible) {
        isHeroVisible = vis;
        if (isHeroVisible && !signal.aborted) {
          if (typeof startEarthLoop === 'function') startEarthLoop();
          if (typeof startStarLoop === 'function') startStarLoop();
        }
      }
    }, { rootMargin: '180px 0px' });
    heroVisIO.observe(heroSection);
    signal.addEventListener('abort', function () { heroVisIO.disconnect(); });
  }
  var startEarthLoop = null;
  var startStarLoop = null;

  function updateHeroScrollTarget() {
    if (!heroSection) return;
    var rect = heroSection.getBoundingClientRect();
    var maxScroll = Math.max(1, heroSection.offsetHeight - window.innerHeight);
    scrollState.targetP = clamp01(-rect.top / maxScroll);
  }

  if (heroSection) {
    updateHeroScrollTarget();
    window.addEventListener('scroll', updateHeroScrollTarget, { passive: true, signal: signal });
    window.addEventListener('resize', updateHeroScrollTarget, { passive: true, signal: signal });
  }

  if (earthContainer && typeof THREE !== 'undefined') {
    var w = earthContainer.clientWidth || 720;
    var h = earthContainer.clientHeight || w;

    var scene3D = new THREE.Scene();
    var camera3D = new THREE.PerspectiveCamera(40, w / Math.max(h, 1), 0.1, 1000);
    camera3D.position.set(0, 0, 300);

    earthRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    earthRenderer.setSize(w, h);
    earthRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    earthRenderer.setClearColor(0x000000, 0);
    earthContainer.appendChild(earthRenderer.domElement);

    // Lighting — moody space contrast + luminous edge rim light
    var ambientLight = new THREE.AmbientLight(0x182848, 0.72);
    scene3D.add(ambientLight);

    var sunLight = new THREE.DirectionalLight(0xdff4ff, 1.18);
    sunLight.position.set(-85, 115, 90);
    scene3D.add(sunLight);

    var blueFill = new THREE.PointLight(0x0066ff, 1.25, 420);
    blueFill.position.set(95, -20, 110);
    scene3D.add(blueFill);

    var rimLight = new THREE.DirectionalLight(0x00e5ff, 2.4);
    rimLight.position.set(0, 130, -40);
    scene3D.add(rimLight);

    // Sphere radius 79.1 matches var(--earth-size) inside 138% canvas at fov=40, z=300
    var EARTH_RADIUS = 79.1;
    var earthGeometry = new THREE.SphereGeometry(EARTH_RADIUS, 48, 48);
    var fallbackTex = createFallbackEarthTexture();
    var earthMat = new THREE.MeshPhongMaterial({
      map: fallbackTex,
      color: 0xd8ecff,
      emissive: 0x030e22,
      emissiveIntensity: 0.45,
      specular: 0x2563eb,
      shininess: 14
    });

    var textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin('anonymous');
    textureLoader.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg', function(tex) {
      earthMat.map = tex;
      earthMat.needsUpdate = true;
    });

    var earthMesh = new THREE.Mesh(earthGeometry, earthMat);
    earthMesh.rotation.z = 23.5 * Math.PI / 180;
    earthMesh.rotation.y = Math.PI * 0.85;
    scene3D.add(earthMesh);

    // Inner Fresnel atmosphere rim glow (hugs sphere's circular edges)
    var innerGlowGeo = new THREE.SphereGeometry(EARTH_RADIUS * 1.016, 48, 48);
    var innerGlowMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0x0066ff) },
        uAccent: { value: new THREE.Color(0x80f0ff) },
        uIntensity: { value: 1.25 }
      },
      vertexShader: [
        'varying vec3 vNormal;',
        'varying vec3 vViewPos;',
        'void main() {',
        '  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);',
        '  vNormal = normalize(normalMatrix * normal);',
        '  vViewPos = -mvPos.xyz;',
        '  gl_Position = projectionMatrix * mvPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'varying vec3 vNormal;',
        'varying vec3 vViewPos;',
        'uniform vec3 uColor;',
        'uniform vec3 uAccent;',
        'uniform float uIntensity;',
        'void main() {',
        '  vec3 n = normalize(vNormal);',
        '  vec3 v = normalize(vViewPos);',
        '  float rim = 1.0 - max(0.0, dot(n, v));',
        '  float glow = pow(rim, 3.0) * uIntensity;',
        '  vec3 col = mix(uColor, uAccent, pow(rim, 1.5));',
        '  gl_FragColor = vec4(col * glow, clamp(glow, 0.0, 0.95));',
        '}'
      ].join('\n'),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    scene3D.add(new THREE.Mesh(innerGlowGeo, innerGlowMat));

    // Outer volumetric atmosphere corona (BackSide — fades cleanly to zero at outer edge)
    var outerGlowGeo = new THREE.SphereGeometry(EARTH_RADIUS * 1.18, 48, 48);
    var outerGlowMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0x00b8ff) },
        uIntensity: { value: 1.55 }
      },
      vertexShader: [
        'varying vec3 vNormal;',
        'varying vec3 vViewPos;',
        'void main() {',
        '  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);',
        '  vNormal = normalize(normalMatrix * normal);',
        '  vViewPos = -mvPos.xyz;',
        '  gl_Position = projectionMatrix * mvPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'varying vec3 vNormal;',
        'varying vec3 vViewPos;',
        'uniform vec3 uColor;',
        'uniform float uIntensity;',
        'void main() {',
        '  vec3 n = normalize(vNormal);',
        '  vec3 v = normalize(vViewPos);',
        '  float rim = clamp(-dot(n, v), 0.0, 1.0);',
        '  float glow = pow(rim, 2.8) * uIntensity;',
        '  gl_FragColor = vec4(uColor * glow, clamp(glow * 0.9, 0.0, 0.85));',
        '}'
      ].join('\n'),
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    scene3D.add(new THREE.Mesh(outerGlowGeo, outerGlowMat));

    var baseRotY = Math.PI * 0.85;
    var mouseX = 0, mouseY = 0;
    var seasonTextTop = document.getElementById('season-text-top');
    var seasonTextBottom = document.getElementById('season-text-bottom');

    document.addEventListener('mousemove', function(event) {
      if (!reduceMotion) {
        mouseX = (event.clientX / window.innerWidth - 0.5) * 0.25;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 0.18;
      }
    }, { passive: true, signal: signal });

    window.addEventListener('resize', function() {
      if (!earthContainer || !earthRenderer) return;
      var nw = earthContainer.clientWidth || 720;
      var nh = earthContainer.clientHeight || nw;
      earthRenderer.setSize(nw, nh);
      camera3D.aspect = nw / Math.max(nh, 1);
      camera3D.updateProjectionMatrix();
    }, { passive: true, signal: signal });

    var earthLastTs = performance.now();
    function animateEarth(now) {
      if (signal.aborted || !isHeroVisible) {
        earthAnimFrame = null;
        return;
      }
      earthAnimFrame = requestAnimationFrame(animateEarth);

      var dt = Math.min(0.05, Math.max(0.001, ((now || performance.now()) - earthLastTs) * 0.001));
      earthLastTs = now || performance.now();

      // Frame-by-frame smooth scroll damping (fps-independent)
      if (reduceMotion) {
        scrollState.currentP = scrollState.targetP;
      } else {
        var eAlpha = 1 - Math.exp(-dt * 15);
        scrollState.currentP += (scrollState.targetP - scrollState.currentP) * eAlpha;
      }

      var p = scrollState.currentP;
      // Rise finishes cleanly at 74% scroll and holds the centered full sphere through 100%
      var rise = easeInOutCubic(clamp01(p / 0.74));
      var isSmall = window.innerWidth <= 640;
      var startY = isSmall ? 34 : 50;
      var endY = isSmall ? 6 : 4;
      var curY = startY + (endY - startY) * rise;
      var startScale = isSmall ? 1.22 : 1.18;
      var endScale = isSmall ? 1.02 : 0.98;
      var curScale = startScale + (endScale - startScale) * rise;

      if (globeAnchor) {
        globeAnchor.style.transform =
          'translate3d(-50%, calc(-50% + ' + curY.toFixed(3) + 'vh), 0) scale(' + curScale.toFixed(4) + ')';
      }

      // Parallax scroll choreography for distant background planets
      if (heroPlanet1) {
        var p1X = -(p * (isSmall ? 26 : 56));
        var p1Y = -(p * (isSmall ? 65 : 120));
        var p1S = 1 - p * 0.24;
        heroPlanet1.style.transform =
          'translate3d(' + p1X.toFixed(2) + 'px, ' + p1Y.toFixed(2) + 'px, 0) scale(' + p1S.toFixed(4) + ') rotate(' + (p * 32).toFixed(2) + 'deg)';
        heroPlanet1.style.opacity = (0.94 - p * 0.36).toFixed(3);
      }
      if (heroPlanet2) {
        var p2X = p * (isSmall ? 34 : 74);
        var p2Y = -(p * (isSmall ? 78 : 138));
        var p2S = 1 + p * 0.14;
        heroPlanet2.style.transform =
          'translate3d(' + p2X.toFixed(2) + 'px, ' + p2Y.toFixed(2) + 'px, 0) scale(' + p2S.toFixed(4) + ') rotate(' + (-p * 20).toFixed(2) + 'deg)';
        heroPlanet2.style.opacity = (0.95 - p * 0.32).toFixed(3);
      }
      if (heroPlanet3) {
        var p3X = p * (isSmall ? 46 : 96);
        var p3Y = -(p * (isSmall ? 52 : 84));
        var p3S = 1 - p * 0.18;
        heroPlanet3.style.transform =
          'translate3d(' + p3X.toFixed(2) + 'px, ' + p3Y.toFixed(2) + 'px, 0) scale(' + p3S.toFixed(4) + ')';
        heroPlanet3.style.opacity = (0.88 - p * 0.34).toFixed(3);
      }

      // Sweep the glowing rim flare clockwise around the circular edge as you scroll
      var flareDeg = rise * 115;
      if (rimFlareEl) {
        rimFlareEl.style.transform = 'rotate(' + flareDeg.toFixed(2) + 'deg)';
      }

      // Keep hero text block present throughout the globe rise until the hero scrolls away
      if (heroContentWrap) {
        var titleShiftVh = rise * (isSmall ? 2 : 3.5);
        heroContentWrap.style.opacity = '1';
        heroContentWrap.style.transform = 'translate3d(0, ' + titleShiftVh.toFixed(3) + 'vh, 0)';
      }

      // Reveal tagline, pass highlight, and Date/Location details smoothly when scrolling down
      if (heroScrollDetails) {
        var detailsP = easeInOutCubic(clamp01((p - 0.06) / 0.34));
        var detailsY = (1 - detailsP) * 26;
        heroScrollDetails.style.transform = 'translate3d(0, ' + detailsY.toFixed(2) + 'px, 0)';
        heroScrollDetails.style.opacity = detailsP.toFixed(3);
        heroScrollDetails.style.pointerEvents = detailsP > 0.25 ? 'auto' : 'none';
      }

      // Reveal Register Now button in middle of hero as you scroll down, then dock beneath navbar
      if (heroScrollCtaWrap) {
        var ctaReveal = easeInOutCubic(clamp01((p - 0.14) / 0.34));
        var ctaY = (1 - ctaReveal) * 28;
        var ctaScale = 0.92 + ctaReveal * 0.08;
        heroScrollCtaWrap.style.transform =
          'translate3d(0, ' + ctaY.toFixed(2) + 'px, 0) scale(' + ctaScale.toFixed(4) + ')';

        var shouldDock = false;
        if (heroSection && navGlass && p >= 0.92) {
          var navBottom = navGlass.getBoundingClientRect().bottom;
          var btnTop = heroScrollCtaWrap.getBoundingClientRect().top;
          if (btnTop <= navBottom + 14) {
            shouldDock = true;
          }
        }

        if (siteHeader) {
          siteHeader.classList.toggle('has-docked-cta', shouldDock);
        }

        if (shouldDock) {
          heroScrollCtaWrap.style.opacity = '0';
          heroScrollCtaWrap.style.pointerEvents = 'none';
        } else {
          heroScrollCtaWrap.style.opacity = ctaReveal.toFixed(3);
          heroScrollCtaWrap.style.pointerEvents = ctaReveal > 0.2 ? 'auto' : 'none';
        }
      }

      // Rotate 3D Earth with ambient spin + scroll-scrubbed rotation
      if (!reduceMotion) {
        baseRotY += 0.0024;
      }
      var scrollRotY = rise * Math.PI * 0.9;
      earthMesh.rotation.y += ((baseRotY + scrollRotY + mouseX) - earthMesh.rotation.y) * 0.08;
      earthMesh.rotation.x += ((mouseY * 0.55 + rise * 0.12) - earthMesh.rotation.x) * 0.08;

      // Sync directional rim light angle with the traveling horizon flare
      var flareRad = (flareDeg - 90) * Math.PI / 180;
      rimLight.position.set(Math.cos(flareRad) * 140, -Math.sin(flareRad) * 140, -35);

      // Subtle intensity boost as full sphere centers
      innerGlowMat.uniforms.uIntensity.value = 1.15 + rise * 0.25;
      outerGlowMat.uniforms.uIntensity.value = 1.4 + rise * 0.3;

      if (seasonTextTop || seasonTextBottom) {
        var textRotY = -(mouseX * 55);
        var textRotX = 4 + (mouseY * 55);
        var wmOpacity = (0.035 + rise * 0.025).toFixed(3);
        if (seasonTextTop) {
          seasonTextTop.style.opacity = wmOpacity;
          seasonTextTop.style.transform = 'translateX(-50%) perspective(1200px) rotateY(' + textRotY.toFixed(2) + 'deg) rotateX(' + textRotX.toFixed(2) + 'deg)';
        }
        if (seasonTextBottom) {
          seasonTextBottom.style.opacity = wmOpacity;
          seasonTextBottom.style.transform = 'translateX(-50%) perspective(1200px) rotateY(' + textRotY.toFixed(2) + 'deg) rotateX(' + textRotX.toFixed(2) + 'deg)';
        }
      }

      if (earthRenderer) earthRenderer.render(scene3D, camera3D);
    }
    startEarthLoop = function () {
      if (!earthAnimFrame && !signal.aborted && isHeroVisible) {
        earthLastTs = performance.now();
        earthAnimFrame = requestAnimationFrame(animateEarth);
      }
    };
    startEarthLoop();
  }

  /* ====================================================
     HERO ANIMATED SPACE & TWINKLING STARS CANVAS
  ==================================================== */
  (function () {
    var heroCanvas = document.getElementById('heroCanvas');
    if (!heroCanvas) return;
    var sCtx = heroCanvas.getContext('2d');
    if (!sCtx) return;

    var SW = 0, SH = 0, dpr = 1;
    var stars = [];
    var shootingStars = [];
    var mNX = 0, mNY = 0, smX = 0, smY = 0;

    function buildStars() {
      var isMobile = window.innerWidth < 768;
      var count = isMobile ? 170 : 320;
      stars = [];
      var palette = [
        '255,255,255',
        '210,242,255',
        '155,205,255',
        '255,232,205'
      ];
      for (var i = 0; i < count; i++) {
        var layer = Math.random();
        var radius = layer < 0.65 ? (0.45 + Math.random() * 0.75)
                   : layer < 0.92 ? (0.95 + Math.random() * 0.75)
                   : (1.55 + Math.random() * 0.95);
        stars.push({
          x: Math.random() * SW,
          y: Math.random() * SH,
          r: radius,
          depth: 0.25 + layer * 0.95,
          baseAlpha: 0.28 + Math.random() * 0.68,
          twinkleSpeed: 0.6 + Math.random() * 2.2,
          twinklePhase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 0.08,
          vy: -0.04 - Math.random() * 0.10,
          col: palette[Math.floor(Math.random() * palette.length)],
          sparkle: layer > 0.92
        });
      }
    }

    function resizeStarfield() {
      var parent = heroCanvas.parentElement;
      SW = (parent && parent.clientWidth) || window.innerWidth;
      SH = (parent && parent.clientHeight) || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      heroCanvas.width = Math.floor(SW * dpr);
      heroCanvas.height = Math.floor(SH * dpr);
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    }

    resizeStarfield();
    window.addEventListener('resize', resizeStarfield, { passive: true, signal: signal });
    window.addEventListener('mousemove', function (e) {
      mNX = (e.clientX / window.innerWidth - 0.5) * 2;
      mNY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true, signal: signal });

    var startTime = performance.now();
    var nextMeteorAt = startTime + 2200;

    function spawnMeteor(now) {
      shootingStars.push({
        x: SW * (0.15 + Math.random() * 0.7),
        y: SH * (0.06 + Math.random() * 0.35),
        vx: (Math.random() > 0.5 ? 1 : -1) * (5.5 + Math.random() * 3.5),
        vy: 2.2 + Math.random() * 2.2,
        len: 55 + Math.random() * 55,
        life: 1.0
      });
      nextMeteorAt = now + 3600 + Math.random() * 4800;
    }

    function renderStarfield(now) {
      if (signal.aborted || !isHeroVisible) {
        heroStarAnimFrame = null;
        return;
      }
      heroStarAnimFrame = requestAnimationFrame(renderStarfield);

      var elapsed = (now - startTime) * 0.001;
      sCtx.clearRect(0, 0, SW, SH);

      smX += (mNX - smX) * 0.04;
      smY += (mNY - smY) * 0.04;
      var scrollShift = scrollState.currentP * 95;

      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        if (!reduceMotion) {
          st.x += st.vx;
          st.y += st.vy;
          if (st.x < -4) st.x = SW + 4;
          if (st.x > SW + 4) st.x = -4;
          if (st.y < -4) st.y = SH + 4;
          if (st.y > SH + 4) st.y = -4;
        }

        var px = (st.x - smX * 14 * st.depth + SW) % SW;
        var py = ((st.y - smY * 10 * st.depth - scrollShift * st.depth) % SH + SH) % SH;

        var twinkle = reduceMotion ? 0.85 : (0.42 + 0.58 * Math.sin(elapsed * st.twinkleSpeed + st.twinklePhase));
        var alpha = st.baseAlpha * twinkle;

        if (st.sparkle) {
          var glowGrad = sCtx.createRadialGradient(px, py, 0, px, py, st.r * 4.2);
          glowGrad.addColorStop(0, 'rgba(' + st.col + ',' + (alpha * 0.85) + ')');
          glowGrad.addColorStop(0.45, 'rgba(' + st.col + ',' + (alpha * 0.25) + ')');
          glowGrad.addColorStop(1, 'rgba(' + st.col + ',0)');
          sCtx.fillStyle = glowGrad;
          sCtx.beginPath();
          sCtx.arc(px, py, st.r * 4.2, 0, Math.PI * 2);
          sCtx.fill();
        }

        sCtx.fillStyle = 'rgba(' + st.col + ',' + alpha.toFixed(3) + ')';
        sCtx.beginPath();
        sCtx.arc(px, py, st.r, 0, Math.PI * 2);
        sCtx.fill();
      }

      // Occasional subtle shooting star in deep space
      if (!reduceMotion) {
        if (now > nextMeteorAt) spawnMeteor(now);
        for (var m = shootingStars.length - 1; m >= 0; m--) {
          var ms = shootingStars[m];
          ms.x += ms.vx;
          ms.y += ms.vy;
          ms.life -= 0.022;
          if (ms.life <= 0) {
            shootingStars.splice(m, 1);
            continue;
          }
          var tx = ms.x - ms.vx * (ms.len / 8);
          var ty = ms.y - ms.vy * (ms.len / 8);
          var grad = sCtx.createLinearGradient(ms.x, ms.y, tx, ty);
          grad.addColorStop(0, 'rgba(220, 245, 255, ' + (ms.life * 0.85) + ')');
          grad.addColorStop(1, 'rgba(0, 229, 255, 0)');
          sCtx.strokeStyle = grad;
          sCtx.lineWidth = 1.4;
          sCtx.beginPath();
          sCtx.moveTo(ms.x, ms.y);
          sCtx.lineTo(tx, ty);
          sCtx.stroke();
        }
      }
    }

    startStarLoop = function () {
      if (!heroStarAnimFrame && !signal.aborted && isHeroVisible) {
        heroStarAnimFrame = requestAnimationFrame(renderStarfield);
      }
    };
    startStarLoop();
    setTimeout(function () { if (!signal.aborted) heroCanvas.classList.add('visible'); }, 60);
  })();

  /* ====================================================
     REGISTER CTA ("READY TO JOIN THE MOVEMENT?")
     TOP-MIDDLE EXPANDING BACKDROP + 14-03-2027 CLOCK
  ==================================================== */
  (function () {
    var regSection = document.getElementById('register');
    var expandCircle = document.getElementById('regExpandCircle');
    var spreadFill = document.getElementById('regSpreadFill');
    var expandRing = document.getElementById('regExpandRing');
    var centerHub = document.getElementById('regCenterHub');
    var bgWatermark = document.getElementById('regBgClockWatermark');
    var hourHand = document.getElementById('regClockHourHand');
    var minHand = document.getElementById('regClockMinHand');
    var odometerEl = document.getElementById('regOdometer');
    if (!regSection || !expandCircle) return;

    // Build rolling digit strips inside each .reg-odo-digit
    var digitReels = [];
    if (odometerEl) {
      var digitEls = odometerEl.querySelectorAll('.reg-odo-digit');
      digitEls.forEach(function (el) {
        var targetDigit = parseInt(el.getAttribute('data-target') || '0', 10);
        var cycles = parseInt(el.getAttribute('data-cycles') || '1', 10);
        var totalSteps = cycles * 10 + targetDigit;
        var strip = document.createElement('span');
        strip.className = 'reg-odo-strip';
        for (var n = 0; n <= totalSteps; n++) {
          var cell = document.createElement('span');
          cell.textContent = String(n % 10);
          strip.appendChild(cell);
        }
        el.innerHTML = '';
        el.appendChild(strip);
        digitReels.push({ strip: strip, totalSteps: totalSteps });
      });
    }

    var regTarget = 0, regCurrent = 0, regLastTs = 0;

    function clampV(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
    function easeOutC(t) { return 1 - Math.pow(1 - t, 3); }
    function easeInOutC(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

    function computeRegTarget() {
      var rect = regSection.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;
      if (rect.top > vh + 250 && regCurrent <= 0.0005) return false;
      if (rect.bottom < -250 && regCurrent >= 0.9995) return false;
      var totalTravel = Math.max(1, (vh * 0.90) + Math.max(0, regSection.offsetHeight - vh));
      regTarget = clampV((vh * 0.90 - rect.top) / totalTravel);
      return true;
    }

    function applyRegFrame() {
      var p = regCurrent;
      var hubIn = easeOutC(clampV(p / 0.18));
      var spread = easeInOutC(clampV((p - 0.06) / 0.72));
      var settleFade = 1 - clampV((spread - 0.72) / 0.28);
      var countProg = easeInOutC(clampV((p - 0.05) / 0.80));

      var logoScale = 0.9 + spread * 0.1;
      var logoRot = -(p * 420);
      expandCircle.style.transform =
        'translate(-50%, -50%) scale(' + logoScale.toFixed(4) + ') rotate(' + logoRot.toFixed(2) + 'deg)';
      expandCircle.style.opacity = (0.1 + hubIn * 0.05).toFixed(3);

      // Spread vibrant radial cobalt/cyan color wash + shockwave ring + hub from top-center behind the ticket
      if (spreadFill) {
        var spreadScale = 0.04 + spread * 1.18;
        spreadFill.style.transform = 'translate(-50%, -50%) scale(' + spreadScale.toFixed(4) + ')';
        spreadFill.style.opacity = (0.16 + Math.sin(Math.min(1, spread) * Math.PI * 0.5) * 0.84).toFixed(3);
      }
      if (expandRing) {
        var ringScale = 0.06 + spread * 1.25;
        expandRing.style.transform = 'translate(-50%, -50%) scale(' + ringScale.toFixed(4) + ')';
        expandRing.style.opacity = (hubIn * settleFade * 0.82).toFixed(3);
      }
      if (centerHub) {
        var hubScale = 0.4 + hubIn * 0.65;
        centerHub.style.transform = 'translate(-50%, -40%) scale(' + hubScale.toFixed(4) + ')';
        centerHub.style.opacity = (hubIn * (0.28 + settleFade * 0.72)).toFixed(3);
      }

      // Move rolling odometer digits and lock onto 14-03-2027 when scroll completes
      for (var i = 0; i < digitReels.length; i++) {
        var reel = digitReels[i];
        var posEm = countProg * reel.totalSteps * 1.15;
        reel.strip.style.transform = 'translate3d(0, -' + posEm.toFixed(4) + 'em, 0)';
      }

      // Sweep analog clock hands cleanly while scrolling
      if (minHand) {
        var minDeg = countProg * 360 * 3;
        minHand.setAttribute('transform', 'rotate(' + minDeg.toFixed(2) + ' 32 32)');
      }
      if (hourHand) {
        var hourDeg = countProg * 420;
        hourHand.setAttribute('transform', 'rotate(' + hourDeg.toFixed(2) + ' 32 32)');
      }

      // Update background watermark counter from 01-01-2025 -> 14-03-2027
      if (bgWatermark) {
        var day = Math.round(1 + countProg * 13);
        var month = Math.round(1 + countProg * 2);
        var year = Math.round(2025 + countProg * 2);
        var dd = day < 10 ? '0' + day : String(day);
        var mm = month < 10 ? '0' + month : String(month);
        bgWatermark.textContent = dd + '-' + mm + '-' + year;
      }
    }

    function tickRegCta(now) {
      if (signal.aborted) { regCtaAnimFrame = null; return; }
      if (reduceMotion) {
        regCurrent = regTarget;
        applyRegFrame();
        regCtaAnimFrame = null;
        return;
      }

      var dt = Math.min(0.05, Math.max(0.001, (now - regLastTs) * 0.001));
      regLastTs = now;
      var alpha = 1 - Math.exp(-dt * 15);
      regCurrent += (regTarget - regCurrent) * alpha;
      applyRegFrame();

      if (Math.abs(regTarget - regCurrent) > 0.001) {
        regCtaAnimFrame = requestAnimationFrame(tickRegCta);
      } else {
        regCurrent = regTarget;
        applyRegFrame();
        regCtaAnimFrame = null;
      }
    }

    function onRegScroll() {
      var active = computeRegTarget();
      if (!active && Math.abs(regTarget - regCurrent) <= 0.001) return;
      if (!regCtaAnimFrame) {
        regLastTs = performance.now();
        regCtaAnimFrame = requestAnimationFrame(tickRegCta);
      }
    }

    computeRegTarget();
    regCurrent = regTarget;
    applyRegFrame();

    window.addEventListener('scroll', onRegScroll, { passive: true, signal: signal });
    window.addEventListener('resize', onRegScroll, { passive: true, signal: signal });
  })();

  /* ====================================================
     FOOTER "INSPIRE X" PARTICLE WORDMARK (SCROLL-ASSEMBLED)
  ==================================================== */
  (function () {
    var wrap = document.getElementById('footerParticlesWrap');
    var fCanvas = document.getElementById('footerParticlesCanvas');
    if (!wrap || !fCanvas) return;
    var fCtx = fCanvas.getContext('2d');
    if (!fCtx) return;

    var FW = 0, FH = 0, dpr = 1;
    var dots = [];
    var targetP = 0, currentP = 0;
    var isVisible = false;
    var pointerX = -9999, pointerY = -9999;

    function clampF(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

    function sampleColor(normX) {
      // Multi-stop gradient across INSPIRE X: warm orange -> peach -> lavender -> sky cyan -> cobalt blue
      var stops = [
        [255, 118, 42],
        [255, 178, 92],
        [235, 168, 200],
        [142, 174, 255],
        [56, 189, 248],
        [45, 110, 255]
      ];
      var pos = clampF(normX) * (stops.length - 1);
      var idx = Math.min(stops.length - 2, Math.floor(pos));
      var frac = pos - idx;
      var c0 = stops[idx], c1 = stops[idx + 1];
      var r = Math.round(c0[0] + (c1[0] - c0[0]) * frac);
      var g = Math.round(c0[1] + (c1[1] - c0[1]) * frac);
      var b = Math.round(c0[2] + (c1[2] - c0[2]) * frac);
      return r + ',' + g + ',' + b;
    }

    function buildWordParticles() {
      FW = wrap.clientWidth || window.innerWidth;
      FH = wrap.clientHeight || 180;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      fCanvas.width = Math.floor(FW * dpr);
      fCanvas.height = Math.floor(FH * dpr);
      fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var off = document.createElement('canvas');
      off.width = FW;
      off.height = FH;
      var oCtx = off.getContext('2d');
      if (!oCtx) return;

      var footerWord = "INSPIREX '27";
      var fontSize = Math.floor(FH * 0.82);
      var fontFamily = '"Unbounded", "Syne", "Inter", sans-serif';
      oCtx.font = '900 ' + fontSize + 'px ' + fontFamily;
      var measured = oCtx.measureText(footerWord).width;
      if (measured > FW * 0.90) {
        fontSize = Math.floor(fontSize * ((FW * 0.90) / Math.max(1, measured)));
        oCtx.font = '900 ' + fontSize + 'px ' + fontFamily;
      }

      oCtx.fillStyle = '#ffffff';
      oCtx.textAlign = 'center';
      oCtx.textBaseline = 'middle';
      oCtx.fillText(footerWord, FW / 2, FH * 0.54);

      var imgData = oCtx.getImageData(0, 0, FW, FH).data;
      // Pick step size to keep ~4500-7500 stippled dots across desktop & mobile
      var step = FW < 520 ? 3 : FW < 1000 ? 4 : 5;
      if (FH < 150 && step > 3) step = 3;

      var nextDots = [];
      for (var y = 0; y < FH; y += step) {
        for (var x = 0; x < FW; x += step) {
          var alpha = imgData[(y * FW + x) * 4 + 3];
          if (alpha > 90) {
            var jx = (Math.random() - 0.5) * step * 0.85;
            var jy = (Math.random() - 0.5) * step * 0.85;
            var tx = x + jx;
            var ty = y + jy;
            var normX = tx / Math.max(1, FW);
            // Scattered across the full footer band horizontally & vertically
            var sx = Math.random() * FW;
            var sy = Math.random() * FH;
            nextDots.push({
              tx: tx,
              ty: ty,
              sx: sx,
              sy: sy,
              col: sampleColor(normX),
              sz: FW < 640 ? (1.1 + Math.random() * 0.85) : (1.35 + Math.random() * 1.15),
              delay: clampF(normX * 0.24 + Math.random() * 0.24),
              phase: Math.random() * Math.PI * 2,
              drift: 0.7 + Math.random() * 1.1
            });
          }
        }
      }
      dots = nextDots;
    }

    function startFooterParticles() {
      if (!footerParticlesAnimFrame && !signal.aborted && (isVisible || Math.abs(targetP - currentP) >= 0.002)) {
        footerParticlesAnimFrame = requestAnimationFrame(renderFooterParticles);
      }
    }

    function computeFooterTarget() {
      var rect = wrap.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;
      isVisible = rect.top < vh + 120 && rect.bottom > -120;
      if (!isVisible && Math.abs(targetP - currentP) < 0.002) return;

      var startY = vh * 1.04;
      var endY = vh - rect.height * 0.94;
      var p = clampF((startY - rect.top) / Math.max(80, startY - endY));
      if (rect.bottom <= vh + 12) {
        p = 1;
      }
      targetP = p;
      startFooterParticles();
    }

    var startT = performance.now();
    var footerLastTs = startT;
    function renderFooterParticles(now) {
      if (signal.aborted) {
        footerParticlesAnimFrame = null;
        return;
      }

      if (!isVisible && Math.abs(targetP - currentP) < 0.002) {
        footerParticlesAnimFrame = null;
        return;
      }

      var dt = Math.min(0.05, Math.max(0.001, (now - footerLastTs) * 0.001));
      footerLastTs = now;

      if (reduceMotion) {
        currentP = targetP;
      } else {
        var fAlpha = 1 - Math.exp(-dt * 14);
        currentP += (targetP - currentP) * fAlpha;
      }

      var t = (now - startT) * 0.001;
      fCtx.clearRect(0, 0, FW, FH);

      var hasPointer = pointerX > -500 && pointerY > -500 && !reduceMotion;

      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var lp = clampF((currentP - d.delay) / (1 - d.delay));
        var e = 1 - Math.pow(1 - lp, 3);

        var x = d.sx + (d.tx - d.sx) * e;
        var y = d.sy + (d.ty - d.sy) * e;

        if (!reduceMotion && e < 0.995) {
          var wander = (1 - e) * 6.5;
          x += Math.cos(t * d.drift + d.phase) * wander;
          y += Math.sin(t * d.drift * 1.15 + d.phase) * wander;
        }

        if (hasPointer) {
          var dx = x - pointerX;
          var dy = y - pointerY;
          var distSq = dx * dx + dy * dy;
          if (distSq < 4200 && distSq > 0.1) {
            var dist = Math.sqrt(distSq);
            var push = (1 - dist / 65) * 14;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
          }
        }

        var alpha = 0.62 + e * 0.38;
        fCtx.fillStyle = 'rgba(' + d.col + ',' + alpha.toFixed(2) + ')';
        fCtx.fillRect(x, y, d.sz, d.sz);
      }

      if (isVisible && (currentP < 0.995 || hasPointer || Math.abs(targetP - currentP) >= 0.002)) {
        footerParticlesAnimFrame = requestAnimationFrame(renderFooterParticles);
      } else {
        footerParticlesAnimFrame = null;
      }
    }

    buildWordParticles();
    computeFooterTarget();
    currentP = targetP;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (!signal.aborted) {
          buildWordParticles();
          startFooterParticles();
        }
      });
    }

    window.addEventListener('scroll', computeFooterTarget, { passive: true, signal: signal });
    window.addEventListener('resize', function () {
      buildWordParticles();
      computeFooterTarget();
    }, { passive: true, signal: signal });

    wrap.addEventListener('pointermove', function (e) {
      var r = wrap.getBoundingClientRect();
      pointerX = e.clientX - r.left;
      pointerY = e.clientY - r.top;
      startFooterParticles();
    }, { passive: true, signal: signal });
    wrap.addEventListener('pointerleave', function () {
      pointerX = -9999;
      pointerY = -9999;
      startFooterParticles();
    }, { passive: true, signal: signal });

    startFooterParticles();
  })();

  /* ====================================================
     SPEAKERS ("WHO'S TALKING") ORIGINAL GRID -> LEFT STACK -> 360° FLIP
  ==================================================== */
  (function () {
    var sec = document.getElementById('speakers');
    var stage = document.getElementById('speakersStage');
    var ghostGrid = document.getElementById('speakersGridGhost');
    var activeNumEl = document.getElementById('speakersActiveNum');
    var introSubEl = document.getElementById('speakersIntroSub');
    var progressPillEl = document.getElementById('speakersProgressPill');
    var dialBgEl = sec ? sec.querySelector('.speakers-dial-bg') : null;
    var speakersClubLogoEl = document.getElementById('speakersClubLogo');
    if (!sec || !stage || !ghostGrid) return;

    var slots = Array.from(ghostGrid.querySelectorAll('.speaker-slot'));
    var cards = Array.from(stage.querySelectorAll('.speaker-deck-card'));
    var details = Array.from(stage.querySelectorAll('.speaker-detail-pane'));
    var count = Math.min(cards.length, slots.length);
    if (!count) return;

    var gridLayout = [];
    var stageW = 1100;
    var cardW = 350;
    var cardH = 466;
    var spTarget = 0, spCurrent = 0;

    function clampS(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
    function easeOutS(t) { return 1 - Math.pow(1 - t, 3); }
    function easeInS(t) { return t * t * t; }
    function easeInOutS(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

    function measureSpeakerGrid() {
      stageW = stage.clientWidth || window.innerWidth;
      gridLayout = slots.map(function (slot) {
        return {
          x: slot.offsetLeft,
          y: slot.offsetTop,
          w: slot.offsetWidth,
          h: slot.offsetHeight
        };
      });
      if (gridLayout[0] && gridLayout[0].w > 0) {
        cardW = gridLayout[0].w;
        cardH = gridLayout[0].h;
        for (var i = 0; i < count; i++) {
          cards[i].style.width = cardW + 'px';
          cards[i].style.height = cardH + 'px';
        }
      }
    }

    function computeSpeakersDeckTarget() {
      var rect = sec.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;
      var maxTravel = Math.max(1, sec.offsetHeight - vh);
      spTarget = clampS(-rect.top / maxTravel);
    }

    function applySpeakersDeckFrame() {
      if (!gridLayout.length) measureSpeakerGrid();
      var p = spCurrent;
      var vw = window.innerWidth || 1200;
      var vh = window.innerHeight || 900;
      var isMobile = vw <= 768;

      var stageTopInSticky = stage.offsetTop || 175;
      var bottomReserve = isMobile ? 16 : 54;
      var availH = Math.max(240, vh - stageTopInSticky - bottomReserve);
      var showcaseScale = isMobile
        ? Math.min((availH * 0.44) / Math.max(1, cardH), (stageW * 0.62) / Math.max(1, cardW))
        : Math.min(1, (availH - 12) / Math.max(1, cardH));

      var scaledCardH = cardH * showcaseScale;
      var centerBias = isMobile ? 0.46 : 0.34;
      var showcaseY = isMobile
        ? (6 - (cardH - scaledCardH) * 0.5)
        : Math.max(-10, ((availH - scaledCardH) * centerBias) - ((cardH - scaledCardH) * 0.5));

      var leftX = isMobile ? (stageW - cardW) * 0.5 : Math.max(0, stageW * 0.24 - cardW * 0.5);
      var rightX = isMobile ? (stageW - cardW) * 0.5 : Math.min(stageW - cardW, stageW * 0.76 - cardW * 0.5);
      var centerX = (stageW - cardW) * 0.5;

      function slotXFor(idx) {
        if (isMobile) return centerX;
        return idx % 2 === 0 ? leftX : rightX;
      }

      // Crossfade intro subtitle -> progress pill & Connect Club emblem backdrop as cards gather
      var uiSwap = easeInOutS(clampS(p / 0.12));
      if (introSubEl) introSubEl.style.opacity = (1 - uiSwap).toFixed(3);
      if (progressPillEl) progressPillEl.style.opacity = uiSwap.toFixed(3);
      if (dialBgEl) dialBgEl.style.opacity = uiSwap.toFixed(3);
      if (speakersClubLogoEl) {
        speakersClubLogoEl.style.transform = 'rotate(' + (p * 420).toFixed(2) + 'deg)';
      }

      var travelDist = isMobile ? 72 : Math.min(320, Math.round(availH * 0.54));

      var cardStates = cards.map(function () {
        return { x: leftX, y: showcaseY, rotZ: 0, rotY: 0, scale: showcaseScale, opacity: 0, z: 1 };
      });
      var detailStates = details.map(function () {
        return { y: travelDist, opacity: 0, pe: 'none' };
      });

      var activeIdx = 0;

      if (p < 0.16) {
        // Phase 0: Original 3x2 grid positions & original card sizes -> gather smoothly to left stack
        var gather = easeInOutS(clampS(p / 0.16));
        for (var i = 0; i < count; i++) {
          var g = gridLayout[i] || { x: 0, y: 0 };
          var targetX = leftX - i * (isMobile ? 4 : 8);
          var targetY = showcaseY + i * 2;
          var targetRotZ = -i * 1.1;
          var targetScale = showcaseScale * (1 - i * 0.025);

          cardStates[i].x = g.x + (targetX - g.x) * gather;
          cardStates[i].y = g.y + (targetY - g.y) * gather;
          cardStates[i].rotZ = targetRotZ * gather;
          cardStates[i].rotY = 0;
          cardStates[i].scale = 1 + (targetScale - 1) * gather;
          cardStates[i].opacity = i === 0 ? 1 : (1 - gather * (i <= 2 ? 0.76 : 1));
          cardStates[i].z = 30 - i;
        }
        var d0In = easeOutS(clampS((p - 0.03) / 0.13));
        detailStates[0] = {
          y: (1 - d0In) * travelDist,
          opacity: easeOutS(clampS(d0In / 0.7)),
          pe: d0In > 0.35 ? 'auto' : 'none'
        };
        activeIdx = 0;
      } else {
        // Phase 1..N: One by one 360-degree spin between left & right at original card size
        var u = clampS((p - 0.16) / 0.75) * (count - 1);
        var k = Math.min(count - 2, Math.floor(u));
        var local = u - k;
        if (u >= count - 1) {
          k = count - 1;
          local = 0;
        }

        if (k === count - 1) {
          var endExit = clampS((p - 0.91) / 0.09);
          var endMove = easeInOutS(endExit);
          var endFade = 1 - easeInOutS(clampS((endExit - 0.28) / 0.72));
          cardStates[k] = {
            x: slotXFor(k), y: showcaseY, rotZ: 0, rotY: 0, scale: showcaseScale, opacity: 1, z: 30
          };
          detailStates[k] = {
            y: -endMove * travelDist,
            opacity: endFade,
            pe: endExit < 0.45 ? 'auto' : 'none'
          };
          activeIdx = k;
        } else if (local < 0.35) {
          var drift = (local / 0.35) * 24;
          cardStates[k] = {
            x: slotXFor(k), y: showcaseY, rotZ: 0, rotY: 0, scale: showcaseScale, opacity: 1, z: 30
          };
          detailStates[k] = { y: -drift, opacity: 1, pe: 'auto' };
          activeIdx = k;

          for (var r = k + 1; r < count; r++) {
            var depth = r - k;
            cardStates[r] = {
              x: leftX - depth * (isMobile ? 4 : 8),
              y: showcaseY + depth * 2,
              rotZ: -depth * 1.1,
              rotY: 0,
              scale: showcaseScale * Math.max(0.84, 0.94 - depth * 0.025),
              opacity: depth <= 2 ? Math.max(0, 0.24 - depth * 0.07) : 0,
              z: 10 - depth
            };
          }
        } else if (local < 0.85) {
          var trans = easeInOutS(clampS((local - 0.35) / 0.50));
          var fromX = slotXFor(k);
          var toX = slotXFor(k + 1);

          var outFade = 1 - clampS((trans - 0.38) / 0.14);
          var outMove = clampS(trans * 2);
          cardStates[k] = {
            x: fromX + (centerX - fromX) * outMove,
            y: showcaseY,
            rotZ: 0,
            rotY: trans * 360,
            scale: showcaseScale * (1 - Math.sin(trans * Math.PI) * 0.08),
            opacity: trans < 0.52 ? outFade : 0,
            z: trans < 0.5 ? 32 : 12
          };

          var inFade = clampS((trans - 0.44) / 0.14);
          var inMove = easeOutS(clampS((trans - 0.45) / 0.55));
          cardStates[k + 1] = {
            x: centerX + (toX - centerX) * inMove,
            y: showcaseY,
            rotZ: 0,
            rotY: trans * 360,
            scale: showcaseScale * (1 - Math.sin(trans * Math.PI) * 0.08),
            opacity: trans >= 0.44 ? inFade : 0,
            z: trans >= 0.5 ? 32 : 14
          };

          // Keep text visible as it moves far upward, fading only in the upper half of exit
          var outTextMove = easeOutS(clampS(trans / 0.72));
          var outTextFade = 1 - easeInOutS(clampS((trans - 0.22) / 0.52));
          detailStates[k] = {
            y: -24 - outTextMove * (travelDist - 24),
            opacity: outTextFade,
            pe: 'none'
          };

          // Rise smoothly all the way up from bottom while fading in
          var inTextP = clampS((trans - 0.18) / 0.82);
          var inTextMove = easeOutS(inTextP);
          var inTextAlpha = easeOutS(clampS(inTextP / 0.65));
          detailStates[k + 1] = {
            y: 24 + (1 - inTextMove) * (travelDist - 24),
            opacity: inTextAlpha,
            pe: inTextAlpha > 0.4 ? 'auto' : 'none'
          };

          activeIdx = trans < 0.5 ? k : k + 1;
        } else {
          var settleP = (local - 0.85) / 0.15;
          cardStates[k + 1] = {
            x: slotXFor(k + 1), y: showcaseY, rotZ: 0, rotY: 0, scale: showcaseScale, opacity: 1, z: 30
          };
          detailStates[k + 1] = { y: 24 * (1 - settleP), opacity: 1, pe: 'auto' };
          activeIdx = k + 1;

          for (var r2 = k + 2; r2 < count; r2++) {
            var d2 = r2 - (k + 1);
            cardStates[r2] = {
              x: leftX - d2 * (isMobile ? 4 : 8),
              y: showcaseY + d2 * 2,
              rotZ: -d2 * 1.1,
              rotY: 0,
              scale: showcaseScale * Math.max(0.84, 0.94 - d2 * 0.025),
              opacity: d2 <= 2 ? Math.max(0, 0.24 - d2 * 0.07) : 0,
              z: 10 - d2
            };
          }
        }
      }

      for (var c = 0; c < count; c++) {
        var st = cardStates[c];
        cards[c].style.transform =
          'translate3d(' + st.x.toFixed(2) + 'px, ' + st.y.toFixed(2) + 'px, 0) ' +
          'rotateZ(' + st.rotZ.toFixed(2) + 'deg) ' +
          'rotateY(' + st.rotY.toFixed(2) + 'deg) ' +
          'scale(' + st.scale.toFixed(4) + ')';
        cards[c].style.opacity = st.opacity.toFixed(3);
        cards[c].style.zIndex = String(st.z);
        cards[c].style.pointerEvents = st.opacity > 0.4 ? 'auto' : 'none';
      }

      for (var d = 0; d < details.length; d++) {
        var ds = detailStates[d];
        details[d].style.transform = 'translate3d(0, calc(-50% + ' + ds.y.toFixed(2) + 'px), 0)';
        details[d].style.opacity = ds.opacity.toFixed(3);
        details[d].style.pointerEvents = ds.pe;
      }

      if (activeNumEl) {
        activeNumEl.textContent = '0' + (activeIdx + 1);
      }
    }

    var spLastTs = 0;
    function tickSpeakersDeck(now) {
      if (signal.aborted) { speakersDeckAnimFrame = null; return; }
      if (reduceMotion) {
        spCurrent = spTarget;
        applySpeakersDeckFrame();
        speakersDeckAnimFrame = null;
        return;
      }

      var dt = Math.min(0.05, Math.max(0.001, (now - spLastTs) * 0.001));
      spLastTs = now;
      var alpha = 1 - Math.exp(-dt * 16);
      spCurrent += (spTarget - spCurrent) * alpha;
      applySpeakersDeckFrame();

      if (Math.abs(spTarget - spCurrent) > 0.0008) {
        speakersDeckAnimFrame = requestAnimationFrame(tickSpeakersDeck);
      } else {
        spCurrent = spTarget;
        applySpeakersDeckFrame();
        speakersDeckAnimFrame = null;
      }
    }

    function onSpeakersDeckScroll() {
      var rect = sec.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;
      if (rect.top > vh + 250 && spCurrent <= 0.0005) return;
      if (rect.bottom < -250 && spCurrent >= 0.9995) return;
      computeSpeakersDeckTarget();
      if (Math.abs(spTarget - spCurrent) <= 0.0008) return;
      if (!speakersDeckAnimFrame) {
        spLastTs = performance.now();
        speakersDeckAnimFrame = requestAnimationFrame(tickSpeakersDeck);
      }
    }

    function onSpeakersResize() {
      measureSpeakerGrid();
      onSpeakersDeckScroll();
    }

    measureSpeakerGrid();
    computeSpeakersDeckTarget();
    spCurrent = spTarget;
    applySpeakersDeckFrame();

    window.addEventListener('scroll', onSpeakersDeckScroll, { passive: true, signal: signal });
    window.addEventListener('resize', onSpeakersResize, { passive: true, signal: signal });
  })();

  /* ====================================================
     ABOUT ("THE IDEA") HALF CONNECT CLUB LOGO CLOCKWISE SCROLL
  ==================================================== */
  (function () {
    var aboutSec = document.getElementById('about');
    var clubLogo = document.getElementById('aboutClubLogo');
    if (!aboutSec || !clubLogo) return;

    var targetDeg = 0;
    var currentDeg = 0;

    function clampA(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

    function computeAboutLogoTarget() {
      var rect = aboutSec.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;
      var prog = clampA((vh - rect.top) / Math.max(1, rect.height + vh));
      // Positive angle rotates clockwise as the user scrolls down
      targetDeg = prog * 300;
    }

    var aboutLastTs = 0;
    function tickAboutLogo(now) {
      if (signal.aborted) { aboutLogoAnimFrame = null; return; }
      if (reduceMotion) {
        currentDeg = targetDeg;
        clubLogo.style.transform = 'rotate(' + currentDeg.toFixed(2) + 'deg)';
        aboutLogoAnimFrame = null;
        return;
      }

      var dt = Math.min(0.05, Math.max(0.001, (now - aboutLastTs) * 0.001));
      aboutLastTs = now;
      var alpha = 1 - Math.exp(-dt * 14);
      currentDeg += (targetDeg - currentDeg) * alpha;
      clubLogo.style.transform = 'rotate(' + currentDeg.toFixed(2) + 'deg)';

      if (Math.abs(targetDeg - currentDeg) > 0.08) {
        aboutLogoAnimFrame = requestAnimationFrame(tickAboutLogo);
      } else {
        currentDeg = targetDeg;
        clubLogo.style.transform = 'rotate(' + currentDeg.toFixed(2) + 'deg)';
        aboutLogoAnimFrame = null;
      }
    }

    function onAboutScroll() {
      var rect = aboutSec.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;
      if (rect.top > vh + 250 && currentDeg <= 0.1) return;
      if (rect.bottom < -250 && currentDeg >= 299.9) return;
      computeAboutLogoTarget();
      if (Math.abs(targetDeg - currentDeg) <= 0.08) return;
      if (!aboutLogoAnimFrame) {
        aboutLastTs = performance.now();
        aboutLogoAnimFrame = requestAnimationFrame(tickAboutLogo);
      }
    }

    computeAboutLogoTarget();
    currentDeg = targetDeg;
    clubLogo.style.transform = 'rotate(' + currentDeg.toFixed(2) + 'deg)';

    window.addEventListener('scroll', onAboutScroll, { passive: true, signal: signal });
    window.addEventListener('resize', onAboutScroll, { passive: true, signal: signal });
  })();

  /* ====================================================
     STICKY STACKING & CURTAIN REVEAL ACROSS ALL SECTIONS
  ==================================================== */
  (function () {
    var stackSecs = Array.from(document.querySelectorAll('.ix-stack-sec'));
    var stickyCards = Array.from(document.querySelectorAll('.ix-sticky-card, .reg-cta.ix-stack-sec'));
    var footerCurtain = document.querySelector('.ix-train-curtain');
    if (stackSecs.length === 0) return;

    var stackRaf = null;

    function computeStickyOffsets() {
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;
      stickyCards.forEach(function (sec) {
        var h = sec.offsetHeight || vh;
        var topOffset = Math.min(0, vh - h);
        sec.style.setProperty('--stack-top', topOffset.toFixed(1) + 'px');
      });
    }

    function applyStackingFrame() {
      stackRaf = null;
      if (signal.aborted) return;
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;

      for (var i = 0; i < stackSecs.length; i++) {
        var sec = stackSecs[i];
        var nextEl = i < stackSecs.length - 1 ? stackSecs[i + 1] : footerCurtain;

        var coveredP = 0;
        if (nextEl) {
          var nextRect = nextEl.getBoundingClientRect();
          coveredP = (vh - nextRect.top) / Math.max(1, vh);
          if (coveredP < 0) coveredP = 0;
          if (coveredP > 1) coveredP = 1;
        }
        var coveredStr = coveredP.toFixed(3);
        if (sec._lastCovered !== coveredStr) {
          sec._lastCovered = coveredStr;
          sec.style.setProperty('--covered-p', coveredStr);
        }
      }
    }

    function onStackScroll() {
      if (!stackRaf) stackRaf = requestAnimationFrame(applyStackingFrame);
    }

    function onStackResize() {
      computeStickyOffsets();
      onStackScroll();
    }

    computeStickyOffsets();
    applyStackingFrame();
    window.addEventListener('scroll', onStackScroll, { passive: true, signal: signal });
    window.addEventListener('resize', onStackResize, { passive: true, signal: signal });
    setTimeout(computeStickyOffsets, 450);

    if (typeof ResizeObserver !== 'undefined') {
      var stackRO = new ResizeObserver(function () {
        if (!signal.aborted) {
          computeStickyOffsets();
          onStackScroll();
        }
      });
      stickyCards.forEach(function (sec) { stackRO.observe(sec); });
      signal.addEventListener('abort', function () { stackRO.disconnect(); });
    }
  })();

})();

}
