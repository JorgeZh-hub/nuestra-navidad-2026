// ==========================================================================
// DAY-14/SCRIPT.JS — Acróstico interactivo K · A · R · I · N · A
// Descubrimiento en cualquier orden, progreso, nota final y limpieza completa
// ==========================================================================

const TOTAL_LETTERS = 6;
const MAX_FX_PARTICLES = 18;

export function init({ container, onCleanup }) {
  const cards = Array.from(container.querySelectorAll('[data-day14-letter]'));
  const progressText = container.querySelector('[data-day14-progress]');
  const progressFill = container.querySelector('[data-day14-progress-fill]');
  const closingEl = container.querySelector('[data-day14-closing]');
  const fxOverlay = container.querySelector('[data-day14-fx-overlay]');

  const opened = new Set();
  const timers = new Set();
  let fxTimer = null;

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clearFx() {
    if (fxTimer) {
      clearTimeout(fxTimer);
      fxTimer = null;
    }
    if (fxOverlay) fxOverlay.innerHTML = '';
  }

  function spawnFx(simbolos, cantidad = 10) {
    if (!fxOverlay || prefersReducedMotion()) return;
    clearFx();
    const total = Math.min(cantidad, MAX_FX_PARTICLES);
    for (let i = 0; i < total; i++) {
      const el = document.createElement('span');
      el.className = 'day14-fx-item';
      el.textContent = simbolos[i % simbolos.length];
      el.style.left = (10 + Math.random() * 80) + 'vw';
      el.style.fontSize = (14 + Math.random() * 11) + 'px';
      el.style.animationDelay = (Math.random() * 0.4) + 's';
      el.style.setProperty('--dur', (2 + Math.random() * 1) + 's');
      el.style.setProperty('--sway', ((Math.random() - 0.5) * 70) + 'px');
      fxOverlay.append(el);
    }
    fxTimer = setTimeout(clearFx, 3300);
  }

  function updateProgress() {
    const count = opened.size;
    if (progressText) {
      progressText.textContent = count + ' de ' + TOTAL_LETTERS + ' letras descubiertas';
    }
    if (progressFill) {
      progressFill.style.width = Math.round((count / TOTAL_LETTERS) * 100) + '%';
    }
  }

  function onLetterClick(e) {
    const btn = e.currentTarget;
    const idx = btn.dataset.day14Letter;
    if (opened.has(idx)) return;

    opened.add(idx);
    btn.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');

    const hint = btn.querySelector('[data-day14-hint]');
    const msg = btn.querySelector('[data-day14-msg]');
    if (hint) hint.hidden = true;
    if (msg) msg.hidden = false;

    updateProgress();

    if (opened.size === TOTAL_LETTERS) {
      const timerId = setTimeout(() => {
        timers.delete(timerId);
        if (closingEl) {
          closingEl.hidden = false;
          closingEl.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'nearest'
          });
        }
        spawnFx(['♥', '✦', '★', '💖'], 18);
      }, prefersReducedMotion() ? 0 : 220);
      timers.add(timerId);
    } else {
      spawnFx(['♥', '✦'], 8);
    }
  }

  cards.forEach(btn => btn.addEventListener('click', onLetterClick));
  updateProgress();

  const cleanup = () => {
    timers.forEach(id => clearTimeout(id));
    timers.clear();
    clearFx();
    opened.clear();
    cards.forEach(btn => btn.removeEventListener('click', onLetterClick));
  };

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
