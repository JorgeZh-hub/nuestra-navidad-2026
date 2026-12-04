// ==========================================================================
// DAY-03/SCRIPT.JS — Animación introductoria (<= 4.2s) y limpieza automática
// ==========================================================================

export function init({ container, modal }) {
  const introStage = container.querySelector('[data-day03-intro]');
  const story = container.querySelector('[data-day03-story]');
  const skipBtn = container.querySelector('[data-day03-skip]');

  if (!introStage || !story) return;

  let introTimer = null;

  function revelarHistoria() {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    introStage.hidden = true;
    story.hidden = false;
    modal.scrollTop = 0;
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', revelarHistoria);
  }

  const reduceMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    revelarHistoria();
  } else {
    introTimer = setTimeout(revelarHistoria, 4200);
  }

  return () => {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (skipBtn) {
      skipBtn.removeEventListener('click', revelarHistoria);
    }
  };
}
