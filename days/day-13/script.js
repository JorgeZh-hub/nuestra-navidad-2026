// ==========================================================================
// DAY-13/SCRIPT.JS — Noche romántica estrellada, sobre introductorio,
// corazón creciente hasta ∞, tarjetas Ayer/Hoy/Mañana y despedida nocturna
// ==========================================================================

const LOVE_STEPS = [
  { scale: 0.78, msg: 'Muchísimo, mi preciosa.' },
  { scale: 0.94, msg: 'Un poquito más de lo que te imaginas.' },
  { scale: 1.10, msg: 'Y todavía sigue creciendo, jjjjj.' },
  { scale: 1.26, msg: '¿Acaso pensabas que ya era suficiente?' },
  { scale: 1.42, msg: 'Cada día me enamoro más de ti, mi amor.' },
  { scale: 1.52, msg: '¡Creo que ya no cabe en la pantalla, jjjjj!', infinity: true }
];

const MAX_FX_PARTICLES = 20;

export function init({ container, modal, onCleanup }) {
  const introEl = container.querySelector('[data-day13-intro]');
  const skyStage = container.querySelector('[data-day13-sky-stage]');
  const phraseEls = Array.from(container.querySelectorAll('[data-day13-phrase]'));
  const openBtn = container.querySelector('[data-day13-open]');
  const skipBtn = container.querySelector('[data-day13-skip]');
  const mainEl = container.querySelector('[data-day13-main]');

  const heartStage = container.querySelector('[data-day13-heart-stage]');
  const growHeart = container.querySelector('[data-day13-grow-heart]');
  const loveMsgEl = container.querySelector('[data-day13-love-msg]');
  const loveFinalEl = container.querySelector('[data-day13-love-final]');
  const discoverBtn = container.querySelector('[data-day13-discover-btn]');
  const resetLoveBtn = container.querySelector('[data-day13-reset-love]');

  const trioBtns = Array.from(container.querySelectorAll('[data-day13-trio]'));
  const trioBanner = container.querySelector('[data-day13-trio-banner]');

  const nightScene = container.querySelector('[data-day13-night-scene]');
  const gnBtn = container.querySelector('[data-day13-gn-btn]');
  const gnFinal = container.querySelector('[data-day13-gn-final]');
  const fxOverlay = container.querySelector('[data-day13-fx-overlay]');

  const timers = new Set();
  const openedTrio = new Set();
  let fxTimer = null;
  let loveStep = 0;

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function scheduleTimer(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function clearAllTimers() {
    timers.forEach(id => clearTimeout(id));
    timers.clear();
  }

  // ---------------- Partículas controladas ----------------
  function clearFx() {
    if (fxTimer) { clearTimeout(fxTimer); fxTimer = null; }
    if (fxOverlay) fxOverlay.innerHTML = '';
  }

  function spawnFx(simbolos, cantidad = 14) {
    if (!fxOverlay || prefersReducedMotion()) return;
    clearFx();
    const total = Math.min(cantidad, MAX_FX_PARTICLES);
    for (let i = 0; i < total; i++) {
      const el = document.createElement('span');
      el.className = 'day13-fx-item';
      el.textContent = simbolos[i % simbolos.length];
      el.style.left = (8 + Math.random() * 84) + 'vw';
      el.style.fontSize = (14 + Math.random() * 12) + 'px';
      el.style.animationDelay = (Math.random() * 0.45) + 's';
      el.style.setProperty('--dur', (2.1 + Math.random() * 1) + 's');
      el.style.setProperty('--sway', ((Math.random() - 0.5) * 80) + 'px');
      fxOverlay.append(el);
    }
    fxTimer = setTimeout(clearFx, 3500);
  }

  // ---------------- Introducción animada (<= 4.2s) ----------------
  function startIntro() {
    if (prefersReducedMotion()) {
      phraseEls.forEach(el => el.classList.add('is-visible'));
      if (openBtn) openBtn.hidden = false;
      return;
    }

    const delays = [250, 1500, 2750];
    phraseEls.forEach((el, idx) => {
      scheduleTimer(() => {
        el.classList.add('is-visible');
      }, delays[idx] ?? 2750);
    });

    scheduleTimer(() => {
      if (openBtn) openBtn.hidden = false;
    }, 3750);
  }

  function enterLetter({ animated }) {
    clearAllTimers();
    if (!animated || prefersReducedMotion()) {
      if (introEl) introEl.hidden = true;
      if (mainEl) mainEl.hidden = false;
      if (modal) modal.scrollTop = 0;
      return;
    }

    if (openBtn) openBtn.disabled = true;
    if (skyStage) skyStage.classList.add('is-opening');
    spawnFx(['✦', '♥', '❀'], 12);

    scheduleTimer(() => {
      if (introEl) introEl.hidden = true;
      if (mainEl) mainEl.hidden = false;
      if (modal) modal.scrollTop = 0;
    }, 550);
  }

  function onOpenClick() { enterLetter({ animated: true }); }
  function onSkipClick() { enterLetter({ animated: false }); }

  // ---------------- Corazón creciente hasta ∞ ----------------
  function onDiscoverClick() {
    if (loveStep >= LOVE_STEPS.length) return;
    const step = LOVE_STEPS[loveStep];
    loveStep += 1;

    if (growHeart) {
      growHeart.style.transform = 'scale(' + step.scale + ')';
    }
    if (loveMsgEl) {
      loveMsgEl.textContent = step.msg;
      loveMsgEl.hidden = false;
    }

    if (step.infinity) {
      if (heartStage) heartStage.classList.add('is-infinity');
      if (loveFinalEl) loveFinalEl.hidden = false;
      if (discoverBtn) discoverBtn.hidden = true;
      if (resetLoveBtn) resetLoveBtn.hidden = false;
      spawnFx(['✦', '★', '♥', '💛', '💖'], 20);
    } else {
      spawnFx(['♥', '✦'], 8);
    }
  }

  function onResetLove() {
    loveStep = 0;
    if (heartStage) heartStage.classList.remove('is-infinity');
    if (growHeart) growHeart.style.transform = 'scale(0.62)';
    if (loveMsgEl) { loveMsgEl.hidden = true; loveMsgEl.textContent = ''; }
    if (loveFinalEl) loveFinalEl.hidden = true;
    if (discoverBtn) discoverBtn.hidden = false;
    if (resetLoveBtn) resetLoveBtn.hidden = true;
  }

  // ---------------- Ayer, hoy y mañana ----------------
  function onTrioClick(e) {
    const btn = e.currentTarget;
    const idx = btn.dataset.day13Trio;
    const isNew = !openedTrio.has(idx);
    openedTrio.add(idx);

    btn.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    const hint = btn.querySelector('[data-day13-trio-hint]');
    const msg = btn.querySelector('[data-day13-trio-msg]');
    if (hint) hint.hidden = true;
    if (msg) msg.hidden = false;

    if (isNew) spawnFx(['♥', '✦'], 8);

    if (openedTrio.size === trioBtns.length && trioBanner) {
      trioBanner.hidden = false;
      if (isNew) spawnFx(['♥', '✦', '★'], 14);
    }
  }

  // ---------------- Despedida de buenas noches ----------------
  function onGoodnightClick() {
    if (nightScene) nightScene.classList.add('is-lit');
    if (gnFinal) gnFinal.hidden = false;
    spawnFx(['💋', '♥', '✦', '✧'], 16);
  }

  // ---------------- Eventos ----------------
  if (openBtn) openBtn.addEventListener('click', onOpenClick);
  if (skipBtn) skipBtn.addEventListener('click', onSkipClick);
  if (discoverBtn) discoverBtn.addEventListener('click', onDiscoverClick);
  if (resetLoveBtn) resetLoveBtn.addEventListener('click', onResetLove);
  trioBtns.forEach(btn => btn.addEventListener('click', onTrioClick));
  if (gnBtn) gnBtn.addEventListener('click', onGoodnightClick);

  startIntro();

  const cleanup = () => {
    clearAllTimers();
    clearFx();
    loveStep = 0;
    openedTrio.clear();
    if (openBtn) openBtn.removeEventListener('click', onOpenClick);
    if (skipBtn) skipBtn.removeEventListener('click', onSkipClick);
    if (discoverBtn) discoverBtn.removeEventListener('click', onDiscoverClick);
    if (resetLoveBtn) resetLoveBtn.removeEventListener('click', onResetLove);
    trioBtns.forEach(btn => btn.removeEventListener('click', onTrioClick));
    if (gnBtn) gnBtn.removeEventListener('click', onGoodnightClick);
  };

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
