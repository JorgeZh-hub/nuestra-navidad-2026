// ==========================================================================
// DAY-05/SCRIPT.JS — Intro dorada (<= 3.7s) y abrazo envolvente interactivo
// ==========================================================================

export function init({ container, modal }) {
  const introStage = container.querySelector('[data-day05-intro]');
  const story = container.querySelector('[data-day05-story]');
  const skipBtn = container.querySelector('[data-day05-skip]');
  const hugBtn = container.querySelector('[data-day05-hug-btn]');
  const hugCard = container.querySelector('[data-day05-hug-card]');
  const hugOverlay = container.querySelector('[data-day05-hug-overlay]');

  let introTimer = null;
  let hugClearTimer = null;

  function revelarHistoria() {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (introStage) introStage.hidden = true;
    if (story) story.hidden = false;
    modal.scrollTop = 0;
  }

  function lanzarAbrazo() {
    if (hugCard) {
      hugCard.hidden = false;
      hugCard.style.animation = 'none';
      void hugCard.offsetWidth;
      hugCard.style.animation = '';
    }

    if (!hugOverlay) return;
    if (hugClearTimer) {
      clearTimeout(hugClearTimer);
      hugClearTimer = null;
    }
    hugOverlay.innerHTML = '';

    const reduceMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) return;

    const simbolos = ['❤️', '🤍', '💖', '✦', '♡', '✨'];
    for (let i = 0; i < 32; i++) {
      const p = document.createElement('span');
      p.className = 'day05-hug-particle';
      p.textContent = simbolos[i % simbolos.length];
      p.style.left = (4 + Math.random() * 92) + 'vw';
      p.style.fontSize = (15 + Math.random() * 14) + 'px';
      p.style.animationDelay = (Math.random() * 0.9) + 's';
      p.style.setProperty('--dur', (2.6 + Math.random() * 1.4) + 's');
      p.style.setProperty('--sway', ((Math.random() - 0.5) * 90) + 'px');
      p.style.setProperty('--rot', ((Math.random() - 0.5) * 50) + 'deg');
      hugOverlay.append(p);
    }

    hugClearTimer = setTimeout(() => {
      hugOverlay.innerHTML = '';
      hugClearTimer = null;
    }, 4600);
  }

  if (skipBtn) skipBtn.addEventListener('click', revelarHistoria);
  if (hugBtn) hugBtn.addEventListener('click', lanzarAbrazo);

  const reduceMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    revelarHistoria();
  } else {
    introTimer = setTimeout(revelarHistoria, 3700);
  }

  return () => {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (hugClearTimer) {
      clearTimeout(hugClearTimer);
      hugClearTimer = null;
    }
    if (hugOverlay) hugOverlay.innerHTML = '';
    if (skipBtn) skipBtn.removeEventListener('click', revelarHistoria);
    if (hugBtn) hugBtn.removeEventListener('click', lanzarAbrazo);
  };
}
