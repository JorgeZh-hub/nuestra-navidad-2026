// ==========================================================================
// DAY-20/SCRIPT.JS — Revelación programada del día 20
// Contrato: export function init({ container, modal, day, onCleanup })
//
// Antes de 2026-12-21T15:00:00-05:00 (America/Guayaquil):
//   Muestra únicamente el signo de interrogación dorado.
// Desde 2026-12-21T15:00:00-05:00:
//   Ejecuta la transición (? -> partículas -> arbolito + dulces -> carta)
//   de máximo 4.4s (omitible) y presenta la sorpresa definitiva.
// ==========================================================================

export const FINAL_UNLOCK_ISO = '2026-12-21T15:00:00-05:00';
const FINAL_UNLOCK_MS = Date.parse(FINAL_UNLOCK_ISO);
const POLL_MS = 250;

export function init({ container, modal, onCleanup }) {
  const root = container.querySelector('.day-20');
  if (!root) return;

  const mysteryEl = root.querySelector('[data-day20-mystery]');
  const revealEl = root.querySelector('[data-day20-reveal]');
  const particlesEl = root.querySelector('[data-day20-particles]');
  const skipBtn = root.querySelector('[data-day20-skip]');
  const finalEl = root.querySelector('[data-day20-final]');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const timers = new Set();
  const listeners = [];
  let pollInterval = null;
  let isDestroyed = false;
  let phase = 'mystery'; // 'mystery' | 'revealing' | 'final'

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

  function stopPolling() {
    if (pollInterval !== null) {
      window.clearInterval(pollInterval);
      pollInterval = null;
    }
  }

  function addListener(target, event, handler) {
    if (!target) return;
    target.addEventListener(event, handler);
    listeners.push({ target, event, handler });
  }

  function clearParticles() {
    if (particlesEl) particlesEl.innerHTML = '';
  }

  function spawnGoldenParticles() {
    if (!particlesEl) return;
    clearParticles();
    const frag = document.createDocumentFragment();
    const count = 26;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
      const dist = 48 + Math.random() * 68;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;
      // Convergen levemente hacia la zona del arbolito
      const tx2 = -28 + (Math.random() - 0.5) * 76;
      const ty2 = -16 + (Math.random() - 0.5) * 90;

      p.className = 'day20-particle';
      p.style.setProperty('--d20-size', (4 + Math.random() * 4.5).toFixed(1) + 'px');
      p.style.setProperty('--d20-dur', (1.25 + Math.random() * 0.45).toFixed(2) + 's');
      p.style.setProperty('--d20-delay', (Math.random() * 0.18).toFixed(2) + 's');
      p.style.setProperty('--d20-tx', tx.toFixed(0) + 'px');
      p.style.setProperty('--d20-ty', ty.toFixed(0) + 'px');
      p.style.setProperty('--d20-tx2', tx2.toFixed(0) + 'px');
      p.style.setProperty('--d20-ty2', ty2.toFixed(0) + 'px');
      frag.appendChild(p);
    }

    particlesEl.appendChild(frag);
  }

  function showMysteryState() {
    phase = 'mystery';
    root.dataset.state = 'mystery';
    if (modal) modal.classList.remove('is-revealed');
    if (mysteryEl) mysteryEl.hidden = false;
    if (revealEl) revealEl.hidden = true;
    if (finalEl) finalEl.hidden = true;
    clearParticles();
  }

  function showFinalContent() {
    clearAllTimers();
    stopPolling();
    clearParticles();
    phase = 'final';
    root.dataset.state = 'final';
    if (modal) modal.classList.add('is-revealed');
    if (mysteryEl) mysteryEl.hidden = true;
    if (revealEl) revealEl.hidden = true;
    if (finalEl) finalEl.hidden = false;
    if (modal) modal.scrollTop = 0;
  }

  function startRevealSequence() {
    if (phase !== 'mystery' || isDestroyed) return;
    stopPolling();

    if (reducedMotion) {
      showFinalContent();
      return;
    }

    phase = 'revealing';
    root.dataset.state = 'revealing';
    if (mysteryEl) mysteryEl.hidden = true;
    if (finalEl) finalEl.hidden = true;

    if (revealEl) {
      revealEl.hidden = false;
      revealEl.classList.remove('is-glowing', 'is-dissolving', 'is-tree-visible', 'is-sweets-visible');
      revealEl.dataset.lights = '0';
    }

    // 1. El signo ? brilla con intensidad (0.15s)
    addTimer(() => {
      if (revealEl) revealEl.classList.add('is-glowing');
    }, 150);

    // 2. Se descompone suavemente en partículas doradas (0.7s)
    addTimer(() => {
      if (revealEl) revealEl.classList.add('is-dissolving');
      spawnGoldenParticles();
    }, 700);

    // 3. Aparece el pequeño árbol de Navidad (1.35s)
    addTimer(() => {
      if (revealEl) revealEl.classList.add('is-tree-visible');
    }, 1350);

    // 4. Las luces del árbol se encienden progresivamente (1.9s -> 2.35s -> 2.8s)
    addTimer(() => {
      if (revealEl) revealEl.dataset.lights = '1';
    }, 1900);
    addTimer(() => {
      if (revealEl) revealEl.dataset.lights = '2';
    }, 2350);
    addTimer(() => {
      if (revealEl) revealEl.dataset.lights = '3';
    }, 2800);

    // 5. Aparece la cajita de dulces a su lado (3.0s)
    addTimer(() => {
      if (revealEl) revealEl.classList.add('is-sweets-visible');
    }, 3000);

    // 6. Se despliega la carta definitiva (4.35s, bajo el límite de 5s)
    addTimer(() => {
      showFinalContent();
    }, 4350);
  }

  function checkUnlock() {
    if (isDestroyed || phase !== 'mystery') return;
    if (Date.now() >= FINAL_UNLOCK_MS) {
      startRevealSequence();
    }
  }

  addListener(skipBtn, 'click', showFinalContent);
  addListener(document, 'visibilitychange', () => {
    if (!document.hidden) checkUnlock();
  });

  if (Date.now() >= FINAL_UNLOCK_MS) {
    startRevealSequence();
  } else {
    showMysteryState();
    pollInterval = window.setInterval(checkUnlock, POLL_MS);
  }

  function cleanup() {
    if (isDestroyed) return;
    isDestroyed = true;
    clearAllTimers();
    stopPolling();
    clearParticles();
    if (modal) modal.classList.remove('is-revealed');
    listeners.splice(0, listeners.length).forEach(({ target, event, handler }) => {
      try {
        target.removeEventListener(event, handler);
      } catch (_) {}
    });
  }

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
