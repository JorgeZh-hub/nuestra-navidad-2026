// ==========================================================================
// DAY-12/SCRIPT.JS — Examen romántico de 7 preguntas, cupones sin duplicados,
// persistencia localStorage, billeterita, cuenta regresiva y limpieza total
// ==========================================================================

const STORAGE_KEY = 'nuestra_navidad_2026_day12_quiz';
const DATE_TARGET_MS = Date.parse('2026-12-19T09:00:00-05:00');
const MAX_FX_PARTICLES = 24;

const WRONG_MESSAGES = [
  '¿Segura, mi amor? Jjjjj.',
  'Creo que a la señorita le faltó estudiar un poquito a su novio.',
  'Inténtalo otra vez, mi preciosa.',
  'Tu novio te da otra oportunidad, jjjjj.'
];

const QUESTIONS = [
  {
    id: 1,
    prompt: '¿Qué es lo que más nervioso pone a tu novio?',
    options: ['Una entrevista de trabajo.', 'Un examen.', 'Ver a su novia.'],
    correct: ['Ver a su novia.'],
    successMsg: 'Y eso que ya somos novios, mi amor, jjjjj.',
    prize: 'Un abracito larguito.',
    icon: '🤗',
    art: `<svg viewBox="0 0 220 96"><rect width="220" height="96" rx="14" fill="#fff3f6"/><g transform="translate(110,48)"><path d="M0 -8 C0 -24 -30 -28 -30 -4 C-30 14 0 32 0 32 C0 32 30 14 30 -4 C30 -28 0 -24 0 -8 Z" fill="#df607d"/><circle cx="-11" cy="-2" r="7.5" fill="rgba(255,255,255,0.25)" stroke="#2c2224" stroke-width="2"/><circle cx="11" cy="-2" r="7.5" fill="rgba(255,255,255,0.25)" stroke="#2c2224" stroke-width="2"/><line x1="-3.5" y1="-2" x2="3.5" y2="-2" stroke="#2c2224" stroke-width="2"/><circle cx="-18" cy="8" r="4" fill="#f7a8bc"/><circle cx="18" cy="8" r="4" fill="#f7a8bc"/><path d="M-6 9 Q0 14 6 9" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g><text x="48" y="34" fill="#d9536f" font-size="14">♥</text><text x="166" y="36" fill="#d9a94c" font-size="14">✦</text></svg>`
  },
  {
    id: 2,
    prompt: '¿Qué hace tu novio cuando recibe un mensajito tuyo?',
    options: ['Sonríe solito.', 'Se pone serio.', 'Se hace el interesante.'],
    correct: ['Sonríe solito.'],
    successMsg: 'Y más cuando veo que es un mensajito de mi niña hermosa.',
    prize: 'Cinco besitos.',
    icon: '💋',
    art: `<svg viewBox="0 0 220 96"><rect width="220" height="96" rx="14" fill="#f5faf6"/><rect x="86" y="12" width="48" height="72" rx="9" fill="#233f32" stroke="#d9b474" stroke-width="2"/><rect x="92" y="21" width="36" height="50" rx="4" fill="#fffaf0"/><path d="M110 43 C110 38 102 36 102 41 C102 46 110 51 110 51 C110 51 118 46 118 41 C118 36 110 38 110 43 Z" fill="#d94b68"/><text x="58" y="42" fill="#d94b68" font-size="14">💌</text><text x="150" y="44" fill="#d9a94c" font-size="15">✦</text></svg>`
  },
  {
    id: 3,
    prompt: '¿Qué excusa utilizó tu novio por primera vez para darte unos besitos?',
    options: ['Un heladito.', 'Un postre.', 'Una fotografía.'],
    correct: ['Un postre.'],
    successMsg: 'Bueno, mi amor, algún día tenía que confesar mi travesura, jjjjj.',
    prize: 'Un postrecito, esta vez de verdad.',
    icon: '🍰',
    special: 'dessert',
    art: `<svg viewBox="0 0 220 96"><rect width="220" height="96" rx="14" fill="#fff6ef"/><g transform="translate(110,50)"><g class="day12-q3-dessert"><path d="M-24 2 L24 2 L18 24 L-18 24 Z" fill="#d89d6a" stroke="#9e6438" stroke-width="1.6"/><path d="M-28 2 C-28 -16 -12 -22 0 -16 C12 -22 28 -16 28 2 Z" fill="#f9ccd8" stroke="#d97b94" stroke-width="1.6"/><circle cx="0" cy="-20" r="6" fill="#c92e4b"/></g><g class="day12-q3-heart"><path d="M0 -8 C0 -24 -30 -28 -30 -4 C-30 14 0 32 0 32 C0 32 30 14 30 -4 C30 -28 0 -24 0 -8 Z" fill="#d94262"/><text x="0" y="8" text-anchor="middle" fill="#fffaf0" font-size="12" font-weight="700" font-family="Georgia, serif">Muak ♥</text></g></g></svg>`
  },
  {
    id: 4,
    prompt: '¿Qué le gusta más a tu novio de nuestras salidas?',
    options: ['Conocer lugares.', 'Tomar fotitos.', 'Tenerte a su ladito.'],
    correct: ['Tenerte a su ladito.'],
    successMsg: 'Contigo hasta sentarme a conversar de cualquier cosita es un plan bonito.',
    prize: 'Elegir nuestra próxima salidita.',
    icon: '🌿',
    art: `<svg viewBox="0 0 220 96"><rect width="220" height="96" rx="14" fill="#f2f8f4"/><rect x="44" y="64" width="132" height="10" rx="5" fill="#9c6a44"/><line x1="60" y1="74" x2="60" y2="86" stroke="#7c5030" stroke-width="4" stroke-linecap="round"/><line x1="160" y1="74" x2="160" y2="86" stroke="#7c5030" stroke-width="4" stroke-linecap="round"/><path d="M92 44 C92 36 78 33 78 43 C78 52 92 61 92 61 C92 61 106 52 106 43 C106 33 92 36 92 44 Z" fill="#eb829c"/><path d="M128 44 C128 36 114 33 114 43 C114 52 128 61 128 61 C128 61 142 52 142 43 C142 33 128 36 128 44 Z" fill="#c93b58"/><text x="110" y="25" text-anchor="middle" fill="#c89232" font-size="14">✦ ♥ ✦</text></svg>`
  },
  {
    id: 5,
    prompt: '¿Qué le gustaría recibir a tu novio esta Navidad?',
    options: ['Un celular.', 'Una computadora.', 'Pasar un día contigo.'],
    correct: ['Pasar un día contigo.'],
    successMsg: 'Qué más quisiera que tenerte cerquita un día enterito, mi amor.',
    prize: 'Unas florcitas.',
    icon: '💐',
    special: 'gift',
    art: `<svg viewBox="0 0 220 96"><rect width="220" height="96" rx="14" fill="#fff5f2"/><g transform="translate(110,56)"><rect x="-28" y="-8" width="56" height="36" rx="6" fill="#be2f46" stroke="#f5d393" stroke-width="1.8"/><rect x="-6" y="-8" width="12" height="36" fill="#f5d393"/><g class="day12-q5-lid"><rect x="-32" y="-20" width="64" height="14" rx="5" fill="#d9425a" stroke="#f5d393" stroke-width="1.6"/><path d="M0 -20 C-14 -34 -24 -22 -8 -18 Z" fill="#f5d393"/><path d="M0 -20 C14 -34 24 -22 8 -18 Z" fill="#f5d393"/></g><g class="day12-q5-heart"><path d="M0 -24 C0 -36 -18 -38 -18 -24 C-18 -13 0 -2 0 -2 C0 -2 18 -13 18 -24 C18 -38 0 -36 0 -24 Z" fill="#e65373" stroke="#fff7e6" stroke-width="1.5"/></g></g></svg>`
  },
  {
    id: 6,
    prompt: '¿Cuántos besitos tiene guardados tu novio para cuando te vea?',
    options: ['10.', '100.', 'Ha perdido la cuenta.'],
    correct: ['Ha perdido la cuenta.'],
    successMsg: 'Ya son demasiados, mi amor.\nVas a tener que ayudarme a contarlos, jjjjj.',
    prize: 'Diez besitos adicionales.',
    icon: '♾️',
    special: 'infinity',
    art: `<svg viewBox="0 0 220 96"><rect width="220" height="96" rx="14" fill="#fff3f7"/><text x="110" y="58" text-anchor="middle" fill="#c93654" font-size="38" font-weight="700" font-family="Georgia, serif">♥ ∞ ♥</text><text x="110" y="80" text-anchor="middle" fill="#8b4d5c" font-size="11" font-family="sans-serif">Besitos en reserva</text></svg>`
  },
  {
    id: 7,
    prompt: '¿De quién está enamorado el Sr. Inge Jorge?',
    options: ['De su doctorita.', 'De su Karina.', 'De su niña hermosa.'],
    allCorrect: true,
    successMsg: '¡Todas son correctas, mi amor!\nEs que las tres son la misma chica que tiene tan enamorado a este muchacho, jjjjj. <3',
    prize: 'Muchos mimitos y abracitos.',
    icon: '💖',
    special: 'allCorrect',
    art: `<svg viewBox="0 0 220 96"><rect width="220" height="96" rx="14" fill="#fff7ec"/><path d="M110 38 C110 22 76 18 76 40 C76 58 110 78 110 78 C110 78 144 58 144 40 C144 18 110 22 110 38 Z" fill="#d94262" stroke="#f5ca5a" stroke-width="2.2"/><text x="110" y="54" text-anchor="middle" fill="#fffaf0" font-size="15" font-weight="700" font-family="Georgia, serif">K y J</text><text x="48" y="34" fill="#d9a238" font-size="16">✦</text><text x="166" y="34" fill="#d9a238" font-size="16">✦</text><text x="54" y="72" fill="#e67a94" font-size="14">♥</text><text x="162" y="72" fill="#e67a94" font-size="14">♥</text></svg>`
  }
];

function shuffleArray(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { currentIndex: 0, earnedIds: [], completed: false };
    const parsed = JSON.parse(raw);
    const earnedIds = Array.isArray(parsed.earnedIds)
      ? Array.from(new Set(parsed.earnedIds.map(Number).filter(n => n >= 1 && n <= QUESTIONS.length))).sort((a, b) => a - b)
      : [];
    const currentIndex = Math.max(0, Math.min(QUESTIONS.length - 1, Number(parsed.currentIndex) || 0));
    const completed = Boolean(parsed.completed) || earnedIds.length === QUESTIONS.length;
    return { currentIndex, earnedIds, completed };
  } catch (_) {
    return { currentIndex: 0, earnedIds: [], completed: false };
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentIndex: state.currentIndex,
      earnedIds: Array.from(new Set(state.earnedIds)).sort((a, b) => a - b),
      completed: Boolean(state.completed)
    }));
  } catch (_) {}
}

export function init({ container, modal, onCleanup }) {
  const introEl = container.querySelector('[data-day12-intro]');
  const startBtn = container.querySelector('[data-day12-start]');

  const quizEl = container.querySelector('[data-day12-quiz]');
  const resumePill = container.querySelector('[data-day12-resume-pill]');
  const qCounterEl = container.querySelector('[data-day12-q-counter]');
  const walletPill = container.querySelector('[data-day12-wallet-pill]');
  const prizeCountEl = container.querySelector('[data-day12-prize-count]');
  const heartsBar = container.querySelector('[data-day12-hearts-bar]');
  const qVisualEl = container.querySelector('[data-day12-q-visual]');
  const qTextEl = container.querySelector('[data-day12-q-text]');
  const optionsEl = container.querySelector('[data-day12-options]');
  const feedbackEl = container.querySelector('[data-day12-feedback]');
  const infinityBox = container.querySelector('[data-day12-infinity-box]');
  const infinityNumEl = container.querySelector('[data-day12-infinity-num]');

  const couponStage = container.querySelector('[data-day12-coupon-stage]');
  const couponEl = container.querySelector('[data-day12-coupon]');
  const couponNumEl = container.querySelector('[data-day12-coupon-num]');
  const couponIconEl = container.querySelector('[data-day12-coupon-icon]');
  const couponNameEl = container.querySelector('[data-day12-coupon-name]');
  const savePrizeBtn = container.querySelector('[data-day12-save-prize]');

  const finalEl = container.querySelector('[data-day12-final]');
  const walletGrid = container.querySelector('[data-day12-wallet-grid]');
  const couponViewer = container.querySelector('[data-day12-coupon-viewer]');
  const viewNumEl = container.querySelector('[data-day12-view-num]');
  const viewIconEl = container.querySelector('[data-day12-view-icon]');
  const viewNameEl = container.querySelector('[data-day12-view-name]');
  const viewCloseBtn = container.querySelector('[data-day12-view-close]');
  const replayBtn = container.querySelector('[data-day12-replay]');

  const cdGrid = container.querySelector('[data-day12-cd-grid]');
  const cdD = container.querySelector('[data-day12-cd="d"]');
  const cdH = container.querySelector('[data-day12-cd="h"]');
  const cdM = container.querySelector('[data-day12-cd="m"]');
  const cdS = container.querySelector('[data-day12-cd="s"]');
  const cdArrived = container.querySelector('[data-day12-cd-arrived]');
  const fxOverlay = container.querySelector('[data-day12-fx-overlay]');

  const state = loadState();
  let activeIndex = state.currentIndex;
  let answeredCurrent = false;
  let savingPrize = false;
  let lastWrongIdx = -1;

  const timers = new Set();
  let fxTimer = null;
  let infinityInterval = null;
  let countdownInterval = null;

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

  function clearInfinityAnim() {
    if (infinityInterval) {
      clearInterval(infinityInterval);
      infinityInterval = null;
    }
  }

  function clearCountdown() {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
  }

  function clearFx() {
    if (fxTimer) {
      clearTimeout(fxTimer);
      fxTimer = null;
    }
    if (fxOverlay) fxOverlay.innerHTML = '';
  }

  function spawnFx(simbolos, cantidad = 16) {
    if (!fxOverlay || prefersReducedMotion()) return;
    clearFx();
    const total = Math.min(cantidad, MAX_FX_PARTICLES);
    for (let i = 0; i < total; i++) {
      const el = document.createElement('span');
      el.className = 'day12-fx-item';
      el.textContent = simbolos[i % simbolos.length];
      el.style.left = (8 + Math.random() * 84) + 'vw';
      el.style.fontSize = (14 + Math.random() * 13) + 'px';
      el.style.animationDelay = (Math.random() * 0.45) + 's';
      el.style.setProperty('--dur', (2.1 + Math.random() * 1.1) + 's');
      el.style.setProperty('--sway', ((Math.random() - 0.5) * 90) + 'px');
      fxOverlay.append(el);
    }
    fxTimer = setTimeout(clearFx, 3600);
  }

  // ---------------- HUD & Barra de corazones ----------------
  function updateHud() {
    if (qCounterEl) qCounterEl.textContent = 'Pregunta ' + (activeIndex + 1) + ' de ' + QUESTIONS.length;
    if (prizeCountEl) prizeCountEl.textContent = String(state.earnedIds.length);
    if (heartsBar) {
      const spans = Array.from(heartsBar.children);
      QUESTIONS.forEach((q, idx) => {
        const span = spans[idx];
        if (!span) return;
        const isDone = state.earnedIds.includes(q.id);
        const isCurrent = idx === activeIndex;
        span.className = (isDone ? 'is-done' : '') + (isCurrent ? ' is-current' : '');
        span.textContent = isDone ? '♥' : '♡';
      });
    }
  }

  // ---------------- Animación de contador infinito (Q6) ----------------
  function runInfinityCounter() {
    clearInfinityAnim();
    if (!infinityBox || !infinityNumEl) return;
    infinityBox.hidden = false;
    if (prefersReducedMotion()) {
      infinityNumEl.textContent = '∞';
      return;
    }
    const steps = ['10', '42', '100', '350', '999', '2 500', '10 000', '∞'];
    let i = 0;
    infinityNumEl.textContent = steps[0];
    infinityInterval = setInterval(() => {
      i += 1;
      if (i >= steps.length) {
        clearInfinityAnim();
        return;
      }
      infinityNumEl.textContent = steps[i];
    }, 150);
  }

  // ---------------- Render de pregunta ----------------
  function renderQuestion(index) {
    clearInfinityAnim();
    activeIndex = Math.max(0, Math.min(QUESTIONS.length - 1, index));
    answeredCurrent = false;
    savingPrize = false;

    const q = QUESTIONS[activeIndex];
    updateHud();

    if (qVisualEl) {
      qVisualEl.classList.remove('is-celebrate');
      qVisualEl.innerHTML = q.art;
    }
    if (qTextEl) qTextEl.textContent = q.prompt;
    if (feedbackEl) {
      feedbackEl.hidden = true;
      feedbackEl.textContent = '';
      feedbackEl.className = 'day12-feedback';
    }
    if (infinityBox) infinityBox.hidden = true;
    if (couponStage) couponStage.hidden = true;
    if (couponEl) couponEl.classList.remove('is-tucking');
    if (savePrizeBtn) {
      savePrizeBtn.disabled = false;
      savePrizeBtn.textContent = 'Guardar mi premio';
    }

    if (optionsEl) {
      optionsEl.innerHTML = '';
      shuffleArray(q.options).forEach(optText => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'day12-opt-btn';
        btn.textContent = optText;
        btn.addEventListener('click', () => handleOptionSelect(q, optText, btn));
        optionsEl.append(btn);
      });
    }

    if (modal) modal.scrollTop = 0;
    if (qTextEl) qTextEl.focus({ preventScroll: true });
  }

  function handleOptionSelect(q, selectedText, clickedBtn) {
    if (answeredCurrent) return;

    const isRight = Boolean(q.allCorrect) || q.correct.includes(selectedText);

    if (!isRight) {
      clickedBtn.classList.remove('is-wrong');
      void clickedBtn.offsetWidth;
      clickedBtn.classList.add('is-wrong');

      let idx = Math.floor(Math.random() * WRONG_MESSAGES.length);
      if (idx === lastWrongIdx) idx = (idx + 1) % WRONG_MESSAGES.length;
      lastWrongIdx = idx;

      if (feedbackEl) {
        feedbackEl.textContent = WRONG_MESSAGES[idx];
        feedbackEl.className = 'day12-feedback is-wrong';
        feedbackEl.hidden = false;
      }
      return;
    }

    // Respuesta correcta
    answeredCurrent = true;
    const allBtns = Array.from(optionsEl.querySelectorAll('.day12-opt-btn'));
    allBtns.forEach(btn => {
      btn.disabled = true;
      if (q.allCorrect) {
        btn.classList.add('is-all-correct');
      } else if (btn === clickedBtn) {
        btn.classList.add('is-correct');
      }
    });

    if (feedbackEl) {
      feedbackEl.textContent = q.successMsg;
      feedbackEl.className = 'day12-feedback is-ok';
      feedbackEl.hidden = false;
    }

    if (q.special === 'dessert' || q.special === 'gift') {
      if (qVisualEl) qVisualEl.classList.add('is-celebrate');
    }
    if (q.special === 'infinity') {
      runInfinityCounter();
    }

    if (q.special === 'allCorrect') {
      spawnFx(['♥', '✨', '★', '💛', '💖'], 24);
    } else {
      spawnFx(['♥', '✦', '💛'], 14);
    }

    // Revelar cupón del premio
    if (couponNumEl) couponNumEl.textContent = 'Premio ' + q.id + ' de ' + QUESTIONS.length;
    if (couponIconEl) couponIconEl.textContent = q.icon;
    if (couponNameEl) couponNameEl.textContent = q.prize;
    if (couponStage) couponStage.hidden = false;
  }

  function onSavePrizeClick() {
    if (!answeredCurrent || savingPrize) return;
    savingPrize = true;
    if (savePrizeBtn) savePrizeBtn.disabled = true;

    const q = QUESTIONS[activeIndex];
    if (!state.earnedIds.includes(q.id)) {
      state.earnedIds.push(q.id);
      state.earnedIds.sort((a, b) => a - b);
    }

    const isLast = activeIndex >= QUESTIONS.length - 1;
    if (isLast) {
      state.completed = true;
      state.currentIndex = QUESTIONS.length - 1;
    } else if (!state.completed) {
      state.currentIndex = Math.max(state.currentIndex, activeIndex + 1);
    }
    saveState(state);

    if (walletPill) {
      walletPill.classList.remove('is-bump');
      void walletPill.offsetWidth;
      walletPill.classList.add('is-bump');
    }
    if (prizeCountEl) prizeCountEl.textContent = String(state.earnedIds.length);
    if (couponEl && !prefersReducedMotion()) {
      couponEl.classList.add('is-tucking');
    }

    const delay = prefersReducedMotion() ? 40 : 480;
    scheduleTimer(() => {
      if (resumePill) resumePill.hidden = true;
      if (isLast) {
        showResultsView({ celebrate: true });
      } else {
        renderQuestion(activeIndex + 1);
      }
    }, delay);
  }

  // ---------------- Billeterita de premios y cuenta regresiva ----------------
  function renderWallet() {
    if (!walletGrid) return;
    walletGrid.innerHTML = '';
    const uniqueIds = Array.from(new Set(state.earnedIds)).sort((a, b) => a - b);

    uniqueIds.forEach(id => {
      const q = QUESTIONS.find(item => item.id === id);
      if (!q) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day12-wallet-card';
      btn.dataset.day12CouponId = String(q.id);
      btn.innerHTML =
        '<span class="day12-wc-num">Premio ' + q.id + ' de 7</span>' +
        '<span class="day12-wc-icon" aria-hidden="true">' + q.icon + '</span>' +
        '<span class="day12-wc-name">' + q.prize + '</span>' +
        '<span class="day12-wc-status">Pendiente de canjear</span>';
      btn.addEventListener('click', () => openCouponDetail(q));
      walletGrid.append(btn);
    });
  }

  function openCouponDetail(q) {
    if (!couponViewer) return;
    if (viewNumEl) viewNumEl.textContent = 'Premio ' + q.id + ' de ' + QUESTIONS.length;
    if (viewIconEl) viewIconEl.textContent = q.icon;
    if (viewNameEl) viewNameEl.textContent = q.prize;
    couponViewer.hidden = false;
    couponViewer.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }

  function closeCouponDetail() {
    if (couponViewer) couponViewer.hidden = true;
  }

  function updateCountdown() {
    const diffMs = DATE_TARGET_MS - Date.now();
    if (diffMs <= 0) {
      if (cdGrid) cdGrid.hidden = true;
      if (cdArrived) cdArrived.hidden = false;
      clearCountdown();
      return;
    }
    if (cdGrid) cdGrid.hidden = false;
    if (cdArrived) cdArrived.hidden = true;

    const totalSec = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    if (cdD) cdD.textContent = String(days).padStart(2, '0');
    if (cdH) cdH.textContent = String(hours).padStart(2, '0');
    if (cdM) cdM.textContent = String(mins).padStart(2, '0');
    if (cdS) cdS.textContent = String(secs).padStart(2, '0');
  }

  function startCountdown() {
    clearCountdown();
    updateCountdown();
    if (DATE_TARGET_MS - Date.now() > 0) {
      countdownInterval = setInterval(updateCountdown, 1000);
    }
  }

  // ---------------- Vistas ----------------
  function showQuizView(startAt, resumeMsg = '') {
    clearCountdown();
    if (introEl) introEl.hidden = true;
    if (finalEl) finalEl.hidden = true;
    if (quizEl) quizEl.hidden = false;
    if (resumePill) {
      if (resumeMsg) {
        resumePill.textContent = resumeMsg;
        resumePill.hidden = false;
      } else {
        resumePill.hidden = true;
      }
    }
    renderQuestion(startAt);
  }

  function showResultsView({ celebrate }) {
    clearInfinityAnim();
    if (introEl) introEl.hidden = true;
    if (quizEl) quizEl.hidden = true;
    if (finalEl) finalEl.hidden = false;
    closeCouponDetail();
    renderWallet();
    startCountdown();
    if (modal) modal.scrollTop = 0;
    if (celebrate) {
      spawnFx(['♥', '★', '✦', '💛', '💖'], 24);
    }
  }

  function onStartClick() {
    const firstPending = QUESTIONS.findIndex(q => !state.earnedIds.includes(q.id));
    showQuizView(firstPending >= 0 ? firstPending : 0);
  }

  function onReplayClick() {
    // Rejugar sin eliminar premios guardados ni generar duplicados
    showQuizView(0);
  }

  if (startBtn) startBtn.addEventListener('click', onStartClick);
  if (savePrizeBtn) savePrizeBtn.addEventListener('click', onSavePrizeClick);
  if (viewCloseBtn) viewCloseBtn.addEventListener('click', closeCouponDetail);
  if (replayBtn) replayBtn.addEventListener('click', onReplayClick);

  // Estado inicial según persistencia local
  if (state.completed) {
    showResultsView({ celebrate: false });
  } else if (state.earnedIds.length > 0) {
    const firstPending = QUESTIONS.findIndex(q => !state.earnedIds.includes(q.id));
    const resumeIdx = firstPending >= 0 ? firstPending : 0;
    showQuizView(resumeIdx, 'Retomando tu examen desde la pregunta ' + (resumeIdx + 1) + ' de 7 ♡');
  } else {
    if (introEl) introEl.hidden = false;
    if (quizEl) quizEl.hidden = true;
    if (finalEl) finalEl.hidden = true;
  }

  const cleanup = () => {
    timers.forEach(id => clearTimeout(id));
    timers.clear();
    clearInfinityAnim();
    clearCountdown();
    clearFx();
    if (startBtn) startBtn.removeEventListener('click', onStartClick);
    if (savePrizeBtn) savePrizeBtn.removeEventListener('click', onSavePrizeClick);
    if (viewCloseBtn) viewCloseBtn.removeEventListener('click', closeCouponDetail);
    if (replayBtn) replayBtn.removeEventListener('click', onReplayClick);
  };

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
