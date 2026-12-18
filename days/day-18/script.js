// ==========================================================================
// DAY-18/SCRIPT.JS — "A unas horitas de nuestros tres meses"
// Contrato: export function init({ container, modal, day, onCleanup })
// Cuenta regresiva exacta hacia 2026-12-19T00:00:00-05:00 (America/Guayaquil)
// ==========================================================================

const TARGET_MS = Date.parse('2026-12-19T00:00:00-05:00');
const DAY_START_MS = Date.parse('2026-12-18T00:00:00-05:00');
const DAY_DURATION_MS = TARGET_MS - DAY_START_MS; // 24 horas exactas
const RING_RADIUS = 118;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const INTRO_MONTHS = ['SEP', 'OCT', 'NOV', 'DIC'];
const CONFETTI_COLORS = ['#f7dc8d', '#d6475e', '#fbf2df', '#4d8a63', '#e5b24c'];

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

export function init({ container, modal, onCleanup }) {
  const root = container.querySelector('.day-18');
  if (!root) return;

  const introEl = root.querySelector('[data-day18-intro]');
  const mainEl = root.querySelector('[data-day18-main]');
  const enterBtn = root.querySelector('[data-day18-enter]');
  const skipBtn = root.querySelector('[data-day18-skip]');
  const phrases = Array.from(root.querySelectorAll('[data-day18-phrase]'));
  const calMonthEl = root.querySelector('[data-day18-cal-month]');

  const countdownPanel = root.querySelector('[data-day18-countdown-panel]');
  const anniversaryPanel = root.querySelector('[data-day18-anniversary-panel]');
  const hoursEl = root.querySelector('[data-day18-hours]');
  const minutesEl = root.querySelector('[data-day18-minutes]');
  const secondsEl = root.querySelector('[data-day18-seconds]');
  const ringEl = root.querySelector('[data-day18-ring]');

  const replayBtn = root.querySelector('[data-day18-replay]');
  const openDay19Btn = root.querySelector('[data-day18-open-day19]');
  const day19PendingEl = root.querySelector('[data-day18-day19-pending]');
  const fxOverlay = root.querySelector('[data-day18-fx]');

  const fourthMilestone = root.querySelector('[data-day18-milestone="4"]');
  const fourthStatusEl = root.querySelector('[data-day18-fourth-status]');
  const heartButtons = Array.from(root.querySelectorAll('[data-day18-heart]'));

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const timers = new Set();
  const listeners = [];
  let countdownInterval = null;
  let celebrationTimeout = null;
  let isDestroyed = false;
  let isAnniversary = false;
  let lastRendered = { h: null, m: null, s: null };
  let lastTotalSeconds = null;

  function addTimer(fn, delay) {
    const id = window.setTimeout(() => {
      timers.delete(id);
      if (!isDestroyed) fn();
    }, delay);
    timers.add(id);
    return id;
  }

  function clearAllTimers() {
    timers.forEach(id => window.clearTimeout(id));
    timers.clear();
  }

  function addListener(target, event, handler, options) {
    if (!target) return;
    target.addEventListener(event, handler, options);
    listeners.push({ target, event, handler, options });
  }

  function stopCountdown() {
    if (countdownInterval !== null) {
      window.clearInterval(countdownInterval);
      countdownInterval = null;
    }
  }

  function clearCelebrationFx() {
    if (celebrationTimeout !== null) {
      window.clearTimeout(celebrationTimeout);
      celebrationTimeout = null;
    }
    if (fxOverlay) fxOverlay.innerHTML = '';
  }

  // Configurar anillo dorado SVG
  if (ringEl) {
    ringEl.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    ringEl.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
  }

  function animateDigit(el, value, key) {
    if (!el) return;
    if (lastRendered[key] === value) return;
    const hadPrevious = lastRendered[key] !== null;
    lastRendered[key] = value;
    el.textContent = value;
    if (hadPrevious && !reducedMotion) {
      el.classList.remove('is-ticking');
      // Forzar reflow ligero para reiniciar la animación del dígito
      void el.offsetWidth;
      el.classList.add('is-ticking');
    }
  }

  function updateRing(nowMs) {
    if (!ringEl) return;
    const rawProgress = (nowMs - DAY_START_MS) / DAY_DURATION_MS;
    const clamped = Math.max(0, Math.min(1, rawProgress));
    const offset = RING_CIRCUMFERENCE * (1 - clamped);
    ringEl.style.strokeDashoffset = offset.toFixed(2);
  }

  function launchCelebrationFx() {
    if (!fxOverlay) return;
    clearCelebrationFx();
    if (reducedMotion) return;

    const fragment = document.createDocumentFragment();
    const count = 34;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      const isStar = i % 4 === 0;
      piece.className = isStar ? 'day18-confetti day18-confetti--star' : 'day18-confetti';
      piece.style.left = (4 + Math.random() * 92).toFixed(1) + '%';
      piece.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      piece.style.setProperty('--d18-delay', (Math.random() * 0.7).toFixed(2) + 's');
      piece.style.setProperty('--d18-dur', (2.2 + Math.random() * 1.1).toFixed(2) + 's');
      piece.style.setProperty('--d18-drift', ((Math.random() - 0.5) * 64).toFixed(0) + 'px');
      piece.style.setProperty('--d18-rot', (160 + Math.random() * 340).toFixed(0) + 'deg');
      fragment.appendChild(piece);
    }

    fxOverlay.appendChild(fragment);
    celebrationTimeout = window.setTimeout(() => {
      celebrationTimeout = null;
      if (!isDestroyed && fxOverlay) fxOverlay.innerHTML = '';
    }, 3600);
  }

  function syncDay19Access() {
    if (!openDay19Btn || !day19PendingEl) return;
    const day19Door = document.querySelector('#grid button[data-day="19"]');
    const isDay19Available = Boolean(day19Door && day19Door.dataset.state === 'available');

    openDay19Btn.hidden = !isDay19Available;
    day19PendingEl.hidden = isDay19Available;
  }

  function illuminateFourthHeart() {
    if (!fourthMilestone) return;
    fourthMilestone.classList.remove('is-unlit');
    fourthMilestone.classList.add('is-lit');
    if (fourthStatusEl) {
      fourthStatusEl.textContent = '¡Iluminado en nuestro aniversario!';
    }
  }

  function enterAnniversaryMode({ celebrate }) {
    if (isAnniversary) return;
    isAnniversary = true;
    stopCountdown();

    // Dejar el reloj en ceros limpios y anillo al 100%
    animateDigit(hoursEl, '00', 'h');
    animateDigit(minutesEl, '00', 'm');
    animateDigit(secondsEl, '00', 's');
    updateRing(TARGET_MS);

    root.classList.add('is-anniversary');
    illuminateFourthHeart();
    syncDay19Access();

    if (countdownPanel) countdownPanel.hidden = true;
    if (anniversaryPanel) anniversaryPanel.hidden = false;

    // Asegurar que la vista principal sea visible si ocurrió durante la intro
    if (introEl && !introEl.hidden) {
      introEl.hidden = true;
      if (mainEl) mainEl.hidden = false;
    }

    if (celebrate) {
      launchCelebrationFx();
    }
  }

  function updateClock({ allowCelebration }) {
    if (isDestroyed || isAnniversary) return;
    const nowMs = Date.now();
    const remainingMs = TARGET_MS - nowMs;

    if (remainingMs <= 0) {
      enterAnniversaryMode({ celebrate: allowCelebration });
      return;
    }

    const totalSeconds = Math.ceil(remainingMs / 1000);
    if (totalSeconds === lastTotalSeconds) return;
    lastTotalSeconds = totalSeconds;

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    animateDigit(hoursEl, pad2(hours), 'h');
    animateDigit(minutesEl, pad2(minutes), 'm');
    animateDigit(secondsEl, pad2(seconds), 's');
    updateRing(nowMs);
  }

  function startCountdown() {
    stopCountdown();
    updateClock({ allowCelebration: false });
    if (isAnniversary) return;

    countdownInterval = window.setInterval(() => {
      updateClock({ allowCelebration: true });
    }, 250);
  }

  function showMainContent() {
    clearAllTimers();
    if (introEl) introEl.hidden = true;
    if (mainEl) mainEl.hidden = false;
    if (modal) modal.scrollTop = 0;
  }

  // Interacción de la línea del tiempo (4 corazones seleccionables)
  heartButtons.forEach(btn => {
    addListener(btn, 'click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const body = targetId ? root.querySelector('#' + targetId) : null;
      if (!body) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      body.hidden = expanded;
    });
  });

  // Botón opcional para volver a ver la animación de celebración
  addListener(replayBtn, 'click', () => {
    launchCelebrationFx();
  });

  // Botón para abrir la casilla del día 19 cuando esté disponible
  addListener(openDay19Btn, 'click', () => {
    const day19Door = document.querySelector('#grid button[data-day="19"]');
    if (!day19Door || day19Door.dataset.state !== 'available') {
      syncDay19Access();
      return;
    }
    if (modal && modal.open) {
      modal.addEventListener(
        'close',
        () => {
          window.requestAnimationFrame(() => day19Door.click());
        },
        { once: true }
      );
      modal.close();
    } else {
      day19Door.click();
    }
  });

  // Botones de entrada / omisión de la introducción
  addListener(enterBtn, 'click', showMainContent);
  addListener(skipBtn, 'click', showMainContent);

  // Corrección automática al regresar de una pestaña inactiva
  addListener(document, 'visibilitychange', () => {
    if (!document.hidden && !isDestroyed && !isAnniversary) {
      updateClock({ allowCelebration: true });
    }
  });

  // Estado inicial según la hora real de Ecuador (UTC-5)
  const openedAfterMidnight = Date.now() >= TARGET_MS;

  if (openedAfterMidnight) {
    // Después de medianoche: mostrar directamente la tarjeta de aniversario sin espera ni confeti repetitivo
    if (introEl) introEl.hidden = true;
    if (mainEl) mainEl.hidden = false;
    enterAnniversaryMode({ celebrate: false });
  } else {
    // Antes de medianoche: iniciar contador en segundo plano y reproducir intro <= 5s
    startCountdown();

    if (reducedMotion) {
      phrases.forEach(p => p.classList.add('is-visible'));
      if (calMonthEl) calMonthEl.textContent = 'DIC';
    } else {
      // Calendario animado de septiembre a diciembre
      INTRO_MONTHS.forEach((month, idx) => {
        addTimer(() => {
          if (calMonthEl) calMonthEl.textContent = month;
        }, idx * 900);
      });

      // Frases progresivas (completan en 2.8s; duración total máx. 4.6s)
      phrases.forEach((p, idx) => {
        addTimer(() => {
          p.classList.add('is-visible');
        }, 350 + idx * 1150);
      });

      // Transición automática suave antes de superar los 5 segundos
      addTimer(() => {
        showMainContent();
      }, 4600);
    }
  }

  function cleanup() {
    if (isDestroyed) return;
    isDestroyed = true;
    stopCountdown();
    clearAllTimers();
    clearCelebrationFx();
    listeners.splice(0, listeners.length).forEach(({ target, event, handler, options }) => {
      try {
        target.removeEventListener(event, handler, options);
      } catch (_) {}
    });
  }

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
