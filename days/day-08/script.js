// ==========================================================================
// DAY-08/SCRIPT.JS — Intro, cuenta regresiva, botón NO travieso, celebración,
// boleto romántico y persistencia local (nuestra_navidad_2026_day08_rsvp)
// ==========================================================================

const RSVP_STORAGE_KEY = 'nuestra_navidad_2026_day08_rsvp';
const RSVP_ACCEPTED_VALUE = 'accepted';
const TARGET_DATE_MS = Date.parse('2026-12-19T09:00:00-05:00');

const PLAYFUL_NO_MESSAGES = [
  '¿Y esa opción, señorita? 👀',
  'Creo que se le fue el dedito, jjjjj.',
  'Su novio ya está preparando los abracitos.'
];

function readSavedRsvp() {
  try {
    return localStorage.getItem(RSVP_STORAGE_KEY);
  } catch (_) {
    return null;
  }
}

function saveRsvp(value) {
  try {
    if (value) localStorage.setItem(RSVP_STORAGE_KEY, value);
    else localStorage.removeItem(RSVP_STORAGE_KEY);
  } catch (_) {}
}

export function init({ container, modal }) {
  const introStage = container.querySelector('[data-day08-intro]');
  const mainStage = container.querySelector('[data-day08-main]');
  const openInviteBtn = container.querySelector('[data-day08-open-invite]');
  const skipBtn = container.querySelector('[data-day08-skip]');
  const sceneEl = container.querySelector('[data-day08-scene]');

  const countdownLabel = container.querySelector('[data-day08-countdown-label]');
  const countdownGrid = container.querySelector('[data-day08-countdown-grid]');
  const arrivedEl = container.querySelector('[data-day08-arrived]');
  const daysEl = container.querySelector('[data-day08-days]');
  const hoursEl = container.querySelector('[data-day08-hours]');
  const minsEl = container.querySelector('[data-day08-mins]');
  const secsEl = container.querySelector('[data-day08-secs]');

  const rsvpSection = container.querySelector('[data-day08-rsvp-section]');
  const arenaEl = container.querySelector('[data-day08-arena]');
  const yesBtn = container.querySelector('[data-day08-yes]');
  const noBtn = container.querySelector('[data-day08-no]');
  const rsvpMsg = container.querySelector('[data-day08-rsvp-msg]');

  const acceptedWrap = container.querySelector('[data-day08-accepted]');
  const changeBtn = container.querySelector('[data-day08-change]');
  const overlay = container.querySelector('[data-day08-overlay]');

  let introTimer = null;
  let countdownInterval = null;
  let celebrationTimer = null;
  let noAttempts = 0;
  let lastDodgeAt = 0;

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showMain({ scrollTop = true } = {}) {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (introStage) introStage.hidden = true;
    if (mainStage) mainStage.hidden = false;
    if (scrollTop) modal.scrollTop = 0;
  }

  // ---------------- Cuenta regresiva ----------------
  function updateCountdown() {
    const diff = TARGET_DATE_MS - Date.now();
    if (diff <= 0) {
      if (countdownLabel) countdownLabel.hidden = true;
      if (countdownGrid) countdownGrid.hidden = true;
      if (arrivedEl) arrivedEl.hidden = false;
      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }
      return;
    }
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);

  // ---------------- Botón NO travieso ----------------
  function showRsvpMessage(text) {
    if (!rsvpMsg) return;
    rsvpMsg.textContent = text;
    rsvpMsg.hidden = false;
    rsvpMsg.style.animation = 'none';
    void rsvpMsg.offsetWidth;
    rsvpMsg.style.animation = '';
  }

  function moveNoButtonInsideArena() {
    if (!arenaEl || !noBtn) return;
    const arenaW = arenaEl.clientWidth || 300;
    const arenaH = arenaEl.clientHeight || 146;
    const btnW = noBtn.offsetWidth || 100;
    const btnH = noBtn.offsetHeight || 44;
    const pad = 10;
    const yesBottom = yesBtn ? (yesBtn.offsetTop + yesBtn.offsetHeight + 10) : 74;

    const minX = pad;
    const maxX = Math.max(minX, arenaW - btnW - pad);
    const minY = Math.min(Math.max(pad, yesBottom), Math.max(pad, arenaH - btnH - pad));
    const maxY = Math.max(minY, arenaH - btnH - pad);

    const spots = [
      { x: minX, y: maxY },
      { x: maxX, y: minY },
      { x: Math.round((minX + maxX) / 2), y: maxY }
    ];
    const spot = spots[(noAttempts - 1) % spots.length];

    noBtn.classList.add('is-dodging');
    noBtn.style.left = Math.max(minX, Math.min(maxX, spot.x)) + 'px';
    noBtn.style.top = Math.max(minY, Math.min(maxY, spot.y)) + 'px';
  }

  function resetNoButton() {
    noAttempts = 0;
    lastDodgeAt = 0;
    if (noBtn) {
      noBtn.classList.remove('is-dodging', 'is-schedule');
      noBtn.style.left = '';
      noBtn.style.top = '';
      noBtn.textContent = 'No 🙈';
    }
    if (rsvpMsg) {
      rsvpMsg.hidden = true;
      rsvpMsg.textContent = '';
    }
  }

  function handleNoDodge(e) {
    if (noAttempts >= PLAYFUL_NO_MESSAGES.length) return;
    const now = Date.now();
    if (now - lastDodgeAt < 320) return;
    lastDodgeAt = now;

    if (e && e.type === 'click') e.preventDefault();

    noAttempts++;
    showRsvpMessage(PLAYFUL_NO_MESSAGES[noAttempts - 1]);

    if (noAttempts < PLAYFUL_NO_MESSAGES.length) {
      moveNoButtonInsideArena();
    } else if (noBtn) {
      // Después de los 3 intentos traviesos, permitir elegir "Necesito revisar mi horario"
      noBtn.classList.remove('is-dodging');
      noBtn.classList.add('is-schedule');
      noBtn.style.left = '';
      noBtn.style.top = '';
      noBtn.textContent = 'Necesito revisar mi horario';
    }
  }

  function onNoClick(e) {
    if (noAttempts < PLAYFUL_NO_MESSAGES.length) {
      handleNoDodge(e);
      return;
    }
    showRsvpMessage('No te preocupes, mi amor.\nPodemos ponernos de acuerdo. <3');
  }

  function onNoPointerEnter(e) {
    if (e.pointerType === 'mouse' && noAttempts < PLAYFUL_NO_MESSAGES.length) {
      handleNoDodge(e);
    }
  }

  // ---------------- Celebración al aceptar ----------------
  function clearCelebration() {
    if (celebrationTimer) {
      clearTimeout(celebrationTimer);
      celebrationTimer = null;
    }
    if (overlay) overlay.innerHTML = '';
  }

  function launchCelebration() {
    if (!overlay || prefersReducedMotion()) return;
    clearCelebration();

    // Confeti de corazones y destellos dorados/rosados
    const hearts = ['❤️', '💖', '🩷', '✨', '♡', '✦'];
    for (let i = 0; i < 34; i++) {
      const c = document.createElement('span');
      c.className = 'day08-confetti';
      c.textContent = hearts[i % hearts.length];
      c.style.left = (4 + Math.random() * 92) + 'vw';
      c.style.fontSize = (14 + Math.random() * 14) + 'px';
      c.style.animationDelay = (Math.random() * 0.9) + 's';
      c.style.setProperty('--dur', (2.6 + Math.random() * 1.4) + 's');
      c.style.setProperty('--sway', ((Math.random() - 0.5) * 110) + 'px');
      c.style.setProperty('--rot', ((Math.random() - 0.5) * 260) + 'deg');
      overlay.append(c);
    }

    // Fuegos artificiales suaves (2 destellos radiales dorados y rosados)
    const bursts = [
      { left: '26vw', top: '26vh', colors: ['#ffe6b4', '#f7bfd0', '#9fe0dd'] },
      { left: '74vw', top: '24vh', colors: ['#f7bfd0', '#ffe6b4', '#e86882'] }
    ];
    bursts.forEach((b, bi) => {
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12;
        const dist = 36 + Math.random() * 34;
        const sp = document.createElement('span');
        sp.className = 'day08-spark';
        sp.style.left = b.left;
        sp.style.top = b.top;
        sp.style.background = b.colors[i % b.colors.length];
        sp.style.animationDelay = (0.15 + bi * 0.35) + 's';
        sp.style.setProperty('--fx', Math.round(Math.cos(angle) * dist) + 'px');
        sp.style.setProperty('--fy', Math.round(Math.sin(angle) * dist) + 'px');
        overlay.append(sp);
      }
    });

    celebrationTimer = setTimeout(clearCelebration, 4600);
  }

  function showAcceptedState({ animate }) {
    if (sceneEl) sceneEl.classList.add('is-accepted');
    if (rsvpSection) rsvpSection.hidden = true;
    if (acceptedWrap) {
      acceptedWrap.hidden = false;
      acceptedWrap.classList.toggle('is-static', !animate);
    }
    if (animate) {
      launchCelebration();
      if (acceptedWrap) acceptedWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function onYesClick() {
    saveRsvp(RSVP_ACCEPTED_VALUE);
    showAcceptedState({ animate: true });
  }

  function onChangeResponseClick() {
    saveRsvp(null);
    clearCelebration();
    if (sceneEl) sceneEl.classList.remove('is-accepted');
    if (acceptedWrap) acceptedWrap.hidden = true;
    if (rsvpSection) rsvpSection.hidden = false;
    resetNoButton();
  }

  const onOpenMain = () => showMain();

  // ---------------- Eventos e inicialización ----------------
  if (openInviteBtn) openInviteBtn.addEventListener('click', onOpenMain);
  if (skipBtn) skipBtn.addEventListener('click', onOpenMain);
  if (yesBtn) yesBtn.addEventListener('click', onYesClick);
  if (noBtn) {
    noBtn.addEventListener('click', onNoClick);
    noBtn.addEventListener('pointerenter', onNoPointerEnter);
  }
  if (changeBtn) changeBtn.addEventListener('click', onChangeResponseClick);

  const alreadyAccepted = readSavedRsvp() === RSVP_ACCEPTED_VALUE;
  if (alreadyAccepted) {
    showMain({ scrollTop: true });
    showAcceptedState({ animate: false });
  } else if (prefersReducedMotion()) {
    showMain({ scrollTop: true });
  }

  return () => {
    if (introTimer) { clearTimeout(introTimer); introTimer = null; }
    if (countdownInterval) { clearInterval(countdownInterval); countdownInterval = null; }
    clearCelebration();
    if (openInviteBtn) openInviteBtn.removeEventListener('click', onOpenMain);
    if (skipBtn) skipBtn.removeEventListener('click', onOpenMain);
    if (yesBtn) yesBtn.removeEventListener('click', onYesClick);
    if (noBtn) {
      noBtn.removeEventListener('click', onNoClick);
      noBtn.removeEventListener('pointerenter', onNoPointerEnter);
    }
    if (changeBtn) changeBtn.removeEventListener('click', onChangeResponseClick);
  };
}
