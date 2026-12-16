/* =====================================================================
   A Sacred Calling – Priestly Ordination & First Holy Qurbana invitation
   Dn. Kochilathu Francis · 30 December 2026

   Plain vanilla JavaScript, no libraries.

   Sections
     0. CONFIG            – the only place you normally need to edit
     1. Language system   – English | മലയാളം (one language on screen at a time)
     2. Welcome / opening
     3. Background music  – one <audio>, play/pause, ON/OFF, volume, fades
     4. Eucharistic scene
     5. Photograph slideshow
     6. Countdown
   ===================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     0. CONFIG
     ------------------------------------------------------------------ */
  var CONFIG = {
    // MUSIC FILE – change this ONE line to point at your track.
    //   • File inside this GitHub repository:  'assets/audio/sacred-background.mp3'
    //   • Cloud-hosted direct MP3 link:        'https://your-host.example/path/track.mp3'
    //     (must be a direct link to the .mp3 file itself, not a web page)
    musicUrl: 'assets/audio/sacred-background.mp3',

    musicVolume: 0.45,        // starting volume, 0 – 1
    fadeInMs: 3000,           // soft fade-in when music starts
    fadeOutMs: 1200,          // soft fade-out when music is paused or switched off

    // 30 December 2026, 09:15 AM India Standard Time (Asia/Kolkata = UTC+05:30, no daylight saving).
    // Written with its offset so every visitor, in any country, counts down to the same moment.
    eventTime: '2026-12-30T09:15:00+05:30',

    slideIntervalMs: 6000,    // time each Deacon photograph stays on screen
    defaultLang: 'en',
    storageKey: 'ordination-invite-lang'
  };

  /* ------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------ */
  var root = document.documentElement;
  function $(sel, scope) { return (scope || document).querySelector(sel); }
  function $$(sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function safe(name, fn) {
    // A problem in one feature must never stop the invitation from working.
    try { fn(); } catch (err) { if (window.console) console.warn('[invitation] ' + name + ' failed:', err); }
  }

  /* ------------------------------------------------------------------
     1. LANGUAGE SYSTEM
     Every translatable element carries data-en="…" and data-ml="…".
     Switching replaces that element's text with ONE of them, so the other
     language is not in the page at all.  Attributes (alt, aria-label, content)
     are listed in data-i18n-attrs and use data-en-<attr> / data-ml-<attr>.
     ------------------------------------------------------------------ */
  var Lang = (function () {
    var SUPPORTED = ['en', 'ml'];
    var current = CONFIG.defaultLang;

    function initial() {
      try {
        var q = new URLSearchParams(window.location.search).get('lang');
        if (SUPPORTED.indexOf(q) > -1) return q;
      } catch (e) { /* ignore */ }
      try {
        var saved = window.localStorage.getItem(CONFIG.storageKey);
        if (SUPPORTED.indexOf(saved) > -1) return saved;
      } catch (e) { /* storage can be blocked – that is fine */ }
      return CONFIG.defaultLang;
    }

    function apply(lang) {
      current = lang;
      root.lang = lang;
      root.setAttribute('data-lang', lang);

      $$('[data-en]').forEach(function (el) {
        var text = el.getAttribute('data-' + lang);
        if (text !== null && el.textContent !== text) el.textContent = text;
      });

      $$('[data-i18n-attrs]').forEach(function (el) {
        el.getAttribute('data-i18n-attrs').split(',').forEach(function (attr) {
          attr = attr.trim();
          var value = el.getAttribute('data-' + lang + '-' + attr);
          if (value !== null) el.setAttribute(attr, value);
        });
      });

      $$('[data-set-lang]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === lang ? 'true' : 'false');
      });

      document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
    }

    function set(lang) {
      if (SUPPORTED.indexOf(lang) === -1) return;
      apply(lang);
      try { window.localStorage.setItem(CONFIG.storageKey, lang); } catch (e) { /* ignore */ }
      try {
        var url = new URL(window.location.href);
        if (lang === CONFIG.defaultLang) url.searchParams.delete('lang');
        else url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      } catch (e) { /* ignore */ }
    }

    function init() {
      $$('[data-set-lang]').forEach(function (btn) {
        btn.addEventListener('click', function () { set(btn.getAttribute('data-set-lang')); });
      });
      apply(initial());
    }

    return { init: init, current: function () { return current; } };
  })();

  /* ------------------------------------------------------------------
     3. BACKGROUND MUSIC
     (defined before the welcome screen because the Open button starts it)
     ------------------------------------------------------------------ */
  var Music = (function () {
    var audio, player, btnPlay, statusEl, volEl, switchEl;
    var state = 'idle';        // idle | loading | playing | paused | off | unavailable
    var userOn = false;        // the visitor's decision: is music switched on?
    var volume = CONFIG.musicVolume;
    var fadeTimer = 0;
    var fadeToken = 0;         // every new start/pause gets a new token, so old fades can never fight a new one
    var resumeAfterHidden = false;

    // iPhones/iPads do not let web pages change audio volume (it is always the device volume).
    var canSetVolume = (function () {
      try { var a = new Audio(); a.volume = 0.5; return a.volume === 0.5; } catch (e) { return false; }
    })();

    function label(key) {
      return player.getAttribute('data-' + Lang.current() + '-' + key) || '';
    }

    function render() {
      player.setAttribute('data-state', state);
      statusEl.textContent = label(state);
      var running = state === 'playing' || state === 'loading';
      btnPlay.setAttribute('aria-label', label(running ? 'pause' : 'play'));
      switchEl.setAttribute('aria-label', label('switch'));
      switchEl.setAttribute('aria-checked', userOn ? 'true' : 'false');
      volEl.setAttribute('aria-label', label('volume'));
      player.setAttribute('aria-label', label('group'));
      volEl.disabled = state === 'unavailable';
    }

    function setState(next) { state = next; render(); }

    function fadeTo(target, ms, token) {
      clearInterval(fadeTimer);
      return new Promise(function (resolve) {
        if (!canSetVolume || ms <= 0) { resolve(); return; }
        var from = audio.volume;
        var t0 = performance.now();
        fadeTimer = setInterval(function () {
          if (token !== fadeToken) { clearInterval(fadeTimer); resolve(); return; }
          var k = Math.min(1, (performance.now() - t0) / ms);
          var eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;   // smooth in-out
          audio.volume = clamp(from + (target - from) * eased, 0, 1);
          if (k >= 1) { clearInterval(fadeTimer); resolve(); }
        }, 40);
      });
    }

    function onPlayError(err, token) {
      if (token !== fadeToken) return;                       // superseded by a newer action
      if (err && err.name === 'AbortError') return;          // we paused it ourselves
      if (err && err.name === 'NotAllowedError') { setState('paused'); return; }   // browser wants another tap
      setState('unavailable');                               // missing file, broken link, offline…
    }

    function start() {
      userOn = true;
      var token = ++fadeToken;
      clearInterval(fadeTimer);

      // The file is requested only now (after a tap), never while the page loads – kinder to slow mobile data.
      if (!audio.getAttribute('src')) audio.src = CONFIG.musicUrl;

      var wasPaused = audio.paused;
      if (canSetVolume && wasPaused) audio.volume = 0;
      setState(wasPaused ? 'loading' : 'playing');

      var p;
      try { p = audio.play(); } catch (e) { onPlayError(e, token); return; }
      if (p && typeof p.then === 'function') {
        p.then(function () {
          if (token !== fadeToken) return;
          setState('playing');
          fadeTo(volume, CONFIG.fadeInMs, token);
        }).catch(function (err) { onPlayError(err, token); });
      }
    }

    function stopWithFade(nextState) {
      var token = ++fadeToken;
      setState(nextState);
      fadeTo(0, CONFIG.fadeOutMs, token).then(function () {
        if (token === fadeToken) audio.pause();
      });
    }

    function pause() { stopWithFade('paused'); }
    function turnOff() { userOn = false; stopWithFade('off'); }

    function retry() {
      audio.removeAttribute('src');
      audio.load();
      start();
    }

    function onPlayButton() {
      if (state === 'playing' || state === 'loading') pause();
      else if (state === 'unavailable') retry();
      else start();
    }

    function onSwitch() {
      if (userOn && state !== 'unavailable') turnOff();
      else if (state === 'unavailable') retry();
      else start();
    }

    function onVolume() {
      volume = clamp(parseInt(volEl.value, 10) / 100, 0, 1);
      if (canSetVolume && (state === 'playing' || state === 'loading')) {
        clearInterval(fadeTimer);               // the visitor's slider wins over a running fade
        audio.volume = volume;
      }
    }

    function init() {
      audio = $('#bgm');
      player = $('#player');
      btnPlay = $('#player-play');
      statusEl = $('#player-status');
      volEl = $('#player-volume');
      switchEl = $('#player-switch');
      if (!audio || !player) return;

      volEl.value = String(Math.round(volume * 100));
      if (!canSetVolume) player.classList.add('player--fixed-volume');   // volume slider is hidden on iOS

      btnPlay.addEventListener('click', onPlayButton);
      switchEl.addEventListener('click', onSwitch);
      volEl.addEventListener('input', onVolume);

      audio.addEventListener('error', function () {
        if (audio.getAttribute('src')) {
          fadeToken++; clearInterval(fadeTimer);
          setState('unavailable');
          if (window.console) console.warn('[invitation] Music file could not be loaded: ' + CONFIG.musicUrl);
        }
      });

      // If something outside the page pauses the audio (a phone call, headphones unplugged, a media key)
      audio.addEventListener('pause', function () { if (state === 'playing') setState('paused'); });
      audio.addEventListener('playing', function () { if (state === 'paused' && userOn && !audio.paused) setState('playing'); });

      // Courtesy: pause when the visitor leaves the tab (e.g. to open the map) and resume when they return.
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          if (state === 'playing' || state === 'loading') {
            resumeAfterHidden = true;
            fadeToken++; clearInterval(fadeTimer);
            audio.pause();
            setState('paused');
          }
        } else if (resumeAfterHidden) {
          resumeAfterHidden = false;
          if (userOn) start();
        }
      });

      document.addEventListener('langchange', render);
      render();
    }

    // Called from the welcome screen. `withMusic` is true only when the visitor tapped "Open invitation".
    function reveal(withMusic) {
      if (!player) return;
      player.hidden = false;
      if (withMusic) start(); else { userOn = false; setState('off'); }
    }

    return { init: init, reveal: reveal };
  })();

  /* ------------------------------------------------------------------
     2. WELCOME SCREEN AND OPENING
     ------------------------------------------------------------------ */
  var Welcome = (function () {
    var el, opening = false;
    var inertTargets = [];

    function setInert(on) {
      inertTargets.forEach(function (n) { if (n) n.inert = on; });
    }

    function open(withMusic) {
      if (opening) return;
      opening = true;

      // Starting audio has to happen inside the tap itself, otherwise iPhones refuse to play it.
      Music.reveal(withMusic);

      el.classList.add('is-opening');
      setInert(false);

      window.setTimeout(function () {
        el.hidden = true;
        root.classList.remove('welcome-active');
        var title = $('#intro-title');
        if (title) { title.setAttribute('tabindex', '-1'); title.focus({ preventScroll: true }); }
      }, prefersReducedMotion() ? 250 : 1750);
    }

    function init() {
      el = $('#welcome');
      if (!el || !root.classList.contains('js')) return;

      inertTargets = [$('#topbar'), $('#main'), $('.footer'), $('#player'), $('.skip-link')];
      root.classList.add('welcome-active');
      setInert(true);

      $('#open-invitation').addEventListener('click', function () { open(true); });
      $('#open-silent').addEventListener('click', function () { open(false); });
    }

    return { init: init };
  })();

  /* ------------------------------------------------------------------
     4. EUCHARISTIC SCENE
     The Host rises out of the chalice; the visitor is then taken on to the invitation.
     ------------------------------------------------------------------ */
  var Eucharist = (function () {
    var section, btn, figure;

    function goNext() {
      var next = $('#photos');
      if (next) next.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }

    function raise() { section.setAttribute('data-revealed', 'true'); }

    function onButton() {
      if (section.getAttribute('data-revealed') === 'true') { goNext(); return; }
      raise();
      window.setTimeout(goNext, prefersReducedMotion() ? 150 : 2000);
    }

    function init() {
      section = $('#eucharist'); btn = $('#euc-reveal'); figure = $('#euc-figure');
      if (!section || !btn) return;
      btn.addEventListener('click', onButton);
      if (figure) figure.addEventListener('click', raise);      // tapping the Host itself also raises it
    }

    return { init: init };
  })();

  /* ------------------------------------------------------------------
     5. PHOTOGRAPH SLIDESHOW (smooth crossfade between the two Deacon photographs)
     ------------------------------------------------------------------ */
  var Slideshow = (function () {
    var box, slides, dots;
    var index = 0, timer = 0, visible = true, hovering = false;

    function show(n) {
      index = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === index); });
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === index);
        if (i === index) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }

    function stop() { if (timer) { clearInterval(timer); timer = 0; } }

    function start() {
      stop();
      if (prefersReducedMotion() || !visible || hovering || document.hidden) return;
      timer = setInterval(function () { show(index + 1); }, CONFIG.slideIntervalMs);
    }

    function init() {
      box = $('#slideshow');
      if (!box) return;
      slides = $$('[data-slide]', box);
      dots = $$('[data-dot]', box);
      if (slides.length < 2) return;

      dots.forEach(function (d) {
        d.addEventListener('click', function () { show(parseInt(d.getAttribute('data-dot'), 10)); start(); });
      });

      box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hovering = true; stop(); } });
      box.addEventListener('pointerleave', function () { hovering = false; start(); });
      box.addEventListener('focusin', function () { hovering = true; stop(); });
      box.addEventListener('focusout', function () { hovering = false; start(); });
      document.addEventListener('visibilitychange', start);

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          start();
        }, { threshold: 0.25 }).observe(box);
      }
      start();
    }

    return { init: init };
  })();

  /* ------------------------------------------------------------------
     6. LIVE COUNTDOWN  (to CONFIG.eventTime = 30 Dec 2026, 09:15 AM IST)
     The remaining time is always computed from the real clock – nothing is hard-coded.
     ------------------------------------------------------------------ */
  var Countdown = (function () {
    var target = Date.parse(CONFIG.eventTime);
    var nums = {}, timerEl, doneEl, timeout = 0;

    function tick() {
      var diff = target - Date.now();

      if (diff <= 0) {
        timerEl.hidden = true;
        doneEl.hidden = false;
        return;                                      // event has begun – stop ticking
      }

      var total = Math.floor(diff / 1000);
      var days = Math.floor(total / 86400);
      var hours = Math.floor((total % 86400) / 3600);
      var minutes = Math.floor((total % 3600) / 60);
      var seconds = total % 60;

      nums.days.textContent = pad2(days);
      nums.hours.textContent = pad2(hours);
      nums.minutes.textContent = pad2(minutes);
      nums.seconds.textContent = pad2(seconds);

      // Wake up just after the next whole second so the display never drifts.
      timeout = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 10);
    }

    function init() {
      timerEl = $('#timer'); doneEl = $('#timer-done');
      if (!timerEl || !doneEl || isNaN(target)) return;
      ['days', 'hours', 'minutes', 'seconds'].forEach(function (u) { nums[u] = $('[data-unit="' + u + '"]', timerEl); });
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) { clearTimeout(timeout); tick(); }     // refresh instantly when the tab returns
      });
      tick();
    }

    return { init: init };
  })();

  /* ------------------------------------------------------------------
     Start everything
     ------------------------------------------------------------------ */
  safe('language', Lang.init);
  safe('music', Music.init);
  safe('welcome', Welcome.init);
  safe('eucharist', Eucharist.init);
  safe('slideshow', Slideshow.init);
  safe('countdown', Countdown.init);
})();
