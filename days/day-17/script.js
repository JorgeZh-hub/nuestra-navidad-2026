// ==========================================================================
// DAY-17/SCRIPT.JS — "Nuestra pequeña cápsula del tiempo"
// Apertura y sellado animado, 5 recuerdos con SVG originales, persistencia
// en localStorage y exportación local del certificado PNG vía Canvas
// ==========================================================================

const STORAGE_KEY = 'nuestra-navidad-2026-day17-capsule-v1';
const TOTAL_MEMORIES = 5;

const MEMORIES = {
  1: {
    code: 'Recuerdo 01',
    title: 'Un recuerdo de nuestra infancia',
    paragraphs: [
      '¿Te acuerdas de cuando me dieron la bandera porque a la abanderada le interesaba más salir con una lira que con la bandera? Jjjjj.',
      'Mi amor, quién iba a pensar que terminarían dándome la bandera a mí cuando en realidad te correspondía a ti.',
      'Bueno, en el colegio sí llevaste tu banderita, amor.',
      'Qué bonito es tener esas anécdotas de cuando éramos pequeñitos y poder recordarlas ahora que somos novios. Si tan solo hubiéramos sabido lo que nos esperaba unos añitos después, jjjjj.'
    ],
    svg: `
      <svg viewBox="0 0 220 96">
        <rect width="220" height="96" rx="12" fill="#f9f0dc"/>
        <!-- Bandera de Ecuador -->
        <g transform="translate(34, 14)">
          <line x1="6" y1="70" x2="6" y2="4" stroke="#9e6d22" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="6" cy="4" r="3.6" fill="#ecc056"/>
          <path d="M8 10 Q32 4 58 12 L58 29 Q32 21 8 27 Z" fill="#f5cc4c"/>
          <path d="M8 27 Q32 21 58 29 L58 38 Q32 30 8 36 Z" fill="#2b5aa0"/>
          <path d="M8 36 Q32 30 58 38 L58 46 Q32 38 8 44 Z" fill="#c6303d"/>
          <circle cx="33" cy="27" r="4.6" fill="#e9c472" stroke="#7c541d" stroke-width="1"/>
        </g>
        <!-- Divisor dorado -->
        <text x="114" y="54" text-anchor="middle" fill="#b98732" font-size="14">✦</text>
        <!-- Lira musical ilustrada -->
        <g transform="translate(136, 16)">
          <path d="M12 10 C3 18 3 50 26 56 C49 50 49 18 40 10" fill="none" stroke="#c8922f" stroke-width="3.4" stroke-linecap="round"/>
          <line x1="8" y1="10" x2="44" y2="10" stroke="#9e6d22" stroke-width="3.2" stroke-linecap="round"/>
          <rect x="16" y="54" width="20" height="9" rx="3" fill="#d9a543"/>
          <line x1="18" y1="12" x2="18" y2="54" stroke="#e9cb7e" stroke-width="1.4"/>
          <line x1="26" y1="12" x2="26" y2="55" stroke="#e9cb7e" stroke-width="1.4"/>
          <line x1="34" y1="12" x2="34" y2="54" stroke="#e9cb7e" stroke-width="1.4"/>
        </g>
      </svg>`
  },
  2: {
    code: 'Recuerdo 02',
    title: 'Algo que nunca imaginé que sucedería',
    paragraphs: [
      'Poder tenerte en mi vida.',
      'Sé que nuestras vidas no se cruzan tanto como me gustaría, pero qué lindo que las cosas se hayan dado para poder tenernos, aunque sea de lejitos.',
      'Después de tantos años y de haber tomado caminos diferentes, la vida nos dio la oportunidad de volver a conocernos.',
      'Y qué feliz me hace saber que, entre tantas personas y tantas vueltas que da la vida, volvimos a coincidir, mi amor.'
    ],
    svg: `
      <svg viewBox="0 0 220 96">
        <rect width="220" height="96" rx="12" fill="#f9f0dc"/>
        <!-- Pieza izquierda (K) que se acerca -->
        <g class="day17-pz-left">
          <path d="M54 24 H102 V40 A8 8 0 1 1 102 56 V72 H54 Z" fill="#9e2436" stroke="#e9c472" stroke-width="1.8" stroke-linejoin="round"/>
          <text x="77" y="53" text-anchor="middle" fill="#fff7e8" font-size="16" font-weight="700" font-family="Georgia, serif">K</text>
        </g>
        <!-- Pieza derecha (J) que encaja -->
        <g class="day17-pz-right">
          <path d="M110 24 H164 V72 H110 V56 A8 8 0 1 0 110 40 Z" fill="#20523b" stroke="#e9c472" stroke-width="1.8" stroke-linejoin="round"/>
          <text x="140" y="53" text-anchor="middle" fill="#fff7e8" font-size="16" font-weight="700" font-family="Georgia, serif">J</text>
        </g>
      </svg>`
  },
  3: {
    code: 'Recuerdo 03',
    title: 'Mi momento favorito contigo',
    paragraphs: [
      '¿Mi momento favorito? Todos lo son, mi reina. Tú haces que cada momento sea muy especial.',
      'Pero si tuviera que elegir uno, sería cualquiera de esos ratitos en los que puedo abrazarte y darte un besito, olvidándome de todo y sin preocuparme por la hora.',
      'También esos momentos en los que podemos reírnos los dos por cualquier ocurrencia, sin importar lo que esté pasando a nuestro alrededor.',
      'Qué bonito es poder disfrutar de esas cositas tan simples contigo, amor.'
    ],
    svg: `
      <svg viewBox="0 0 220 96">
        <rect width="220" height="96" rx="12" fill="#f9f0dc"/>
        <!-- Reloj de arena antiguo -->
        <rect x="80" y="10" width="60" height="6" rx="2.5" fill="#9c6b26"/>
        <rect x="80" y="80" width="60" height="6" rx="2.5" fill="#9c6b26"/>
        <line x1="86" y1="16" x2="86" y2="80" stroke="#c8963c" stroke-width="2"/>
        <line x1="134" y1="16" x2="134" y2="80" stroke="#c8963c" stroke-width="2"/>
        <path d="M90 16 H130 L114 48 L130 80 H90 L106 48 Z" fill="rgba(255,253,245,0.65)" stroke="#b88432" stroke-width="1.8" stroke-linejoin="round"/>
        <polygon points="96,24 124,24 110,46" fill="#e5b955"/>
        <polygon points="94,79 126,79 110,61" fill="#d49e38"/>
        <!-- Arena que cae y se detiene simbólicamente -->
        <line class="day17-sand-stream" x1="110" y1="46" x2="110" y2="66" stroke="#d9a441" stroke-width="2" stroke-dasharray="3 3"/>
        <text x="52" y="52" fill="#c8963c" font-size="13">✦</text>
        <text x="160" y="52" fill="#c8963c" font-size="13">✦</text>
      </svg>`
  },
  4: {
    code: 'Recuerdo 04',
    title: 'Algo que agradezco de tenerte en mi vida',
    paragraphs: [
      'Poder llamarte mi amor, poder decirte que te amo y que te quiero sin tener que guardarme esas palabras como antes, jjjjj.',
      'Poder preguntarte cómo estuvo tu día, escuchar las cositas que me cuentas y saber que ahora formamos parte de la vida del otro.',
      'Quizás parezcan cosas pequeñas, pero para mí significan muchísimo.',
      'Y qué bonito es poder decirte todo lo que alguna vez tuve tantas ganas de decirte.',
      'Te amo, mi niña, mi Karina, mi reina, mi princesa, mi doctorita, mi preciosa. <3'
    ],
    svg: `
      <svg viewBox="0 0 220 96">
        <rect width="220" height="96" rx="12" fill="#f9f0dc"/>
        <!-- Carta emergiendo del sobre -->
        <g class="day17-env-note-rise">
          <rect x="68" y="14" width="84" height="54" rx="4" fill="#fffdf8" stroke="#c89d54" stroke-width="1.4"/>
          <line x1="80" y1="26" x2="140" y2="26" stroke="#e4cda0" stroke-width="1.6"/>
          <line x1="80" y1="35" x2="132" y2="35" stroke="#e4cda0" stroke-width="1.6"/>
          <text x="110" y="50" text-anchor="middle" fill="#9c2235" font-size="10" font-style="italic" font-family="Georgia, serif">Con todo mi amor</text>
        </g>
        <!-- Sobre antiguo -->
        <rect x="56" y="34" width="108" height="52" rx="6" fill="#eed9b3" stroke="#b98a42" stroke-width="1.8"/>
        <path class="day17-env-flap-open" d="M58 36 L110 64 L162 36" fill="#e5caa0" stroke="#b98a42" stroke-width="1.6" stroke-linejoin="round"/>
        <circle cx="110" cy="60" r="11" fill="#9c2235" stroke="#f0cc80" stroke-width="1.4"/>
        <text x="110" y="63.5" text-anchor="middle" fill="#fff7e8" font-size="7.5" font-weight="700" font-family="Georgia, serif">K&amp;J</text>
      </svg>`
  },
  5: {
    code: 'Recuerdo 05',
    title: 'Un deseo para nuestro futuro',
    highlightLast: true,
    paragraphs: [
      'Poder celebrar tantas Navidades a tu lado que termine perdiendo la cuenta.',
      'Que algún día podamos recordar esta Navidad y todas estas pequeñas sorpresitas que te preparaba con tanta ilusión.',
      'Quiero que nos queden muchísimas historias por contar, lugares por conocer, anécdotas de las que reírnos y momentos que podamos recordar con cariño.',
      'Porque yo no quiero solamente una Navidad contigo, mi amor.',
      'Yo quiero un mundo contigo. <3'
    ],
    svg: `
      <svg viewBox="0 0 220 100">
        <rect width="220" height="100" rx="12" fill="#182e24"/>
        <polygon points="110,14 82,48 94,48 72,78 148,78 126,48 138,48" fill="#235a3f" stroke="#e9c472" stroke-width="1.6" stroke-linejoin="round"/>
        <rect x="103" y="78" width="14" height="12" rx="2" fill="#6d4329"/>
        <path d="M110 6 L112.5 12 L119 13 L114 17 L115.5 23 L110 19.5 L104.5 23 L106 17 L101 13 L107.5 12 Z" fill="#f7cf5f"/>
        <!-- Luces cálidas que se encienden progresivamente -->
        <circle class="day17-tree-bulb day17-tb-1" cx="100" cy="36" r="3.4" fill="#ffe394"/>
        <circle class="day17-tree-bulb day17-tb-2" cx="120" cy="42" r="3.4" fill="#ffd26e"/>
        <circle class="day17-tree-bulb day17-tb-3" cx="92" cy="56" r="3.6" fill="#ffe394"/>
        <circle class="day17-tree-bulb day17-tb-4" cx="124" cy="60" r="3.6" fill="#fff2c4"/>
        <circle class="day17-tree-bulb day17-tb-5" cx="106" cy="70" r="3.8" fill="#ffe394"/>
        <text x="48" y="34" fill="#f4d68c" font-size="12">✦</text>
        <text x="166" y="34" fill="#f4d68c" font-size="12">✦</text>
      </svg>`
  }
};

function defaultState() {
  return { discovered: [], capsuleOpened: false, sealed: false };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const valid = [1, 2, 3, 4, 5];
    const discovered = Array.isArray(parsed.discovered)
      ? Array.from(new Set(parsed.discovered.map(Number).filter(n => valid.includes(n)))).sort((a, b) => a - b)
      : [];
    const sealed = Boolean(parsed.sealed) && discovered.length === TOTAL_MEMORIES;
    const capsuleOpened = Boolean(parsed.capsuleOpened) || discovered.length > 0 || sealed;
    return { discovered, capsuleOpened, sealed };
  } catch (_) {
    return defaultState();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      discovered: Array.from(new Set(state.discovered)).sort((a, b) => a - b),
      capsuleOpened: Boolean(state.capsuleOpened),
      sealed: Boolean(state.sealed)
    }));
  } catch (_) {}
}

export function init({ container, modal, onCleanup }) {
  const closedScene = container.querySelector('[data-day17-closed]');
  const closedStage = container.querySelector('[data-day17-closed-stage]');
  const openCapsuleBtn = container.querySelector('[data-day17-open-capsule]');

  const openScene = container.querySelector('[data-day17-open]');
  const trayView = container.querySelector('[data-day17-tray-view]');
  const progressText = container.querySelector('[data-day17-progress]');
  const progressFill = container.querySelector('[data-day17-progress-fill]');
  const objBtns = Array.from(container.querySelectorAll('[data-day17-obj]'));
  const sealUnlockBox = container.querySelector('[data-day17-seal-unlock]');
  const sealCapsuleBtn = container.querySelector('[data-day17-seal-btn]');

  const letterView = container.querySelector('[data-day17-letter-view]');
  const antiqueSheet = container.querySelector('[data-day17-antique-sheet]');
  const memCodeEl = container.querySelector('[data-day17-memory-code]');
  const memTitleEl = container.querySelector('[data-day17-memory-title]');
  const memArtEl = container.querySelector('[data-day17-memory-art]');
  const memBodyEl = container.querySelector('[data-day17-memory-body]');
  const saveMemoryBtn = container.querySelector('[data-day17-save-memory]');

  const sealedScene = container.querySelector('[data-day17-sealed]');
  const downloadCertBtn = container.querySelector('[data-day17-download-cert]');
  const reopenCapsuleBtn = container.querySelector('[data-day17-reopen-capsule]');
  const downloadStatusEl = container.querySelector('[data-day17-download-status]');

  const state = loadState();
  const timers = new Set();
  let busy = false;
  let lastTriggerBtn = null;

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

  function showScene(which) {
    if (closedScene) closedScene.hidden = which !== 'closed';
    if (openScene) openScene.hidden = which !== 'open';
    if (sealedScene) sealedScene.hidden = which !== 'sealed';
    if (modal) modal.scrollTop = 0;
  }

  function updateProgressUI() {
    const count = state.discovered.length;
    if (progressText) {
      progressText.textContent = 'Recuerdos descubiertos: ' + count + ' de ' + TOTAL_MEMORIES;
    }
    if (progressFill) {
      progressFill.style.width = Math.round((count / TOTAL_MEMORIES) * 100) + '%';
    }

    objBtns.forEach(btn => {
      const id = Number(btn.dataset.day17Obj);
      const isDisc = state.discovered.includes(id);
      btn.classList.toggle('is-discovered', isDisc);
      btn.classList.remove('is-lifting');
      const statusSpan = btn.querySelector('[data-day17-status]');
      if (statusSpan) statusSpan.textContent = isDisc ? 'Descubierto ✦' : 'Por descubrir';
    });

    if (sealUnlockBox) {
      sealUnlockBox.hidden = count < TOTAL_MEMORIES;
    }
  }

  // ---------------- Secuencia de apertura de la cápsula ----------------
  function onOpenCapsuleClick() {
    if (busy) return;
    state.capsuleOpened = true;
    saveState(state);

    if (prefersReducedMotion()) {
      updateProgressUI();
      showScene('open');
      if (trayView) trayView.hidden = false;
      if (letterView) letterView.hidden = true;
      return;
    }

    busy = true;
    if (openCapsuleBtn) openCapsuleBtn.disabled = true;

    if (closedStage) closedStage.classList.add('is-untying');
    scheduleTimer(() => { if (closedStage) closedStage.classList.add('is-unlocked'); }, 320);
    scheduleTimer(() => { if (closedStage) closedStage.classList.add('is-lid-open'); }, 620);
    scheduleTimer(() => { if (closedStage) closedStage.classList.add('is-glowing'); }, 900);
    scheduleTimer(() => {
      busy = false;
      if (openCapsuleBtn) openCapsuleBtn.disabled = false;
      updateProgressUI();
      showScene('open');
      if (trayView) trayView.hidden = false;
      if (letterView) letterView.hidden = true;
    }, 1350);
  }

  // ---------------- Lectura de cada uno de los 5 recuerdos ----------------
  function openMemoryCard(num) {
    const mem = MEMORIES[num];
    if (!mem) return;

    if (!state.discovered.includes(num)) {
      state.discovered.push(num);
      state.discovered.sort((a, b) => a - b);
      saveState(state);
    }
    updateProgressUI();

    if (memCodeEl) memCodeEl.textContent = mem.code;
    if (memTitleEl) memTitleEl.textContent = mem.title;
    if (memArtEl) memArtEl.innerHTML = mem.svg;

    if (memBodyEl) {
      memBodyEl.innerHTML = '';
      mem.paragraphs.forEach((text, idx) => {
        const p = document.createElement('p');
        p.textContent = text;
        if (mem.highlightLast && idx === mem.paragraphs.length - 1) {
          p.className = 'day17-wish-highlight';
        }
        memBodyEl.append(p);
      });
    }

    if (antiqueSheet) antiqueSheet.classList.remove('is-folding');
    if (trayView) trayView.hidden = true;
    if (letterView) letterView.hidden = false;
    if (modal) modal.scrollTop = 0;
    if (memTitleEl) memTitleEl.focus({ preventScroll: true });
  }

  function onObjClick(e) {
    if (busy) return;
    const btn = e.currentTarget;
    const num = Number(btn.dataset.day17Obj);
    lastTriggerBtn = btn;

    if (prefersReducedMotion()) {
      openMemoryCard(num);
      return;
    }

    busy = true;
    btn.classList.add('is-lifting');
    scheduleTimer(() => {
      busy = false;
      btn.classList.remove('is-lifting');
      openMemoryCard(num);
    }, 260);
  }

  function onSaveMemoryClick() {
    if (busy) return;
    const finishReturn = () => {
      busy = false;
      if (antiqueSheet) antiqueSheet.classList.remove('is-folding');
      if (letterView) letterView.hidden = true;
      if (trayView) trayView.hidden = false;
      updateProgressUI();
      if (modal) modal.scrollTop = 0;
      if (lastTriggerBtn) lastTriggerBtn.focus({ preventScroll: true });
    };

    if (prefersReducedMotion()) {
      finishReturn();
      return;
    }

    busy = true;
    if (antiqueSheet) antiqueSheet.classList.add('is-folding');
    scheduleTimer(finishReturn, 420);
  }

  // ---------------- Cierre y sellado de la cápsula ----------------
  function onSealCapsuleClick() {
    if (busy || state.discovered.length < TOTAL_MEMORIES) return;
    state.sealed = true;
    saveState(state);
    showScene('sealed');
  }

  function onReopenCapsuleClick() {
    updateProgressUI();
    showScene('open');
    if (trayView) trayView.hidden = false;
    if (letterView) letterView.hidden = true;
  }

  // ---------------- Generación y descarga del Certificado PNG (Canvas) ----------------
  function downloadCertificatePng() {
    try {
      const W = 1200;
      const H = 1560;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // Fondo pergamino antiguo con viñeta cálida
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#fcf6e8');
      bg.addColorStop(0.5, '#f6e9ce');
      bg.addColorStop(1, '#ecd9b4');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const glow = ctx.createRadialGradient(W / 2, H * 0.35, 60, W / 2, H * 0.45, 760);
      glow.addColorStop(0, 'rgba(255, 250, 232, 0.55)');
      glow.addColorStop(1, 'rgba(130, 88, 42, 0.14)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Marco exterior dorado y marco interior doble
      ctx.strokeStyle = '#b98834';
      ctx.lineWidth = 10;
      ctx.strokeRect(48, 48, W - 96, H - 96);
      ctx.strokeStyle = '#d4a652';
      ctx.lineWidth = 3;
      ctx.strokeRect(70, 70, W - 140, H - 140);

      // Esquinas ornamentales
      const corners = [
        [70, 70, 1, 1],
        [W - 70, 70, -1, 1],
        [70, H - 70, 1, -1],
        [W - 70, H - 70, -1, -1]
      ];
      ctx.strokeStyle = '#8c2132';
      ctx.lineWidth = 4;
      corners.forEach(([cx, cy, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(cx + dx * 46, cy + dy * 14);
        ctx.lineTo(cx + dx * 14, cy + dy * 14);
        ctx.lineTo(cx + dx * 14, cy + dy * 46);
        ctx.stroke();
      });

      // Encabezado
      ctx.textAlign = 'center';
      ctx.fillStyle = '#9c6e26';
      ctx.font = '600 24px Georgia, serif';
      ctx.fillText('✦   NUESTRA NAVIDAD 2026   ✦', W / 2, 165);

      ctx.fillStyle = '#8c2132';
      ctx.font = 'bold 54px Georgia, serif';
      ctx.fillText('CÁPSULA DEL TIEMPO', W / 2, 260);

      ctx.fillStyle = '#1f4a36';
      ctx.font = 'italic bold 64px Georgia, serif';
      ctx.fillText('K & J', W / 2, 350);

      // Línea ornamental
      ctx.strokeStyle = '#c8963c';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(240, 396);
      ctx.lineTo(W - 240, 396);
      ctx.stroke();

      // Campos del certificado
      const rows = [
        ['Fecha de creación:', '17 de diciembre de 2026.'],
        ['Contenido:', 'cinco pedacitos de nuestra historia.'],
        ['Propietarios:', 'Karina y Jorge.'],
        ['Fecha de reapertura:', 'alguna Navidad del futuro.'],
        ['Estado:', 'guardada con mucho cariño.']
      ];

      ctx.textAlign = 'left';
      let y = 496;
      rows.forEach(([label, val]) => {
        ctx.fillStyle = '#1f4a36';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText(label, 140, y);
        ctx.fillStyle = '#3a2518';
        ctx.font = '34px Georgia, serif';
        ctx.fillText(val, 140, y + 48);
        y += 130;
      });

      // Sello dorado de cera K & J
      const sealY = 1230;
      ctx.beginPath();
      ctx.arc(W / 2, sealY, 84, 0, Math.PI * 2);
      const sealGrad = ctx.createRadialGradient(W / 2 - 20, sealY - 20, 12, W / 2, sealY, 84);
      sealGrad.addColorStop(0, '#fbe6ad');
      sealGrad.addColorStop(0.65, '#dfa944');
      sealGrad.addColorStop(1, '#a9741e');
      ctx.fillStyle = sealGrad;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#fff5d4';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(W / 2, sealY, 66, 0, Math.PI * 2);
      ctx.setLineDash([7, 6]);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#6c4210';
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#4f2c0b';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.fillText('K & J', W / 2, sealY + 4);
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('17 · 12 · 2026', W / 2, sealY + 34);

      // Frase principal al pie
      ctx.fillStyle = '#8c2132';
      ctx.font = 'italic bold 42px Georgia, serif';
      ctx.fillText('Yo quiero un mundo contigo.', W / 2, 1412);

      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = 'Nuestra-capsula-del-tiempo-KyJ-2026.png';
      document.body.append(link);
      link.click();
      link.remove();

      if (downloadStatusEl) {
        downloadStatusEl.textContent = 'Certificado guardado: Nuestra-capsula-del-tiempo-KyJ-2026.png';
        downloadStatusEl.hidden = false;
      }
    } catch (_) {
      if (downloadStatusEl) {
        downloadStatusEl.textContent = 'No se pudo generar el certificado en este navegador.';
        downloadStatusEl.hidden = false;
      }
    }
  }

  // ---------------- Eventos ----------------
  if (openCapsuleBtn) openCapsuleBtn.addEventListener('click', onOpenCapsuleClick);
  objBtns.forEach(btn => btn.addEventListener('click', onObjClick));
  if (saveMemoryBtn) saveMemoryBtn.addEventListener('click', onSaveMemoryClick);
  if (sealCapsuleBtn) sealCapsuleBtn.addEventListener('click', onSealCapsuleClick);
  if (downloadCertBtn) downloadCertBtn.addEventListener('click', downloadCertificatePng);
  if (reopenCapsuleBtn) reopenCapsuleBtn.addEventListener('click', onReopenCapsuleClick);

  // Restauración inicial según persistencia local
  updateProgressUI();
  if (state.sealed) {
    showScene('sealed');
  } else if (state.capsuleOpened) {
    showScene('open');
    if (trayView) trayView.hidden = false;
    if (letterView) letterView.hidden = true;
  } else {
    showScene('closed');
  }

  const cleanup = () => {
    clearAllTimers();
    busy = false;
    lastTriggerBtn = null;
    if (openCapsuleBtn) openCapsuleBtn.removeEventListener('click', onOpenCapsuleClick);
    objBtns.forEach(btn => btn.removeEventListener('click', onObjClick));
    if (saveMemoryBtn) saveMemoryBtn.removeEventListener('click', onSaveMemoryClick);
    if (sealCapsuleBtn) sealCapsuleBtn.removeEventListener('click', onSealCapsuleClick);
    if (downloadCertBtn) downloadCertBtn.removeEventListener('click', downloadCertificatePng);
    if (reopenCapsuleBtn) reopenCapsuleBtn.removeEventListener('click', onReopenCapsuleClick);
  };

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
