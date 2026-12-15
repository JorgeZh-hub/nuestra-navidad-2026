// ==========================================================================
// DAY-15/SCRIPT.JS — "10 cositas que me encantan de ti"
// Bienvenida, tablero de 10 corazones (10mo bloqueado hasta 9), transición
// especial, cierre con contador de 10 besitos y limpieza completa
// ==========================================================================

const MAX_FX_PARTICLES = 18;
const TOTAL_HEARTS = 10;
const TOTAL_KISSES = 10;

const THINGS = {
  1: {
    title: 'Tus ojitos',
    paragraphs: [
      'Esa miradita tan linda que tienes, mi amor, que todavía me pone nervioso cada vez que me miras. No sabes lo mucho que me gustan esos ojitos hermosos.'
    ],
    svg: `
      <svg viewBox="0 0 180 88">
        <rect width="180" height="88" rx="12" fill="#fff5f8"/>
        <path d="M26 48 Q54 26 82 48 Q54 64 26 48 Z" fill="#ffffff" stroke="#8a3d52" stroke-width="2"/>
        <circle cx="54" cy="47" r="9" fill="#5e3a2e"/>
        <circle cx="57" cy="44" r="2.8" fill="#ffffff"/>
        <path d="M98 48 Q126 26 154 48 Q126 64 98 48 Z" fill="#ffffff" stroke="#8a3d52" stroke-width="2"/>
        <circle cx="126" cy="47" r="9" fill="#5e3a2e"/>
        <circle cx="129" cy="44" r="2.8" fill="#ffffff"/>
        <text x="90" y="24" text-anchor="middle" fill="#d95472" font-size="14">♥</text>
        <text x="20" y="24" fill="#d4a046" font-size="12">✦</text>
        <text x="154" y="24" fill="#d4a046" font-size="12">✦</text>
      </svg>`
  },
  2: {
    title: 'Tu cabello',
    paragraphs: [
      'Ese cabellito ondulado tan lindo que tienes y que me encanta acariciar cuando te tengo cerquita de mí.'
    ],
    svg: `
      <svg viewBox="0 0 180 88">
        <rect width="180" height="88" rx="12" fill="#fff8f0"/>
        <path d="M30 24 Q55 8 76 28 T122 28 T152 24" fill="none" stroke="#5a382c" stroke-width="4" stroke-linecap="round"/>
        <path d="M26 44 Q54 28 78 48 T124 48 T154 44" fill="none" stroke="#734b3c" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M34 64 Q60 48 84 66 T128 66 T150 62" fill="none" stroke="#8d6150" stroke-width="3" stroke-linecap="round"/>
        <text x="44" y="20" fill="#d4a046" font-size="13">✦</text>
        <text x="134" y="22" fill="#e0708b" font-size="13">♥</text>
        <text x="92" y="76" fill="#d4a046" font-size="12">✧</text>
      </svg>`
  },
  3: {
    title: 'Tu boquita',
    paragraphs: [
      'Esa boquita hermosa de la que siempre quiero robarme unos cuantos besitos, aunque nunca parecen ser suficientes, jjjjj.'
    ],
    svg: `
      <svg viewBox="0 0 180 88">
        <rect width="180" height="88" rx="12" fill="#fff4f7"/>
        <path d="M54 48 Q72 32 90 42 Q108 32 126 48 Q90 70 54 48 Z" fill="#d95370" stroke="#9e2945" stroke-width="1.8"/>
        <path d="M58 48 Q90 54 122 48" fill="none" stroke="#fff3f6" stroke-width="1.5" opacity="0.7"/>
        <text x="36" y="34" fill="#df6b88" font-size="15">💋</text>
        <text x="132" y="32" fill="#d95370" font-size="14">♥</text>
        <text x="138" y="64" fill="#d4a046" font-size="12">✦</text>
      </svg>`
  },
  4: {
    title: 'Tu voz',
    paragraphs: [
      'Esa voz tan dulce que me encanta escuchar cuando me cuentas cómo estuvo tu día, lo que hiciste o cualquier cosita que quieras compartir conmigo.'
    ],
    svg: `
      <svg viewBox="0 0 180 88">
        <rect width="180" height="88" rx="12" fill="#fff7f3"/>
        <g stroke="#d4637e" stroke-width="3" stroke-linecap="round">
          <line x1="42" y1="36" x2="42" y2="54"/>
          <line x1="56" y1="26" x2="56" y2="64"/>
          <line x1="70" y1="34" x2="70" y2="56"/>
          <line x1="84" y1="22" x2="84" y2="68"/>
          <line x1="98" y1="30" x2="98" y2="60"/>
          <line x1="112" y1="24" x2="112" y2="66"/>
          <line x1="126" y1="36" x2="126" y2="54"/>
        </g>
        <text x="20" y="30" fill="#c94b68" font-size="14">♪</text>
        <text x="144" y="32" fill="#d4a046" font-size="15">♫</text>
        <text x="142" y="66" fill="#df6a86" font-size="13">♥</text>
      </svg>`
  },
  5: {
    title: 'Tus manitas',
    paragraphs: [
      'Tan lindas, delicadas y hermosas. Me encanta tomarte de la manito cuando caminamos juntos. Es una de esas pequeñas cositas que me hacen muy feliz.'
    ],
    svg: `
      <svg viewBox="0 0 180 88">
        <rect width="180" height="88" rx="12" fill="#fff8f2"/>
        <path d="M26 52 Q58 46 84 52 Q94 54 90 62 Q78 66 64 60 L26 62 Z" fill="#f3ccb8" stroke="#b9836b" stroke-width="1.6"/>
        <path d="M154 52 Q122 46 96 52 Q86 54 90 62 Q102 66 116 60 L154 62 Z" fill="#ebc0a9" stroke="#b9836b" stroke-width="1.6"/>
        <path d="M90 26 C90 19 78 17 78 25 C78 32 90 39 90 39 C90 39 102 32 102 25 C102 17 90 19 90 26 Z" fill="#d95370"/>
        <text x="48" y="32" fill="#d4a046" font-size="12">✦</text>
        <text x="128" y="32" fill="#d4a046" font-size="12">✦</text>
      </svg>`
  },
  6: {
    title: 'Tu forma de ser',
    paragraphs: [
      'Simplemente me encanta, mi amor. Lo dedicada, responsable e inteligente que eres. Me siento muy orgulloso de ti. Qué lindo tener a la novia más linda y pilas del mundo, jjjjj.'
    ],
    svg: `
      <svg viewBox="0 0 180 88">
        <rect width="180" height="88" rx="12" fill="#fdf8ee"/>
        <!-- Librito -->
        <rect x="28" y="28" width="44" height="36" rx="5" fill="#fffdf8" stroke="#b88440" stroke-width="1.8"/>
        <line x1="50" y1="29" x2="50" y2="63" stroke="#e4c68e" stroke-width="1.5"/>
        <line x1="34" y1="40" x2="45" y2="40" stroke="#e4c68e" stroke-width="1.6"/>
        <line x1="55" y1="40" x2="66" y2="40" stroke="#e4c68e" stroke-width="1.6"/>
        <!-- Estetoscopio sutil (mi doctorita) -->
        <g transform="translate(106, 22)" fill="none" stroke="#4b7f69" stroke-width="2.2" stroke-linecap="round">
          <path d="M8 4 C8 20 18 24 18 36 C18 46 34 46 34 36"/>
          <path d="M26 4 C26 20 18 24 18 36"/>
          <circle cx="34" cy="32" r="5" fill="#f3a6b8" stroke="#4b7f69" stroke-width="1.8"/>
        </g>
        <!-- Estrella y corazón -->
        <text x="86" y="30" text-anchor="middle" fill="#e5b038" font-size="16">★</text>
        <text x="86" y="64" text-anchor="middle" fill="#d95370" font-size="15">♥</text>
      </svg>`
  },
  7: {
    title: 'Tus gustos',
    paragraphs: [
      'Me encanta cuando compartes conmigo las cositas que te gustan y me hablas de ellas con tanta emoción. Me gusta seguir conociéndote y descubrir cada día un poquito más de ti.'
    ],
    svg: `
      <svg viewBox="0 0 180 88">
        <rect width="180" height="88" rx="12" fill="#fff6f4"/>
        <rect x="44" y="38" width="38" height="32" rx="4" fill="#df6c88" stroke="#f6dfa0" stroke-width="1.6"/>
        <rect x="60" y="38" width="6" height="32" fill="#f6dfa0"/>
        <rect x="41" y="32" width="44" height="9" rx="3" fill="#c94b68" stroke="#f6dfa0" stroke-width="1.4"/>
        <rect x="98" y="44" width="32" height="26" rx="4" fill="#e9bd62" stroke="#b37f24" stroke-width="1.4"/>
        <rect x="111" y="44" width="6" height="26" fill="#d44d6c"/>
        <text x="90" y="26" text-anchor="middle" fill="#d4a046" font-size="15">✦ ♥ ✦</text>
      </svg>`
  },
  8: {
    title: 'Tu sonrisita',
    paragraphs: [
      'Esa sonrisita tan hermosa que tienes, mi preciosa. Si supieras lo feliz que me hace verte sonreír, especialmente cuando soy yo quien logra sacarte una sonrisita.'
    ],
    svg: `
      <svg viewBox="0 0 180 88">
        <rect width="180" height="88" rx="12" fill="#fff9ef"/>
        <circle cx="90" cy="46" r="28" fill="#ffe9bd" stroke="#e2b458" stroke-width="2"/>
        <circle cx="78" cy="40" r="2.8" fill="#5b342b"/>
        <circle cx="102" cy="40" r="2.8" fill="#5b342b"/>
        <circle cx="71" cy="48" r="4.5" fill="rgba(235, 130, 155, 0.5)"/>
        <circle cx="109" cy="48" r="4.5" fill="rgba(235, 130, 155, 0.5)"/>
        <path d="M76 50 Q90 64 104 50" fill="none" stroke="#9e2d48" stroke-width="2.6" stroke-linecap="round"/>
        <text x="40" y="32" fill="#d4a046" font-size="14">✦</text>
        <text x="132" y="32" fill="#d4a046" font-size="14">✦</text>
      </svg>`
  },
  9: {
    title: 'Tus abracitos',
    paragraphs: [
      'Me encanta tenerte entre mis brazos, mi amor. Si por mí fuera, me quedaría abrazadito a ti durante horas. Siempre me quedo con ganas de abrazarte un ratito más.'
    ],
    svg: `
      <svg viewBox="0 0 180 88">
        <rect width="180" height="88" rx="12" fill="#fff5f7"/>
        <!-- Dos personitas abrazándose -->
        <circle cx="76" cy="36" r="10" fill="#f3ccb8" stroke="#9e6d5a" stroke-width="1.4"/>
        <circle cx="104" cy="34" r="10.5" fill="#ecc0a8" stroke="#9e6d5a" stroke-width="1.4"/>
        <path d="M62 72 C62 52 88 50 92 72 Z" fill="#e57a95"/>
        <path d="M88 72 C92 50 118 52 118 72 Z" fill="#5a7f6f"/>
        <path d="M74 58 Q90 66 106 58" fill="none" stroke="#9e3d55" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M90 14 C90 9 81 8 81 13.5 C81 18.5 90 23.5 90 23.5 C90 23.5 99 18.5 99 13.5 C99 8 90 9 90 14 Z" fill="#d94c6c"/>
      </svg>`
  },
  10: {
    title: 'Tú, mi Karina',
    isTenth: true,
    paragraphs: [
      'Porque podría seguir haciendo esta listita y seguramente encontraría muchísimas más cositas que me encantan de ti.',
      'Pero no estoy enamorado únicamente de tus ojitos, de tu sonrisita o de tu forma de ser.',
      'Estoy enamorado de ti, mi amor. De la personita que eres, con todas esas pequeñas cositas que te hacen ser mi Karina.',
      'Te amo, mi niña hermosa. <3'
    ],
    svg: `
      <svg viewBox="0 0 190 96">
        <rect width="190" height="96" rx="14" fill="#fff8ea"/>
        <circle cx="95" cy="50" r="36" fill="rgba(242, 207, 136, 0.34)"/>
        <path d="M95 36 C95 18 64 14 64 36 C64 56 95 76 95 76 C95 76 126 56 126 36 C126 14 95 18 95 36 Z" fill="#d84a6b" stroke="#f2c76e" stroke-width="2.4"/>
        <text x="95" y="49" text-anchor="middle" fill="#fffdf8" font-size="13.5" font-weight="700" font-family="Georgia, serif">K y J</text>
        <text x="36" y="34" fill="#d49c38" font-size="15">✦</text>
        <text x="144" y="34" fill="#d49c38" font-size="15">✦</text>
        <text x="44" y="74" fill="#df728f" font-size="13">♥</text>
        <text x="138" y="74" fill="#df728f" font-size="13">♥</text>
      </svg>`
  }
};

export function init({ container, modal, onCleanup }) {
  const welcomeEl = container.querySelector('[data-day15-welcome]');
  const startBtn = container.querySelector('[data-day15-start]');

  const boardEl = container.querySelector('[data-day15-board]');
  const progressText = container.querySelector('[data-day15-progress]');
  const progressFill = container.querySelector('[data-day15-progress-fill]');
  const gridEl = container.querySelector('[data-day15-grid]');
  const heartBtns = Array.from(container.querySelectorAll('[data-day15-heart]'));
  const tenthBtn = container.querySelector('[data-day15-heart="10"]');
  const lockBadge = container.querySelector('[data-day15-lock-badge]');
  const unlockBanner = container.querySelector('[data-day15-unlock-banner]');
  const boardFinalWrap = container.querySelector('[data-day15-board-final]');
  const goFinalBtn = container.querySelector('[data-day15-go-final]');

  const convergeEl = container.querySelector('[data-day15-converge]');

  const cardViewEl = container.querySelector('[data-day15-card-view]');
  const detailCardEl = container.querySelector('[data-day15-detail-card]');
  const detailBadgeEl = container.querySelector('[data-day15-detail-badge]');
  const detailArtEl = container.querySelector('[data-day15-detail-art]');
  const detailTitleEl = container.querySelector('[data-day15-detail-title]');
  const detailBodyEl = container.querySelector('[data-day15-detail-body]');
  const toFinalBtn = container.querySelector('[data-day15-to-final]');
  const backBoardBtn = container.querySelector('[data-day15-back-board]');

  const finalEl = container.querySelector('[data-day15-final]');
  const kissBtn = container.querySelector('[data-day15-kiss-btn]');
  const kissCounterEl = container.querySelector('[data-day15-kiss-counter]');
  const kissDotsEl = container.querySelector('[data-day15-kiss-dots]');
  const kissDoneEl = container.querySelector('[data-day15-kiss-done]');
  const rereadBtn = container.querySelector('[data-day15-reread]');
  const fxOverlay = container.querySelector('[data-day15-fx-overlay]');

  const discovered = new Set();
  const timers = new Set();
  let fxTimer = null;
  let tenthUnlocked = false;
  let kissCount = 0;
  let lastHeartTrigger = null;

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
  }

  // ---------------- Partículas controladas ----------------
  function clearFx() {
    if (fxTimer) { clearTimeout(fxTimer); fxTimer = null; }
    if (fxOverlay) fxOverlay.innerHTML = '';
  }

  function spawnFx(simbolos, cantidad = 10) {
    if (!fxOverlay || prefersReducedMotion()) return;
    clearFx();
    const total = Math.min(cantidad, MAX_FX_PARTICLES);
    for (let i = 0; i < total; i++) {
      const el = document.createElement('span');
      el.className = 'day15-fx-item';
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

  // ---------------- Cambio limpio entre pantallas ----------------
  function showOnly(sectionEl) {
    [welcomeEl, boardEl, convergeEl, cardViewEl, finalEl].forEach(el => {
      if (el) el.hidden = el !== sectionEl;
    });
    if (modal) modal.scrollTop = 0;
  }

  function updateProgress() {
    const count = discovered.size;
    if (progressText) {
      progressText.textContent = 'Has descubierto ' + count + ' de ' + TOTAL_HEARTS + ' cositas';
    }
    if (progressFill) {
      progressFill.style.width = Math.round((count / TOTAL_HEARTS) * 100) + '%';
    }
  }

  function unlockTenthHeart() {
    if (tenthUnlocked) return;
    tenthUnlocked = true;

    if (tenthBtn) {
      tenthBtn.classList.remove('is-locked');
      tenthBtn.classList.add('is-unlocked');
      tenthBtn.setAttribute('aria-disabled', 'false');
      tenthBtn.setAttribute('aria-label', 'Corazón 10, desbloqueado: Tú, mi Karina');
    }
    if (lockBadge) lockBadge.hidden = true;
    if (gridEl) {
      gridEl.classList.remove('is-sparkling');
      void gridEl.offsetWidth;
      gridEl.classList.add('is-sparkling');
    }
    if (unlockBanner) {
      unlockBanner.textContent = 'Falta la cosita más importante de todas, mi amor...';
      unlockBanner.hidden = false;
    }
    spawnFx(['✦', '♥', '★'], 14);
  }

  function renderHeartDetail(num) {
    const item = THINGS[num];
    if (!item) return;

    const isNew = !discovered.has(num);
    discovered.add(num);
    updateProgress();

    const btn = container.querySelector('[data-day15-heart="' + num + '"]');
    if (btn) btn.classList.add('is-discovered');

    if (detailCardEl) detailCardEl.classList.toggle('is-tenth', Boolean(item.isTenth));
    if (detailBadgeEl) detailBadgeEl.textContent = 'Corazón ' + num + ' de ' + TOTAL_HEARTS;
    if (detailArtEl) detailArtEl.innerHTML = item.svg;
    if (detailTitleEl) detailTitleEl.textContent = item.title;

    if (detailBodyEl) {
      detailBodyEl.innerHTML = '';
      item.paragraphs.forEach((text, i) => {
        const p = document.createElement('p');
        p.textContent = text;
        if (item.isTenth && i === item.paragraphs.length - 1) {
          p.className = 'day15-sign';
        }
        detailBodyEl.append(p);
      });
    }

    if (toFinalBtn) toFinalBtn.hidden = !item.isTenth;
    if (boardFinalWrap && discovered.has(10)) boardFinalWrap.hidden = false;

    showOnly(cardViewEl);
    if (detailTitleEl) detailTitleEl.focus({ preventScroll: true });

    if (item.isTenth) {
      spawnFx(['♥', '✦', '★', '💖'], 18);
    } else if (isNew) {
      spawnFx(['♥', '✦'], 8);
    }
  }

  function onHeartClick(e) {
    const btn = e.currentTarget;
    const num = Number(btn.dataset.day15Heart);
    lastHeartTrigger = btn;

    if (num === 10 && !tenthUnlocked) {
      if (unlockBanner) {
        unlockBanner.textContent = 'Descubre primero las 9 cositas anteriores, mi amor ♡';
        unlockBanner.hidden = false;
      }
      return;
    }

    if (num === 10 && !prefersReducedMotion()) {
      showOnly(convergeEl);
      scheduleTimer(() => {
        renderHeartDetail(10);
      }, 920);
      return;
    }

    renderHeartDetail(num);
  }

  function onBackToBoard() {
    clearAllTimers();
    showOnly(boardEl);

    const firstNineCount = Array.from(discovered).filter(n => n >= 1 && n <= 9).length;
    if (firstNineCount === 9 && !tenthUnlocked) {
      unlockTenthHeart();
    }

    if (lastHeartTrigger) {
      lastHeartTrigger.focus({ preventScroll: true });
    }
  }

  function onStartClick() {
    showOnly(boardEl);
    spawnFx(['♥', '✦'], 10);
  }

  function onShowFinal() {
    showOnly(finalEl);
    spawnFx(['♥', '✦', '💖'], 16);
  }

  function onKissClick() {
    if (kissCount >= TOTAL_KISSES) return;
    kissCount += 1;

    if (kissCounterEl) {
      kissCounterEl.textContent = 'Besitos recibidos: ' + kissCount + ' de ' + TOTAL_KISSES;
    }
    if (kissDotsEl) {
      Array.from(kissDotsEl.children).forEach((span, idx) => {
        const lit = idx < kissCount;
        span.textContent = lit ? '♥' : '♡';
        span.classList.toggle('is-lit', lit);
      });
    }

    if (kissCount === TOTAL_KISSES) {
      if (kissDoneEl) kissDoneEl.hidden = false;
      if (kissBtn) {
        kissBtn.textContent = '10 besitos recibidos ♥';
        kissBtn.disabled = true;
      }
      spawnFx(['💋', '♥', '✦', '💖'], 18);
    } else {
      spawnFx(['💋', '♥'], 6);
    }
  }

  function onRereadClick() {
    showOnly(boardEl);
  }

  // ---------------- Registro de eventos ----------------
  if (startBtn) startBtn.addEventListener('click', onStartClick);
  heartBtns.forEach(btn => btn.addEventListener('click', onHeartClick));
  if (backBoardBtn) backBoardBtn.addEventListener('click', onBackToBoard);
  if (toFinalBtn) toFinalBtn.addEventListener('click', onShowFinal);
  if (goFinalBtn) goFinalBtn.addEventListener('click', onShowFinal);
  if (kissBtn) kissBtn.addEventListener('click', onKissClick);
  if (rereadBtn) rereadBtn.addEventListener('click', onRereadClick);

  updateProgress();
  showOnly(welcomeEl);

  const cleanup = () => {
    clearAllTimers();
    clearFx();
    discovered.clear();
    tenthUnlocked = false;
    kissCount = 0;
    lastHeartTrigger = null;

    if (startBtn) startBtn.removeEventListener('click', onStartClick);
    heartBtns.forEach(btn => btn.removeEventListener('click', onHeartClick));
    if (backBoardBtn) backBoardBtn.removeEventListener('click', onBackToBoard);
    if (toFinalBtn) toFinalBtn.removeEventListener('click', onShowFinal);
    if (goFinalBtn) goFinalBtn.removeEventListener('click', onShowFinal);
    if (kissBtn) kissBtn.removeEventListener('click', onKissClick);
    if (rereadBtn) rereadBtn.removeEventListener('click', onRereadClick);
  };

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
