// ==========================================================================
// DAY-07/SCRIPT.JS — Intro (<= 4.6s), sobre semanal interactivo, besitos y abracitos
// ==========================================================================

export function init({ container, modal }) {
  const introStage = container.querySelector('[data-day07-intro]');
  const story = container.querySelector('[data-day07-story]');
  const skipBtn = container.querySelector('[data-day07-skip]');
  const envelopeBox = container.querySelector('[data-day07-envelope-box]');
  const envelopeTrigger = container.querySelector('[data-day07-envelope-trigger]');
  const openEnvelopeBtn = container.querySelector('[data-day07-open-envelope]');
  const weeklyCard = container.querySelector('[data-day07-weekly-card]');
  const kissBtn = container.querySelector('[data-day07-kisses]');
  const hugBtn = container.querySelector('[data-day07-hugs]');
  const feedbackEl = container.querySelector('[data-day07-feedback]');
  const overlay = container.querySelector('[data-day07-overlay]');

  let introTimer = null;
  let envelopeTimer = null;
  let burstClearTimer = null;
  let envelopeOpened = false;

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revelarHistoria() {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (introStage) introStage.hidden = true;
    if (story) story.hidden = false;
    modal.scrollTop = 0;
  }

  function abrirSobre() {
    if (envelopeOpened) {
      if (weeklyCard) weeklyCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    envelopeOpened = true;
    if (envelopeBox) envelopeBox.classList.add('is-opening');
    if (openEnvelopeBtn) openEnvelopeBtn.textContent = '💌 Mensajito semanal abierto ♡';

    const mostrarCartaSemanal = () => {
      if (weeklyCard) weeklyCard.hidden = false;
      envelopeTimer = null;
    };

    if (prefersReducedMotion()) {
      mostrarCartaSemanal();
    } else {
      envelopeTimer = setTimeout(mostrarCartaSemanal, 320);
    }
  }

  function lanzarParticulas(simbolos, mensaje) {
    if (feedbackEl) {
      feedbackEl.textContent = mensaje;
      feedbackEl.hidden = false;
      feedbackEl.style.animation = 'none';
      void feedbackEl.offsetWidth;
      feedbackEl.style.animation = '';
    }

    if (!overlay || prefersReducedMotion()) return;

    if (burstClearTimer) {
      clearTimeout(burstClearTimer);
      burstClearTimer = null;
    }
    overlay.innerHTML = '';

    for (let i = 0; i < 28; i++) {
      const p = document.createElement('span');
      p.className = 'day07-particle';
      p.textContent = simbolos[i % simbolos.length];
      p.style.left = (4 + Math.random() * 92) + 'vw';
      p.style.fontSize = (16 + Math.random() * 13) + 'px';
      p.style.animationDelay = (Math.random() * 0.75) + 's';
      p.style.setProperty('--dur', (2.5 + Math.random() * 1.3) + 's');
      p.style.setProperty('--sway', ((Math.random() - 0.5) * 90) + 'px');
      p.style.setProperty('--rot', ((Math.random() - 0.5) * 48) + 'deg');
      overlay.append(p);
    }

    burstClearTimer = setTimeout(() => {
      overlay.innerHTML = '';
      burstClearTimer = null;
    }, 4300);
  }

  function onKissesClick() {
    lanzarParticulas(
      ['😘', '💋', '❤️', '💖', '♡'],
      '¡Muak, muak, muak! Para mi niña hermosa.'
    );
  }

  function onHugsClick() {
    lanzarParticulas(
      ['❤️', '🤍', '💖', '✨', '♡'],
      'Un abracito enorme, aunque sea de lejitos.'
    );
  }

  if (skipBtn) skipBtn.addEventListener('click', revelarHistoria);
  if (envelopeTrigger) envelopeTrigger.addEventListener('click', abrirSobre);
  if (openEnvelopeBtn) openEnvelopeBtn.addEventListener('click', abrirSobre);
  if (kissBtn) kissBtn.addEventListener('click', onKissesClick);
  if (hugBtn) hugBtn.addEventListener('click', onHugsClick);

  if (prefersReducedMotion()) {
    revelarHistoria();
  } else {
    introTimer = setTimeout(revelarHistoria, 4600);
  }

  return () => {
    if (introTimer) { clearTimeout(introTimer); introTimer = null; }
    if (envelopeTimer) { clearTimeout(envelopeTimer); envelopeTimer = null; }
    if (burstClearTimer) { clearTimeout(burstClearTimer); burstClearTimer = null; }
    if (overlay) overlay.innerHTML = '';
    if (skipBtn) skipBtn.removeEventListener('click', revelarHistoria);
    if (envelopeTrigger) envelopeTrigger.removeEventListener('click', abrirSobre);
    if (openEnvelopeBtn) openEnvelopeBtn.removeEventListener('click', abrirSobre);
    if (kissBtn) kissBtn.removeEventListener('click', onKissesClick);
    if (hugBtn) hugBtn.removeEventListener('click', onHugsClick);
  };
}
