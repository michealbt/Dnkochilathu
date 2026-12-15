/* =========================================================
   Priestly Ordination & First Holy Qurbana — Dn. Kochilathu Francis
   Vanilla JavaScript: language, welcome/opening, music,
   Eucharistic reveal, slideshow, countdown, photo fallbacks.
   ========================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     CONFIG — the only place you need to edit
     --------------------------------------------------------- */
  var CONFIG = {
    // Music: a direct link to an .mp3 file (not a web page).
    // Default = the file you upload to assets/audio/ in this repository.
    // To use cloud hosting instead, paste the direct https://....mp3 address here.
    musicUrl: 'assets/audio/sacred-background.mp3',
    musicVolume: 0.5,          // starting volume, 0 to 1
    fadeMs: 1800,              // fade-in / fade-out length
    // 30\u00a0December\u00a02026, 09:15\u00a0AM India Standard Time (Asia/Kolkata, UTC+05:30)
    eventTime: Date.parse('2026-12-30T09:15:00+05:30'),
    slideMs: 6000,
    defaultLang: 'en'
  };

  /* ---------------------------------------------------------
     TEXT — English and Malayalam. Every visible string lives here.
     --------------------------------------------------------- */
  var TEXT = {
    en: {
      pageTitle: 'Priestly Ordination & First Holy Qurbana · Dn. Kochilathu Francis',
      langGroup: 'Language',
      praise: 'PRAISE BE TO JESUS CHRIST!',
      sacredCalling: 'A SACRED CALLING',
      occasionUpper: 'PRIESTLY ORDINATION & FIRST HOLY QURBANA',
      occasion: 'Priestly Ordination & First Holy Qurbana',
      name: 'Dn. Kochilathu Francis',
      dateUpper: '30 DECEMBER 2026',
      open: 'OPEN INVITATION',
      theme: 'A Sacred Calling – A Life of Service',
      verse: '“And I will raise up for myself a faithful priest, who shall do according to what is in my heart and in my mind. And I will build him a sure house, and he shall go in and out before my anointed forever.”',
      verseRef: '— 1 Samuel 2:35',
      dateTimeLine: 'Wednesday, 30\u00a0December\u00a02026 · 09:15\u00a0AM',

      eucharistTitle: 'The Mystery of the Holy Qurbana',
      eucharistTap: 'Tap to continue',
      eucharistCaption: 'Called to stand at the altar and offer the Holy Qurbana for God’s people.',

      deaconEyebrow: 'Soon to be ordained',
      deaconAlt: 'Dn. Kochilathu Francis',
      photos: 'Photographs',
      photo1: 'Show photograph 1',
      photo2: 'Show photograph 2',

      venueEyebrow: 'The Venue',
      venue: 'Marth Mariyam Church, Cholathadam',
      churchAlt: 'Marth Mariyam Church, Cholathadam — opens Google Maps',
      navigate: 'NAVIGATE TO CHURCH',
      mapsHint: 'Opens in Google Maps',

      letterP1: 'With immense joy and gratitude to Almighty God, we cordially request your esteemed presence and prayers on the sacred occasion of the <strong>Priestly Ordination &amp; First Holy Qurbana</strong> of <strong>Dn. Kochilathu Francis</strong>.',
      letterP2: 'The ordination will be conferred through the laying on of hands by <strong>His Excellency Mar Joseph Kallarangatt</strong>, Bishop of the Eparchy of Palai.',
      dateTimeLabel: 'Date & Time',
      dateTimeFull: 'Wednesday, 30\u00a0December\u00a02026, at 09:15\u00a0AM',
      venueLabel: 'Venue',
      letterClose: 'We humbly solicit your gracious presence and continued prayers as he steps into the Lord’s vineyard.',

      detailsTitle: 'Ordination Details',
      bishopLabel: 'Ordaining Bishop',
      bishopName: 'His Excellency Mar Joseph Kallarangatt',
      bishopTitle: 'Bishop of the Eparchy of Palai',
      dateLabel: 'Date',
      dateFull: 'Wednesday, 30\u00a0December\u00a02026',
      timeLabel: 'Time',
      time: '09:15\u00a0AM',

      countdownTitle: 'Counting Down to the Sacred Day',
      days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds',
      countdownDone: 'By the grace of God, the ordination has been celebrated. Please continue to pray for our newly ordained priest.',
      countdownTz: '30\u00a0December\u00a02026 · 09:15\u00a0AM (India Standard Time)',

      closingTitle: 'A Prayer for Our Deacon',
      closingPrayer: 'Lord Jesus, Eternal High Priest, keep Your servant Francis close to Your Sacred Heart. Form him into a faithful shepherd after Your own heart, and bless all who pray for him.',
      amen: 'Amen.',
      footer: 'Marth Mariyam Church, Cholathadam · 30\u00a0December\u00a02026',

      musicOn: 'Music: On',
      musicOff: 'Music: Off',
      musicLoading: 'Loading…',
      musicError: 'Music unavailable',
      musicTurnOn: 'Turn music on',
      musicTurnOff: 'Turn music off',
      volume: 'Volume',
      volumeIos: 'Use your phone’s volume buttons to adjust the volume.',
      photoMissing: 'Photograph to be added'
    },

    ml: {
      pageTitle: 'പൗരോഹിത്യ സ്വീകരണവും പ്രഥമ ദിവ്യബലിയും · ഡീക്കൻ കൊച്ചിലാത്ത് ഫ്രാൻസിസ്',
      langGroup: 'ഭാഷ',
      praise: 'ഈശോമിശിഹായ്ക്ക് സ്തുതിയായിരിക്കട്ടെ!',
      sacredCalling: 'ദൈവിക വിളി',
      occasionUpper: 'പൗരോഹിത്യ സ്വീകരണവും പ്രഥമ ദിവ്യബലിയും',
      occasion: 'പൗരോഹിത്യ സ്വീകരണവും പ്രഥമ ദിവ്യബലിയും',
      name: 'ഡീക്കൻ കൊച്ചിലാത്ത് ഫ്രാൻസിസ്',
      dateUpper: '2026 ഡിസംബർ 30',
      open: 'ക്ഷണക്കത്ത് തുറക്കുക',
      theme: 'ദൈവിക വിളി – ശുശ്രൂഷയുടെ ജീവിതം',
      verse: '“ഇതു നിനക്ക് അടയാളമായിരിക്കും. എനിക്കുവേണ്ടി വിശ്വസ്തനായ ഒരു പുരോഹിതനെ ഞാൻ തിരഞ്ഞെടുക്കും. എന്റെ ഹൃദയാഭിലാഷമനുസരിച്ച് അവൻ പ്രവർത്തിക്കും. അവന്റെ കുടുംബം ഞാൻ നിലനിർത്തും. എന്റെ അഭിഷിക്തന്റെ സന്നിധിയിൽ അവൻ നിത്യവും ശുശ്രൂഷ ചെയ്യും.”',
      verseRef: '— 1 സാമുവൽ 2:35',
      dateTimeLine: '2026 ഡിസംബർ 30, ബുധനാഴ്ച · രാവിലെ\u00a09:15',

      eucharistTitle: 'വിശുദ്ധ കുർബാനയുടെ ദിവ്യരഹസ്യം',
      eucharistTap: 'തുടരാൻ സ്പർശിക്കുക',
      eucharistCaption: 'ദൈവജനത്തിനുവേണ്ടി ബലിപീഠത്തിൽ വിശുദ്ധ കുർബാന അർപ്പിക്കുവാൻ വിളിക്കപ്പെട്ടവൻ.',

      deaconEyebrow: 'പൗരോഹിത്യത്തിലേക്ക്',
      deaconAlt: 'ഡീക്കൻ കൊച്ചിലാത്ത് ഫ്രാൻസിസ്',
      photos: 'ചിത്രങ്ങൾ',
      photo1: 'ഒന്നാമത്തെ ചിത്രം കാണിക്കുക',
      photo2: 'രണ്ടാമത്തെ ചിത്രം കാണിക്കുക',

      venueEyebrow: 'തിരുക്കർമ്മ വേദി',
      venue: 'മാർത്ത് മറിയം പള്ളി, ചോലത്തടം',
      churchAlt: 'മാർത്ത് മറിയം പള്ളി, ചോലത്തടം — ഗൂഗിൾ മാപ്സ് തുറക്കും',
      navigate: 'പള്ളിയിലേക്കുള്ള വഴി',
      mapsHint: 'ഗൂഗിൾ മാപ്സിൽ തുറക്കും',

      letterP1: 'സർവ്വശക്തനായ ദൈവത്തിന് നന്ദിയോടും പ്രാർത്ഥനാനിർഭരമായ സന്തോഷത്തോടും കൂടി,<br><strong>ഡീക്കൻ കൊച്ചിലാത്ത് ഫ്രാൻസിസിന്റെ</strong><br><strong>പൗരോഹിത്യ സ്വീകരണവും പ്രഥമ ദിവ്യബലിയും</strong>',
      letterP2: 'പാലാ രൂപതാധ്യക്ഷൻ <strong>അഭിവന്ദ്യ മാർ ജോസഫ് കല്ലറങ്ങാട്ട് പിതാവിന്റെ</strong> കൈവയ്പ്പ് ശുശ്രൂഷയിലൂടെ നടത്തപ്പെടുന്നു.',
      dateTimeLabel: 'തീയതിയും സമയവും',
      dateTimeFull: '2026 ഡിസംബർ 30, ബുധനാഴ്ച രാവിലെ\u00a09:15-ന്',
      venueLabel: 'സ്ഥലം',
      letterClose: 'ഈ തിരുക്കർമ്മങ്ങളിൽ പങ്കുചേരുവാനും നവവൈദികനുവേണ്ടി പ്രാർത്ഥിക്കുവാനും ഏവരെയും സ്നേഹപൂർവ്വം ക്ഷണിച്ചുകൊള്ളുന്നു.',

      detailsTitle: 'തിരുക്കർമ്മ വിവരങ്ങൾ',
      bishopLabel: 'കൈവയ്പ്പ് ശുശ്രൂഷ',
      bishopName: 'അഭിവന്ദ്യ മാർ ജോസഫ് കല്ലറങ്ങാട്ട് പിതാവ്',
      bishopTitle: 'പാലാ രൂപതാധ്യക്ഷൻ',
      dateLabel: 'തീയതി',
      dateFull: '2026 ഡിസംബർ 30, ബുധനാഴ്ച',
      timeLabel: 'സമയം',
      time: 'രാവിലെ\u00a09:15',

      countdownTitle: 'പുണ്യദിനത്തിലേക്ക് ഇനി',
      days: 'ദിവസം', hours: 'മണിക്കൂർ', minutes: 'മിനിറ്റ്', seconds: 'സെക്കൻഡ്',
      countdownDone: 'ദൈവകൃപയാൽ തിരുക്കർമ്മങ്ങൾ നടന്നു. നവവൈദികനുവേണ്ടി തുടർന്നും പ്രാർത്ഥിക്കുക.',
      countdownTz: '2026 ഡിസംബർ 30 · രാവിലെ\u00a09:15 (ഇന്ത്യൻ സമയം)',

      closingTitle: 'നവവൈദികനുവേണ്ടി ഒരു പ്രാർത്ഥന',
      closingPrayer: 'നിത്യപുരോഹിതനായ ഈശോയേ, അങ്ങയുടെ ദാസനായ ഫ്രാൻസിസിനെ അങ്ങയുടെ തിരുഹൃദയത്തോടു ചേർത്തു കാത്തുകൊള്ളണമേ. അങ്ങയുടെ ഹൃദയത്തിനിണങ്ങിയ വിശ്വസ്ത ഇടയനായി അദ്ദേഹത്തെ രൂപപ്പെടുത്തണമേ. അദ്ദേഹത്തിനുവേണ്ടി പ്രാർത്ഥിക്കുന്ന ഏവരെയും അനുഗ്രഹിക്കണമേ.',
      amen: 'ആമേൻ.',
      footer: 'മാർത്ത് മറിയം പള്ളി, ചോലത്തടം · 2026 ഡിസംബർ 30',

      musicOn: 'സംഗീതം: ഓൺ',
      musicOff: 'സംഗീതം: ഓഫ്',
      musicLoading: 'ലോഡ് ചെയ്യുന്നു…',
      musicError: 'സംഗീതം ലഭ്യമല്ല',
      musicTurnOn: 'സംഗീതം ഓണാക്കുക',
      musicTurnOff: 'സംഗീതം ഓഫാക്കുക',
      volume: 'ശബ്ദം',
      volumeIos: 'ശബ്ദം മാറ്റാൻ ഫോണിലെ വോളിയം ബട്ടണുകൾ ഉപയോഗിക്കുക.',
      photoMissing: 'ചിത്രം ചേർക്കാനുണ്ട്'
    }
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { return null; }
  }

  /* =========================================================
     LANGUAGE — one language in the DOM at a time
     ========================================================= */
  var currentLang = CONFIG.defaultLang;

  function t(key) {
    var v = TEXT[currentLang][key];
    return v === undefined ? TEXT.en[key] : v;
  }

  function setLang(lang) {
    if (!TEXT[lang]) lang = 'en';
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = t('pageTitle');

    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });

    $$('.lang-switch__btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });

    Music.refreshLabel();
    store('ordination-lang', lang);
  }

  function initLang() {
    $$('.lang-switch__btn').forEach(function (btn) {
      btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
    });
    var saved = store('ordination-lang');
    setLang(saved === 'ml' || saved === 'en' ? saved : CONFIG.defaultLang);
  }

  /* =========================================================
     MUSIC — one <audio> element, starts only after a tap
     ========================================================= */
  var Music = (function () {
    var audio = $('#bgMusic');
    var player = $('#player');
    var toggle = $('#musicToggle');
    var label = $('#musicLabel');
    var volBtn = $('#volumeBtn');
    var panel = $('#volumePanel');
    var slider = $('#volumeSlider');
    var note = $('#volumeNote');

    var status = 'idle';         // idle | loading | playing | paused | error
    var userWantsMusic = store('ordination-music') !== 'off';
    var targetVolume = CONFIG.musicVolume;
    var fadeFrame = null;
    var pausedByHiding = false;

    // iPhone/iPad Safari ignores audio.volume (it is controlled by hardware buttons only)
    var volumeWorks = (function () {
      try { var a = document.createElement('audio'); a.volume = 0.5; return a.volume === 0.5; }
      catch (e) { return false; }
    })();

    function setStatus(s) {
      status = s;
      player.setAttribute('data-status', s);
      toggle.setAttribute('aria-pressed', String(s === 'playing'));
      toggle.disabled = (s === 'error');
      refreshLabel();
    }

    function refreshLabel() {
      if (!label) return;
      var key = status === 'playing' ? 'musicOn'
              : status === 'loading' ? 'musicLoading'
              : status === 'error' ? 'musicError'
              : 'musicOff';
      label.textContent = t(key);
      toggle.setAttribute('aria-label', status === 'playing' ? t('musicTurnOff') : status === 'error' ? t('musicError') : t('musicTurnOn'));
    }

    function cancelFade() { if (fadeFrame) { cancelAnimationFrame(fadeFrame); fadeFrame = null; } }

    function fadeTo(to, done) {
      cancelFade();
      if (!volumeWorks || reduceMotion) { if (volumeWorks) audio.volume = to; if (done) done(); return; }
      var from = audio.volume;
      var start = null;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min(1, (ts - start) / CONFIG.fadeMs);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * p));
        if (p < 1) { fadeFrame = requestAnimationFrame(step); }
        else { fadeFrame = null; if (done) done(); }
      }
      fadeFrame = requestAnimationFrame(step);
    }

    function ensureSource() {
      if (!audio.getAttribute('src')) {
        audio.src = CONFIG.musicUrl;
        audio.preload = 'auto';
      }
    }

    // Must be called from inside a tap/click handler (browser autoplay rules).
    function play() {
      if (status === 'error' || status === 'playing') return;
      ensureSource();
      if (volumeWorks) audio.volume = 0;
      setStatus('loading');
      var p;
      try { p = audio.play(); } catch (e) { onFail(e); return; }
      if (p && typeof p.then === 'function') {
        p.then(function () {
          setStatus('playing');
          fadeTo(targetVolume);
        }).catch(onFail);
      } else {
        setStatus('playing');
        fadeTo(targetVolume);
      }
    }

    function pause(cb) {
      if (status !== 'playing' && status !== 'loading') { if (cb) cb(); return; }
      setStatus('paused');
      fadeTo(0, function () { audio.pause(); if (cb) cb(); });
    }

    function onFail(err) {
      // NotAllowedError = browser blocked playback; visitor can tap the music button.
      if (err && err.name === 'NotAllowedError') { setStatus('paused'); return; }
      if (audio.error || (err && err.name === 'NotSupportedError')) { markError(); return; }
      setStatus('paused');
    }

    function markError() {
      cancelFade();
      setStatus('error');
      if (window.console) console.warn('[Invitation] Music file could not be loaded from: ' + CONFIG.musicUrl);
    }

    function init() {
      audio.addEventListener('error', markError);
      audio.addEventListener('waiting', function () { if (status === 'playing') label.textContent = t('musicLoading'); });
      audio.addEventListener('playing', function () { if (status === 'playing') refreshLabel(); });

      toggle.addEventListener('click', function () {
        if (status === 'playing' || status === 'loading') {
          userWantsMusic = false; store('ordination-music', 'off');
          pause();
        } else {
          userWantsMusic = true; store('ordination-music', 'on');
          play();
        }
      });

      if (!volumeWorks) { slider.hidden = true; $('.player__vol-label').hidden = true; note.hidden = false; }
      slider.value = Math.round(targetVolume * 100);
      slider.addEventListener('input', function () {
        targetVolume = slider.value / 100;
        if (status === 'playing') { cancelFade(); audio.volume = targetVolume; }
      });

      volBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = panel.hidden;
        panel.hidden = !open;
        volBtn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', function (e) {
        if (!panel.hidden && !panel.contains(e.target) && e.target !== volBtn) {
          panel.hidden = true; volBtn.setAttribute('aria-expanded', 'false');
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; volBtn.setAttribute('aria-expanded', 'false'); volBtn.focus(); }
      });

      // Pause when the visitor switches apps/tabs, resume when they return.
      document.addEventListener('visibilitychange', function () {
        if (document.hidden && status === 'playing') {
          pausedByHiding = true; cancelFade(); audio.pause(); setStatus('paused');
        } else if (!document.hidden && pausedByHiding) {
          pausedByHiding = false;
          if (userWantsMusic) play();
        }
      });

      setStatus('idle');
    }

    return {
      init: init,
      refreshLabel: function () { if (label) refreshLabel(); },
      startIfWanted: function () { if (userWantsMusic) play(); }
    };
  })();

  /* =========================================================
     WELCOME + OPENING TRANSITION
     ========================================================= */
  function initWelcome() {
    var welcome = $('#welcome');
    var opening = $('#opening');
    var btn = $('#openBtn');
    document.body.classList.add('is-welcome');

    btn.addEventListener('click', function () {
      // Start music inside the tap, as mobile browsers require.
      Music.startIfWanted();

      if (reduceMotion) {
        welcome.classList.add('is-gone');
        document.body.classList.remove('is-welcome');
        document.body.classList.add('is-open');
        window.scrollTo(0, 0);
        $('#introTitle').setAttribute('tabindex', '-1');
        $('#introTitle').focus({ preventScroll: true });
        return;
      }

      welcome.classList.add('is-leaving');
      setTimeout(function () {
        opening.classList.add('is-active');           // doors closed over the screen
        welcome.classList.add('is-gone');
        document.body.classList.remove('is-welcome');
        document.body.classList.add('is-open');
        window.scrollTo(0, 0);
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { opening.classList.add('is-parting'); });
        });
        setTimeout(function () {
          opening.classList.remove('is-active', 'is-parting');
          $('#introTitle').setAttribute('tabindex', '-1');
          $('#introTitle').focus({ preventScroll: true });
        }, 1500);
      }, 450);
    }, { once: true });
  }

  /* =========================================================
     EUCHARISTIC REVEAL
     ========================================================= */
  function initEucharist() {
    var stage = $('#eucharistStage');
    stage.addEventListener('click', function () {
      stage.classList.add('is-revealed');
      setTimeout(function () {
        $('#deacon').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }, reduceMotion ? 0 : 1100);
    });
  }

  /* =========================================================
     SLIDESHOW (crossfade)
     ========================================================= */
  function initSlideshow() {
    var box = $('#slideshow');
    var slides = $$('.slide', box);
    var dots = $$('.dot');
    var index = 0, timer = null, inView = false;

    // Frame follows the first photo's real proportions (no forced crop).
    var firstImg = $('img', slides[0]);
    function applyRatio() {
      if (firstImg.naturalWidth && firstImg.naturalHeight) {
        box.style.setProperty('--ratio', firstImg.naturalWidth + ' / ' + firstImg.naturalHeight);
      }
    }
    if (firstImg.complete) applyRatio(); else firstImg.addEventListener('load', applyRatio);

    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === index); });
      dots.forEach(function (d, n) {
        d.classList.toggle('is-active', n === index);
        d.setAttribute('aria-pressed', String(n === index));
      });
    }
    function start() { stop(); if (!reduceMotion && slides.length > 1) timer = setInterval(function () { show(index + 1); }, CONFIG.slideMs); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach(function (d) {
      d.addEventListener('click', function () { show(Number(d.getAttribute('data-slide'))); if (inView) start(); });
    });

    // Load the second photo early enough for a smooth first crossfade
    slides.forEach(function (s) { var im = $('img', s); im.loading = 'eager'; });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) start(); else stop();
      }, { threshold: 0.25 }).observe(box);
    } else { inView = true; start(); }

    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else if (inView) start(); });
  }

  /* =========================================================
     COUNTDOWN — to 30 Dec 2026, 09:15 IST
     ========================================================= */
  function initCountdown() {
    var els = { d: $('#cdDays'), h: $('#cdHours'), m: $('#cdMinutes'), s: $('#cdSeconds') };
    var grid = $('#countdownGrid');
    var done = $('#countdownDone');
    var timer = null;

    function pad(n) { return n < 10 ? '0' + n : String(n); }

    function tick() {
      var diff = CONFIG.eventTime - Date.now();
      if (diff <= 0) {
        grid.hidden = true;
        done.hidden = false;
        if (timer) { clearTimeout(timer); timer = null; }
        return;
      }
      var total = Math.floor(diff / 1000);
      els.d.textContent = String(Math.floor(total / 86400));
      els.h.textContent = pad(Math.floor((total % 86400) / 3600));
      els.m.textContent = pad(Math.floor((total % 3600) / 60));
      els.s.textContent = pad(total % 60);
      // align the next update to the start of the next second
      timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 10);
    }
    tick();
  }

  /* =========================================================
     PHOTO FALLBACKS — never show a broken-image icon
     ========================================================= */
  function initImageFallbacks() {
    $$('img[data-fallback]').forEach(function (img) {
      function fail() {
        if (img.getAttribute('data-fallback') === 'welcome') {
          img.parentNode.style.display = 'none';      // plain burgundy background instead
          return;
        }
        var ph = document.createElement('div');
        ph.className = 'photo-fallback';
        ph.innerHTML = '<svg viewBox="0 0 40 60" aria-hidden="true"><path d="M20 4v52M8 18h24" stroke="#C5A46D" stroke-width="1.4" fill="none"/></svg>' +
                       '<span data-i18n="photoMissing"></span>';
        $('span', ph).textContent = t('photoMissing');
        img.replaceWith(ph);
        if (window.console) console.warn('[Invitation] Image not found: ' + img.getAttribute('src'));
      }
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
      else img.addEventListener('error', fail, { once: true });
    });
  }

  /* =========================================================
     GENTLE REVEAL ON SCROLL
     ========================================================= */
  function initReveal() {
    var targets = $$('.section .container');
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    targets.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- start ---------- */
  function init() {
    initImageFallbacks();
    Music.init();
    initLang();
    initWelcome();
    initEucharist();
    initSlideshow();
    initCountdown();
    initReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
