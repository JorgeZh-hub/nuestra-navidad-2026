// ==========================================================================
// DAY-11/SCRIPT.JS — Cajita de madera con 6 sobres reutilizables,
// vistas internas, foco accesible, interacciones y limpieza completa
// ==========================================================================

const DOSE_MESSAGES = [
  'El paciente presenta una mejoría, jjjjj.',
  'Se recomienda otro besito.',
  'El paciente sigue muy enamorado.',
  '¡Qué linda mi doctorita!'
];

const MAX_FX_PARTICLES = 16;

export function init({ container, modal, onCleanup }) {
  const introEl = container.querySelector('[data-day11-intro]');
  const boxStage = container.querySelector('[data-day11-box-stage]');
  const phraseEls = Array.from(container.querySelectorAll('[data-day11-phrase]'));
  const openBoxBtn = container.querySelector('[data-day11-open-box]');
  const skipBtn = container.querySelector('[data-day11-skip]');

  const boxView = container.querySelector('[data-day11-box-view]');
  const envBtns = Array.from(container.querySelectorAll('[data-day11-open-env]'));

  const panelHost = container.querySelector('[data-day11-panel-host]');
  const panelEls = Array.from(container.querySelectorAll('[data-day11-panel]'));
  const instantBackBtn = container.querySelector('[data-day11-instant-back]');
  const saveBackBtn = container.querySelector('[data-day11-save-back]');
  const actionBtns = Array.from(container.querySelectorAll('[data-day11-act]'));

  const rxCard = container.querySelector('[data-day11-rx-card]');
  const doseCounterEl = container.querySelector('[data-day11-dose-counter]');
  const fxOverlay = container.querySelector('[data-day11-fx-overlay]');

  const timers = new Set();
  let fxTimer = null;
  let foldTimer = null;
  let hugTimer = null;
  let excitedTimer = null;
  let activeEnvId = null;
  let lastTriggerBtn = null;
  let doseCount = 0;
  let lastDoseMsgIdx = -1;
  let isFolding = false;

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
    if (foldTimer) { clearTimeout(foldTimer); foldTimer = null; }
    if (hugTimer) { clearTimeout(hugTimer); hugTimer = null; }
    if (excitedTimer) { clearTimeout(excitedTimer); excitedTimer = null; }
  }

  // ---------------- Partículas con límite seguro ----------------
  function clearFx() {
    if (fxTimer) {
      clearTimeout(fxTimer);
      fxTimer = null;
    }
    if (fxOverlay) fxOverlay.innerHTML = '';
  }

  function spawnFx(simbolos, cantidad = 12) {
    if (!fxOverlay || prefersReducedMotion()) return;
    clearFx();
    const total = Math.min(cantidad, MAX_FX_PARTICLES);
    for (let i = 0; i < total; i++) {
      const el = document.createElement('span');
      el.className = 'day11-fx-item';
      el.textContent = simbolos[i % simbolos.length];
      el.style.left = (10 + Math.random() * 80) + 'vw';
      el.style.fontSize = (14 + Math.random() * 11) + 'px';
      el.style.animationDelay = (Math.random() * 0.4) + 's';
      el.style.setProperty('--dur', (2.1 + Math.random() * 1) + 's');
      el.style.setProperty('--sway', ((Math.random() - 0.5) * 70) + 'px');
      fxOverlay.append(el);
    }
    fxTimer = setTimeout(clearFx, 3400);
  }

  // ---------------- Reset de animaciones temporales entre sobres ----------------
  function stopEnvelopeAnimations() {
    clearFx();
    if (foldTimer) { clearTimeout(foldTimer); foldTimer = null; }
    if (hugTimer) { clearTimeout(hugTimer); hugTimer = null; }
    if (excitedTimer) { clearTimeout(excitedTimer); excitedTimer = null; }
    isFolding = false;

    panelEls.forEach(p => p.classList.remove('is-folding'));
    const scene2 = container.querySelector('[data-day11-scene="2"]');
    const scene3 = container.querySelector('[data-day11-scene="3"]');
    const scene4 = container.querySelector('[data-day11-scene="4"]');
    const scene5 = container.querySelector('[data-day11-scene="5"]');
    const scene6 = container.querySelector('[data-day11-scene="6"]');
    if (scene2) scene2.classList.remove('is-bright');
    if (scene3) scene3.classList.remove('is-heart-lit');
    if (scene4) scene4.classList.remove('is-shining');
    if (scene5) scene5.classList.remove('is-hugging');
    if (scene6) scene6.classList.remove('is-excited');
  }

  // ---------------- Introducción animada (<= 4.2s) ----------------
  function startIntro() {
    if (prefersReducedMotion()) {
      phraseEls.forEach(el => el.classList.add('is-visible'));
      if (openBoxBtn) openBoxBtn.hidden = false;
      return;
    }

    const delays = [200, 1400, 2600];
    phraseEls.forEach((el, idx) => {
      scheduleTimer(() => {
        el.classList.add('is-visible');
      }, delays[idx] ?? 2600);
    });

    scheduleTimer(() => {
      if (openBoxBtn) openBoxBtn.hidden = false;
    }, 3600);
  }

  function enterBoxView({ animated }) {
    clearAllTimers();
    if (!animated || prefersReducedMotion()) {
      if (introEl) introEl.hidden = true;
      if (boxView) boxView.hidden = false;
      if (modal) modal.scrollTop = 0;
      return;
    }

    if (openBoxBtn) openBoxBtn.disabled = true;
    if (boxStage) boxStage.classList.add('is-opening');
    spawnFx(['✦', '♥', '✧'], 12);

    scheduleTimer(() => {
      if (introEl) introEl.hidden = true;
      if (boxView) boxView.hidden = false;
      if (modal) modal.scrollTop = 0;
    }, 700);
  }

  function onOpenBoxClick() { enterBoxView({ animated: true }); }
  function onSkipClick() { enterBoxView({ animated: false }); }

  // ---------------- Apertura y cierre de cada sobre ----------------
  function openEnvelope(envId, triggerBtn) {
    stopEnvelopeAnimations();
    activeEnvId = envId;
    lastTriggerBtn = triggerBtn || null;

    if (boxView) boxView.hidden = true;
    if (panelHost) panelHost.hidden = false;

    let activePanel = null;
    panelEls.forEach(p => {
      const match = p.dataset.day11Panel === String(envId);
      p.hidden = !match;
      if (match) activePanel = p;
    });

    // Animaciones suaves iniciales al abrir sobres 2 y 5
    if (envId === '2') {
      const scene2 = container.querySelector('[data-day11-scene="2"]');
      if (scene2) {
        scheduleTimer(() => scene2.classList.add('is-bright'), 450);
      }
    }
    if (envId === '5') {
      const scene5 = container.querySelector('[data-day11-scene="5"]');
      if (scene5) {
        scheduleTimer(() => scene5.classList.add('is-hugging'), 350);
      }
    }

    if (modal) modal.scrollTop = 0;
    if (activePanel) {
      const heading = activePanel.querySelector('.day11-panel-title');
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  function returnToBoxImmediate() {
    stopEnvelopeAnimations();
    activeEnvId = null;
    if (panelHost) panelHost.hidden = true;
    panelEls.forEach(p => { p.hidden = true; });
    if (boxView) boxView.hidden = false;
    if (modal) modal.scrollTop = 0;
    if (lastTriggerBtn) {
      lastTriggerBtn.focus({ preventScroll: true });
    }
  }

  function onSaveAndReturn() {
    if (isFolding || prefersReducedMotion()) {
      returnToBoxImmediate();
      return;
    }
    const activePanel = panelEls.find(p => !p.hidden);
    if (!activePanel) {
      returnToBoxImmediate();
      return;
    }
    isFolding = true;
    activePanel.classList.add('is-folding');
    foldTimer = setTimeout(() => {
      foldTimer = null;
      returnToBoxImmediate();
    }, 480);
  }

  function onEnvBtnClick(e) {
    const btn = e.currentTarget;
    openEnvelope(btn.dataset.day11OpenEnv, btn);
  }

  // ---------------- Interacciones de los 6 sobres ----------------
  function showMessage(num, text) {
    const el = container.querySelector('[data-day11-msg="' + num + '"]');
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
  }

  function onActionClick(e) {
    const act = e.currentTarget.dataset.day11Act;

    if (act === 'kiss1') {
      showMessage('1', '¡Muak! Un besito de tu novio para mi niña hermosa.');
      spawnFx(['♥', '💋', '♡'], 14);
      return;
    }

    if (act === 'calm2') {
      const scene2 = container.querySelector('[data-day11-scene="2"]');
      if (scene2) {
        scene2.classList.remove('is-bright');
        void scene2.offsetWidth;
        scene2.classList.add('is-bright');
      }
      showMessage('2', 'Un abracito para mi preciosa.\nMañana será otro día, mi amor. <3');
      spawnFx(['❀', '✿', '♥'], 12);
      return;
    }

    if (act === 'night3') {
      const scene3 = container.querySelector('[data-day11-scene="3"]');
      if (scene3) scene3.classList.add('is-heart-lit');
      showMessage('3', 'Un besito en esa frente hermosa.\nDescansa, mi amorcito. <3');
      spawnFx(['✦', '✧', '♥'], 10);
      return;
    }

    if (act === 'pride4') {
      const scene4 = container.querySelector('[data-day11-scene="4"]');
      if (scene4) scene4.classList.add('is-shining');
      showMessage('4', 'Desde que éramos unos niños hasta hoy, qué orgulloso me siento de ti, mi Karina.');
      spawnFx(['✦', '★', '♥'], 14);
      return;
    }

    if (act === 'hug5') {
      const scene5 = container.querySelector('[data-day11-scene="5"]');
      if (scene5) {
        scene5.classList.remove('is-hugging');
        void scene5.offsetWidth;
        scene5.classList.add('is-hugging');
        if (hugTimer) clearTimeout(hugTimer);
        hugTimer = setTimeout(() => { hugTimer = null; }, 3500);
      }
      showMessage('5', 'Un abracito enorme, mi amorcito.\nEste te lo debo personalmente, jjjjj. <3');
      spawnFx(['♥', '♡', '✦'], 14);
      return;
    }

    if (act === 'rx6') {
      if (rxCard) {
        rxCard.hidden = false;
        const stamp = rxCard.querySelector('[data-day11-stamp]');
        if (stamp) {
          stamp.style.animation = 'none';
          void stamp.offsetWidth;
          stamp.style.animation = '';
        }
        rxCard.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
      }
      return;
    }

    if (act === 'dose6') {
      doseCount += 1;
      if (doseCounterEl) {
        doseCounterEl.textContent = 'Besitos administrados: ' + doseCount;
      }
      let nextIdx = Math.floor(Math.random() * DOSE_MESSAGES.length);
      if (nextIdx === lastDoseMsgIdx) {
        nextIdx = (nextIdx + 1) % DOSE_MESSAGES.length;
      }
      lastDoseMsgIdx = nextIdx;
      showMessage('6', DOSE_MESSAGES[nextIdx]);

      const scene6 = container.querySelector('[data-day11-scene="6"]');
      if (scene6) {
        scene6.classList.add('is-excited');
        if (excitedTimer) clearTimeout(excitedTimer);
        excitedTimer = setTimeout(() => {
          excitedTimer = null;
          scene6.classList.remove('is-excited');
        }, 2200);
      }
      spawnFx(['💋', '♥', '♡'], 12);
    }
  }

  // ---------------- Registro de eventos ----------------
  if (openBoxBtn) openBoxBtn.addEventListener('click', onOpenBoxClick);
  if (skipBtn) skipBtn.addEventListener('click', onSkipClick);
  envBtns.forEach(btn => btn.addEventListener('click', onEnvBtnClick));
  if (instantBackBtn) instantBackBtn.addEventListener('click', returnToBoxImmediate);
  if (saveBackBtn) saveBackBtn.addEventListener('click', onSaveAndReturn);
  actionBtns.forEach(btn => btn.addEventListener('click', onActionClick));

  startIntro();

  const cleanup = () => {
    clearAllTimers();
    stopEnvelopeAnimations();
    doseCount = 0;
    lastDoseMsgIdx = -1;
    activeEnvId = null;
    lastTriggerBtn = null;

    if (openBoxBtn) openBoxBtn.removeEventListener('click', onOpenBoxClick);
    if (skipBtn) skipBtn.removeEventListener('click', onSkipClick);
    envBtns.forEach(btn => btn.removeEventListener('click', onEnvBtnClick));
    if (instantBackBtn) instantBackBtn.removeEventListener('click', returnToBoxImmediate);
    if (saveBackBtn) saveBackBtn.removeEventListener('click', onSaveAndReturn);
    actionBtns.forEach(btn => btn.removeEventListener('click', onActionClick));
  };

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
