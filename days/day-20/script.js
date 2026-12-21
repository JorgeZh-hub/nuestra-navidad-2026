// ==========================================================================
// DAY-20/SCRIPT.JS — Control de desbloqueo especial del día 20
// Contrato: export function init({ container, modal, day, onCleanup })
//
// El contenido definitivo solo podrá visualizarse a partir de:
//   2026-12-21T15:00:00-05:00 (America/Guayaquil)
// Mientras tanto (o si aún no se ha incorporado contenido definitivo en
// [data-day20-final]), se mostrará únicamente el signo de interrogación dorado.
// ==========================================================================

export const FINAL_UNLOCK_ISO = '2026-12-21T15:00:00-05:00';
const FINAL_UNLOCK_MS = Date.parse(FINAL_UNLOCK_ISO);
const MAX_TIMEOUT_MS = 2147483647;

function hasFinalContent(finalEl) {
  if (!finalEl) return false;
  return finalEl.children.length > 0 || finalEl.textContent.trim().length > 0;
}

export function init({ container, onCleanup }) {
  const root = container.querySelector('.day-20');
  if (!root) return;

  const mysteryEl = root.querySelector('[data-day20-mystery]');
  const finalEl = root.querySelector('[data-day20-final]');

  let unlockTimer = null;
  let isDestroyed = false;

  function clearUnlockTimer() {
    if (unlockTimer !== null) {
      window.clearTimeout(unlockTimer);
      unlockTimer = null;
    }
  }

  function applyVisibility() {
    if (isDestroyed) return;
    clearUnlockTimer();

    const nowMs = Date.now();
    const unlocked = nowMs >= FINAL_UNLOCK_MS;
    const ready = unlocked && hasFinalContent(finalEl);

    if (ready) {
      if (mysteryEl) mysteryEl.hidden = true;
      if (finalEl) finalEl.hidden = false;
      return;
    }

    if (mysteryEl) mysteryEl.hidden = false;
    if (finalEl) finalEl.hidden = true;

    // Solo programar temporizador si ya existe contenido definitivo esperando la hora exacta
    if (!unlocked && hasFinalContent(finalEl)) {
      const remainingMs = Math.max(0, FINAL_UNLOCK_MS - nowMs);
      unlockTimer = window.setTimeout(applyVisibility, Math.min(remainingMs + 50, MAX_TIMEOUT_MS));
    }
  }

  function handleVisibilityChange() {
    if (!document.hidden) applyVisibility();
  }

  document.addEventListener('visibilitychange', handleVisibilityChange);
  applyVisibility();

  function cleanup() {
    if (isDestroyed) return;
    isDestroyed = true;
    clearUnlockTimer();
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  }

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
