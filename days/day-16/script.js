// ==========================================================================
// DAY-16/SCRIPT.JS — "Nuestro arbolito de Navidad"
// Decoración libre con Pointer Events, 10 adornos con mensajes escondidos,
// luces, estrella principal, regalo especial, localStorage y exportación PNG
// ==========================================================================

const STORAGE_KEY = 'nuestra-navidad-2026-day-16-v1';
const SVG_NS = 'http://www.w3.org/2000/svg';
const VIEW_W = 420;
const VIEW_H = 460;
const TREE_CX = 205;
const TREE_MIN_Y = 82;
const TREE_MAX_Y = 340;
const MIN_ORNAMENTS_FOR_LIGHTS = 8;

const ORNAMENTS = [
  {
    type: 'red-ball',
    name: 'Esfera roja',
    shortName: 'Roja',
    message: 'Qué bonito es poder compartir esta Navidad contigo.',
    markup: `
      <rect x="-3" y="-13" width="6" height="4" rx="1" fill="#e8c167"/>
      <circle cx="0" cy="0" r="10.5" fill="#c72c3b" stroke="#851923" stroke-width="1"/>
      <circle cx="-3.5" cy="-3.5" r="2.6" fill="rgba(255,255,255,0.45)"/>`
  },
  {
    type: 'gold-ball',
    name: 'Esfera dorada',
    shortName: 'Dorada',
    message: 'Por todos los momentos bonitos que hemos compartido.',
    markup: `
      <rect x="-3" y="-13" width="6" height="4" rx="1" fill="#b98324"/>
      <circle cx="0" cy="0" r="10.5" fill="#ebc05e" stroke="#a6741e" stroke-width="1"/>
      <circle cx="-3.5" cy="-3.5" r="2.8" fill="rgba(255,252,235,0.58)"/>`
  },
  {
    type: 'white-ball',
    name: 'Esfera blanca',
    shortName: 'Blanca',
    message: 'Deseo que siempre encuentres tranquilidad y muchos motivos para sonreír.',
    markup: `
      <rect x="-3" y="-13" width="6" height="4" rx="1" fill="#d9ad4e"/>
      <circle cx="0" cy="0" r="10.5" fill="#fff8ea" stroke="#cbb896" stroke-width="1"/>
      <path d="M-9 1 Q0 5 9 1" fill="none" stroke="#d9ad4e" stroke-width="1.5"/>
      <circle cx="-3.5" cy="-3.5" r="2.4" fill="#ffffff"/>`
  },
  {
    type: 'red-bow',
    name: 'Lazo rojo',
    shortName: 'Lazo',
    message: 'Qué bonita coincidencia haber vuelto a encontrarnos después de tantos años.',
    markup: `
      <path d="M-2 0 C-12 -10 -14 4 -3 3 Z" fill="#c72b3a" stroke="#f0cc80" stroke-width="0.9"/>
      <path d="M2 0 C12 -10 14 4 3 3 Z" fill="#c72b3a" stroke="#f0cc80" stroke-width="0.9"/>
      <path d="M-2 2 L-8 12 L-3 10 L0 3 Z" fill="#9f1e2c"/>
      <path d="M2 2 L8 12 L3 10 L0 3 Z" fill="#9f1e2c"/>
      <circle cx="0" cy="1" r="3.4" fill="#df3d4e" stroke="#f0cc80" stroke-width="0.8"/>`
  },
  {
    type: 'bell',
    name: 'Campanita',
    shortName: 'Campana',
    message: 'Espero que nunca nos falten cositas que contarnos.',
    markup: `
      <path d="M0 -11 C-6 -11 -9 -4 -10 5 L-12 8 L12 8 L10 5 C9 -4 6 -11 0 -11 Z" fill="#f0c457" stroke="#9e6d1c" stroke-width="1.1"/>
      <circle cx="0" cy="10" r="2.6" fill="#c98e26"/>
      <circle cx="0" cy="-11" r="2.5" fill="#c72b3a"/>`
  },
  {
    type: 'candy-cane',
    name: 'Bastoncito de caramelo',
    shortName: 'Bastón',
    message: 'Un detallito dulce para la chica más linda, jjjjj.',
    markup: `
      <path d="M-5 -4 A5.5 5.5 0 0 1 6 -4 L6 11" fill="none" stroke="#fff8ee" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M-5 -4 A5.5 5.5 0 0 1 6 -4 L6 11" fill="none" stroke="#c92939" stroke-width="4.6" stroke-dasharray="3.5 3.5" stroke-linecap="round"/>`
  },
  {
    type: 'snowflake',
    name: 'Copito de nieve',
    shortName: 'Copito',
    message: 'Me encanta esa forma tan tuya de ser.',
    markup: `
      <g stroke="#eef7ff" stroke-width="1.8" stroke-linecap="round">
        <line x1="0" y1="-11" x2="0" y2="11"/>
        <line x1="-10" y1="-5.5" x2="10" y2="5.5"/>
        <line x1="-10" y1="5.5" x2="10" y2="-5.5"/>
      </g>
      <circle cx="0" cy="0" r="2.6" fill="#ffffff"/>`
  },
  {
    type: 'snowman',
    name: 'Muñeco de nieve',
    shortName: 'Muñeco',
    message: 'Espero que esta Navidad esté llena de momentos que te hagan feliz.',
    markup: `
      <circle cx="0" cy="5.5" r="7" fill="#fffdf8" stroke="#c5d4e2" stroke-width="1"/>
      <circle cx="0" cy="-4.5" r="5" fill="#fffdf8" stroke="#c5d4e2" stroke-width="1"/>
      <rect x="-5.5" y="-11.5" width="11" height="2" rx="1" fill="#2c2422"/>
      <rect x="-3.5" y="-16" width="7" height="5" rx="1" fill="#2c2422"/>
      <rect x="-4.5" y="-0.5" width="9" height="2.4" rx="1" fill="#c72b3a"/>
      <circle cx="-1.8" cy="-5.2" r="0.9" fill="#2b2220"/>
      <circle cx="1.8" cy="-5.2" r="0.9" fill="#2b2220"/>
      <polygon points="0,-4 4.5,-3 0,-2.2" fill="#e67c2e"/>`
  },
  {
    type: 'mini-star',
    name: 'Estrella pequeña',
    shortName: 'Estrella',
    message: 'Por todos esos sueños que tienes y que espero verte cumplir.',
    markup: `
      <path d="M0 -11 L3.2 -3.6 L11 -2.5 L5 3 L6.6 11 L0 7 L-6.6 11 L-5 3 L-11 -2.5 L-3.2 -3.6 Z" fill="#f7cf61" stroke="#b37f20" stroke-width="1.1" stroke-linejoin="round"/>`
  },
  {
    type: 'kj-ball',
    name: 'Esfera K y J',
    shortName: 'K y J',
    message: 'Dos iniciales que, después de tantos añitos, siguen teniendo un significado muy especial para mí. <3',
    markup: `
      <rect x="-3" y="-13" width="6" height="4" rx="1" fill="#f0c663"/>
      <circle cx="0" cy="0" r="11" fill="#991e2e" stroke="#f0c663" stroke-width="1.6"/>
      <text x="0" y="3.2" text-anchor="middle" fill="#fff6df" font-size="7.2" font-weight="700" font-family="Georgia, serif">K&amp;J</text>`
  }
];

const ORNAMENT_MAP = Object.fromEntries(ORNAMENTS.map(o => [o.type, o]));

const STAR_STORY = {
  badge: '✦ Estrella principal colocada ✦',
  title: 'Nuestro arbolito de Navidad',
  paragraphs: [
    'Y listo, mi Karina. Ya tenemos nuestro arbolito de Navidad.',
    'Espero que algún día podamos decorar uno de verdad, mientras escuchamos villancicos y conversamos de cualquier cosita.',
    'Por ahora, quería regalarte este pequeño arbolito y compartir contigo un poquito de esa ilusión que te hace sentir la Navidad.',
    'Espero que tengas un día muy lindo, mi amor.',
    'Te quiero muchísimo. <3'
  ]
};

const GIFT_STORY = {
  badge: '🎁 Para: Karina.',
  title: 'Un pequeño regalito navideño',
  paragraphs: [
    'Un pequeño regalito para una personita muy especial.',
    'Espero que nunca pierdas esa ilusión tan bonita que tienes por la Navidad.',
    'Me gusta mucho verte disfrutar de las cositas que te hacen feliz, y espero que este pequeño detalle haya conseguido sacarte una sonrisita.',
    'Con mucho cariño,',
    'Jorge. <3'
  ]
};

function treeHalfWidthAt(y) {
  const t = Math.max(0, Math.min(1, (y - TREE_MIN_Y) / (TREE_MAX_Y - TREE_MIN_Y)));
  return 16 + t * 92;
}

function isInsideTree(x, y) {
  if (y < TREE_MIN_Y || y > TREE_MAX_Y) return false;
  return Math.abs(x - TREE_CX) <= treeHalfWidthAt(y);
}

function clampToTree(x, y) {
  const cy = Math.max(TREE_MIN_Y + 4, Math.min(TREE_MAX_Y - 4, y));
  const hw = treeHalfWidthAt(cy) - 8;
  const cx = Math.max(TREE_CX - hw, Math.min(TREE_CX + hw, x));
  return { x: cx, y: cy };
}

function createDefaultState() {
  return {
    ornaments: [],
    lightsOn: false,
    lightsEverOn: false,
    snowOn: true,
    starPlaced: false,
    discoveredTypes: [],
    giftOpened: false
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const p = JSON.parse(raw);
    const ornaments = Array.isArray(p.ornaments)
      ? p.ornaments
          .filter(o => o && ORNAMENT_MAP[o.type] && Number.isFinite(o.nx) && Number.isFinite(o.ny))
          .map((o, idx) => ({
            id: typeof o.id === 'string' ? o.id : 'orn-' + idx + '-' + Date.now(),
            type: o.type,
            nx: Math.max(0.15, Math.min(0.85, o.nx)),
            ny: Math.max(0.17, Math.min(0.75, o.ny))
          }))
      : [];
    const discoveredTypes = Array.isArray(p.discoveredTypes)
      ? Array.from(new Set(p.discoveredTypes.filter(t => Boolean(ORNAMENT_MAP[t]))))
      : [];
    return {
      ornaments,
      lightsOn: Boolean(p.lightsOn) && ornaments.length >= MIN_ORNAMENTS_FOR_LIGHTS,
      lightsEverOn: Boolean(p.lightsEverOn) || Boolean(p.lightsOn) || Boolean(p.starPlaced),
      snowOn: p.snowOn !== false,
      starPlaced: Boolean(p.starPlaced),
      discoveredTypes,
      giftOpened: Boolean(p.giftOpened)
    };
  } catch (_) {
    return createDefaultState();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      ornaments: state.ornaments,
      lightsOn: state.lightsOn,
      lightsEverOn: state.lightsEverOn,
      snowOn: state.snowOn,
      starPlaced: state.starPlaced,
      discoveredTypes: state.discoveredTypes,
      giftOpened: state.giftOpened
    }));
  } catch (_) {}
}

export function init({ container, modal, onCleanup }) {
  const welcomeEl = container.querySelector('[data-day16-welcome]');
  const startBtn = container.querySelector('[data-day16-start]');
  const workshopEl = container.querySelector('[data-day16-workshop]');

  const hintBar = container.querySelector('[data-day16-hint]');
  const roomFrame = container.querySelector('[data-day16-room-frame]');
  const svgEl = container.querySelector('[data-day16-svg]');
  const ornamentsLayer = container.querySelector('[data-day16-ornaments-layer]');
  const starSlot = container.querySelector('[data-day16-star-slot]');
  const topStar = container.querySelector('[data-day16-top-star]');
  const specialGift = container.querySelector('[data-day16-special-gift]');

  const starPrompt = container.querySelector('[data-day16-star-prompt]');
  const placeStarBtn = container.querySelector('[data-day16-place-star]');
  const giftPrompt = container.querySelector('[data-day16-gift-prompt]');
  const openGiftBtn = container.querySelector('[data-day16-open-gift]');

  const toastEl = container.querySelector('[data-day16-toast]');
  const toastTitle = container.querySelector('[data-day16-toast-title]');
  const toastBody = container.querySelector('[data-day16-toast-body]');
  const toastClose = container.querySelector('[data-day16-toast-close]');

  const trayEl = container.querySelector('[data-day16-tray]');
  const countEl = container.querySelector('[data-day16-count]');
  const msgCountEl = container.querySelector('[data-day16-msg-count]');
  const placeKbdBtn = container.querySelector('[data-day16-place-kbd]');
  const openMessagesBtn = container.querySelector('[data-day16-open-messages]');

  const toggleLightsBtn = container.querySelector('[data-day16-toggle-lights]');
  const toggleSnowBtn = container.querySelector('[data-day16-toggle-snow]');
  const undoBtn = container.querySelector('[data-day16-undo]');
  const deleteBtn = container.querySelector('[data-day16-delete]');
  const exportBtn = container.querySelector('[data-day16-export]');
  const resetBtn = container.querySelector('[data-day16-reset]');
  const lightsNoteEl = container.querySelector('[data-day16-lights-note]');

  const confirmBar = container.querySelector('[data-day16-confirm]');
  const confirmYesBtn = container.querySelector('[data-day16-confirm-yes]');
  const confirmNoBtn = container.querySelector('[data-day16-confirm-no]');
  const statusNoteEl = container.querySelector('[data-day16-status]');

  const storyOverlay = container.querySelector('[data-day16-story]');
  const storyBadge = container.querySelector('[data-day16-story-badge]');
  const storyTitle = container.querySelector('[data-day16-story-title]');
  const storyBody = container.querySelector('[data-day16-story-body]');
  const storyCloseBtn = container.querySelector('[data-day16-story-close]');

  let state = loadState();
  let activeToolType = ORNAMENTS[0].type;
  let selectedOrnId = null;
  let draggingPlacedId = null;
  let dragFromTrayType = null;
  let dragStartPt = null;
  let movedDuringDrag = false;
  let lastPlacedId = null;
  const timers = new Set();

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

  function clientToSvg(clientX, clientY) {
    const rect = svgEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: TREE_CX, y: 210 };
    return {
      x: ((clientX - rect.left) / rect.width) * VIEW_W,
      y: ((clientY - rect.top) / rect.height) * VIEW_H
    };
  }

  // ---------------- Construcción de la cajita de 10 adornos ----------------
  function renderTray() {
    if (!trayEl) return;
    trayEl.innerHTML = '';
    ORNAMENTS.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day16-orn-btn' + (activeToolType === item.type ? ' is-selected' : '');
      btn.dataset.day16OrnType = item.type;
      btn.setAttribute('aria-pressed', String(activeToolType === item.type));
      btn.setAttribute('aria-label', item.name);
      btn.innerHTML =
        '<svg viewBox="-16 -16 32 32" aria-hidden="true">' + item.markup + '</svg>' +
        '<span class="day16-orn-name">' + item.shortName + '</span>';

      btn.addEventListener('click', () => {
        activeToolType = item.type;
        selectedOrnId = null;
        renderTray();
        renderPlacedOrnaments();
        updateControls();
      });

      // Soporte de arrastrar desde la bandeja en escritorio (ratón)
      btn.addEventListener('pointerdown', ev => {
        if (ev.pointerType !== 'mouse') return;
        dragFromTrayType = item.type;
        dragStartPt = { x: ev.clientX, y: ev.clientY };
        movedDuringDrag = false;
      });

      trayEl.append(btn);
    });
  }

  // ---------------- Render de adornos colocados ----------------
  function renderPlacedOrnaments() {
    if (!ornamentsLayer) return;
    ornamentsLayer.innerHTML = '';

    state.ornaments.forEach(orn => {
      const def = ORNAMENT_MAP[orn.type];
      if (!def) return;
      const x = orn.nx * VIEW_W;
      const y = orn.ny * VIEW_H;
      const isSelected = orn.id === selectedOrnId;
      const isFresh = orn.id === lastPlacedId;

      const outer = document.createElementNS(SVG_NS, 'g');
      outer.setAttribute('transform', 'translate(' + x.toFixed(1) + ', ' + y.toFixed(1) + ')');
      outer.setAttribute('class', 'day16-placed-orn' + (draggingPlacedId === orn.id ? ' is-dragging' : ''));
      outer.dataset.day16PlacedId = orn.id;

      const inner = document.createElementNS(SVG_NS, 'g');
      inner.setAttribute('class', 'day16-orn-glow' + (isFresh ? ' day16-orn-sway' : ''));
      inner.innerHTML = def.markup;
      outer.append(inner);

      if (isSelected) {
        const ring = document.createElementNS(SVG_NS, 'circle');
        ring.setAttribute('class', 'day16-orn-select-ring');
        ring.setAttribute('cx', '0');
        ring.setAttribute('cy', '0');
        ring.setAttribute('r', '15');
        outer.append(ring);
      }

      outer.addEventListener('pointerdown', ev => {
        ev.stopPropagation();
        selectedOrnId = orn.id;
        draggingPlacedId = orn.id;
        movedDuringDrag = false;
        dragStartPt = { x: ev.clientX, y: ev.clientY };
        renderPlacedOrnaments();
        updateControls();
      });

      ornamentsLayer.append(outer);
    });

    lastPlacedId = null;
  }

  // ---------------- Tarjetas de mensajes y dedicatorias ----------------
  function showToast(title, text) {
    if (!toastEl) return;
    if (toastTitle) toastTitle.textContent = title;
    if (toastBody) toastBody.textContent = text;
    toastEl.hidden = false;
  }

  function hideToast() {
    if (toastEl) toastEl.hidden = true;
  }

  function openStoryCard({ badge, title, paragraphs, listItems }) {
    if (!storyOverlay) return;
    if (storyBadge) storyBadge.textContent = badge;
    if (storyTitle) storyTitle.textContent = title;
    if (storyBody) {
      storyBody.innerHTML = '';
      if (Array.isArray(paragraphs)) {
        paragraphs.forEach(text => {
          const p = document.createElement('p');
          p.textContent = text;
          storyBody.append(p);
        });
      }
      if (Array.isArray(listItems)) {
        if (!listItems.length) {
          const p = document.createElement('p');
          p.textContent = 'Todavía no has colocado adornitos. Cada tipo de adorno guarda un pequeño mensaje.';
          storyBody.append(p);
        } else {
          const ul = document.createElement('ul');
          ul.className = 'day16-discovered-list';
          listItems.forEach(item => {
            const li = document.createElement('li');
            const st = document.createElement('strong');
            st.textContent = item.name;
            li.append(st, document.createTextNode(item.message));
            ul.append(li);
          });
          storyBody.append(ul);
        }
      }
    }
    storyOverlay.hidden = false;
    storyOverlay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (storyTitle) storyTitle.focus({ preventScroll: true });
  }

  function closeStoryCard() {
    if (storyOverlay) storyOverlay.hidden = true;
  }

  // ---------------- Actualización de estado visual y controles ----------------
  function updateControls() {
    const count = state.ornaments.length;
    const canLight = count >= MIN_ORNAMENTS_FOR_LIGHTS;

    if (hintBar) hintBar.hidden = count > 0;
    if (countEl) {
      countEl.textContent = count === 1 ? '1 adorno en el árbol' : count + ' adornos en el árbol';
    }
    if (msgCountEl) msgCountEl.textContent = String(state.discoveredTypes.length);

    if (roomFrame) {
      roomFrame.classList.toggle('is-lights-on', state.lightsOn);
      roomFrame.classList.toggle('is-snow-off', !state.snowOn);
    }

    if (toggleLightsBtn) {
      toggleLightsBtn.disabled = !canLight;
      toggleLightsBtn.textContent = state.lightsOn ? '💡 Apagar las lucecitas' : '💡 Encender las lucecitas';
      toggleLightsBtn.setAttribute('aria-pressed', String(state.lightsOn));
    }

    if (lightsNoteEl) {
      if (!canLight) {
        const left = MIN_ORNAMENTS_FOR_LIGHTS - count;
        lightsNoteEl.textContent = left === 1
          ? 'Coloca 1 adorno más para encender las lucecitas.'
          : 'Coloca ' + left + ' adornos más para encender las lucecitas.';
        lightsNoteEl.hidden = false;
      } else {
        lightsNoteEl.hidden = true;
      }
    }

    if (toggleSnowBtn) {
      toggleSnowBtn.textContent = state.snowOn ? '❄️ Nieve: Sí' : '❄️ Nieve: No';
      toggleSnowBtn.setAttribute('aria-pressed', String(state.snowOn));
    }

    if (undoBtn) undoBtn.disabled = count === 0;
    if (deleteBtn) deleteBtn.disabled = !selectedOrnId;

    // Estrella principal (desbloqueada tras encender las luces por primera vez)
    const starReady = state.lightsEverOn && !state.starPlaced;
    if (starSlot) starSlot.setAttribute('visibility', starReady ? 'visible' : 'hidden');
    if (starPrompt) starPrompt.hidden = !starReady;
    if (topStar) topStar.setAttribute('visibility', state.starPlaced ? 'visible' : 'hidden');

    // Regalo especial debajo del árbol (aparece tras colocar la estrella)
    if (specialGift) {
      specialGift.setAttribute('visibility', state.starPlaced ? 'visible' : 'hidden');
      specialGift.classList.toggle('is-opened', state.giftOpened);
    }
    if (giftPrompt) giftPrompt.hidden = !state.starPlaced;
  }

  // ---------------- Acciones de decoración ----------------
  function placeOrnamentAt(type, svgX, svgY) {
    const def = ORNAMENT_MAP[type];
    if (!def) return false;
    const clamped = clampToTree(svgX, svgY);
    const id = 'orn-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    state.ornaments.push({
      id,
      type,
      nx: clamped.x / VIEW_W,
      ny: clamped.y / VIEW_H
    });
    selectedOrnId = id;
    lastPlacedId = id;

    if (!state.discoveredTypes.includes(type)) {
      state.discoveredTypes.push(type);
      showToast(def.name, def.message);
    }

    saveState(state);
    renderPlacedOrnaments();
    updateControls();
    return true;
  }

  function placeNextOrnamentByKeyboard() {
    // Distribuye en un punto bonito dentro del árbol para accesibilidad por teclado
    const n = state.ornaments.length;
    const y = TREE_MIN_Y + 34 + ((n * 47) % (TREE_MAX_Y - TREE_MIN_Y - 56));
    const hw = treeHalfWidthAt(y) - 18;
    const spread = ((n % 5) - 2) / 2.2;
    const x = TREE_CX + spread * hw;
    placeOrnamentAt(activeToolType, x, y);
  }

  function placeMainStar() {
    if (!state.lightsEverOn || state.starPlaced) return;
    state.starPlaced = true;
    saveState(state);
    if (topStar) {
      topStar.classList.remove('is-just-placed');
      void topStar.offsetWidth;
      topStar.classList.add('is-just-placed');
    }
    updateControls();
    scheduleTimer(() => openStoryCard(STAR_STORY), 420);
  }

  function openSpecialGift() {
    if (!state.starPlaced) return;
    state.giftOpened = true;
    saveState(state);
    updateControls();
    scheduleTimer(() => openStoryCard(GIFT_STORY), 360);
  }

  function undoLastOrnament() {
    if (!state.ornaments.length) return;
    const removed = state.ornaments.pop();
    if (removed && removed.id === selectedOrnId) selectedOrnId = null;
    if (state.ornaments.length < MIN_ORNAMENTS_FOR_LIGHTS) {
      state.lightsOn = false;
    }
    saveState(state);
    renderPlacedOrnaments();
    updateControls();
  }

  function deleteSelectedOrnament() {
    if (!selectedOrnId) return;
    state.ornaments = state.ornaments.filter(o => o.id !== selectedOrnId);
    selectedOrnId = null;
    if (state.ornaments.length < MIN_ORNAMENTS_FOR_LIGHTS) {
      state.lightsOn = false;
    }
    saveState(state);
    renderPlacedOrnaments();
    updateControls();
  }

  function resetTree() {
    state = createDefaultState();
    selectedOrnId = null;
    hideToast();
    closeStoryCard();
    if (confirmBar) confirmBar.hidden = true;
    saveState(state);
    renderPlacedOrnaments();
    updateControls();
  }

  // ---------------- Exportación limpia de imagen PNG (sin controles UI) ----------------
  function exportTreeImage() {
    if (!svgEl) return;
    const clone = svgEl.cloneNode(true);
    clone.setAttribute('xmlns', SVG_NS);
    clone.setAttribute('viewBox', '0 0 420 502');
    clone.setAttribute('width', '840');
    clone.setAttribute('height', '1004');

    // Quitar aros de selección o ranura punteada
    clone.querySelectorAll('.day16-orn-select-ring').forEach(el => el.remove());
    const cloneSlot = clone.querySelector('[data-day16-star-slot]');
    if (cloneSlot) cloneSlot.remove();

    // Aplicar estilos inline de luces y nieve para que el PNG sea fiel al estado actual
    const cloneDim = clone.querySelector('.day16-room-dim');
    if (cloneDim) cloneDim.setAttribute('opacity', state.lightsOn ? '0.3' : '0');
    const cloneHalo = clone.querySelector('.day16-tree-halo');
    if (cloneHalo) cloneHalo.setAttribute('opacity', state.lightsOn ? '1' : '0');
    clone.querySelectorAll('.day16-bulb').forEach((b, i) => {
      if (state.lightsOn) {
        b.setAttribute('fill', i % 2 === 0 ? '#ffe394' : '#ffd06d');
        b.setAttribute('opacity', '1');
      } else {
        b.setAttribute('fill', 'rgba(210,198,174,0.32)');
        b.setAttribute('opacity', '0.4');
      }
    });
    const cloneSnow = clone.querySelector('[data-day16-snow-layer]');
    if (cloneSnow && !state.snowOn) cloneSnow.setAttribute('opacity', '0');

    // Inscripción inferior elegante: "Nuestra Navidad 2026 — K & J"
    const footerG = document.createElementNS(SVG_NS, 'g');
    footerG.innerHTML =
      '<rect x="0" y="460" width="420" height="42" fill="#182c22"/>' +
      '<line x1="0" y1="461" x2="420" y2="461" stroke="#d4a147" stroke-width="2"/>' +
      '<text x="210" y="486" text-anchor="middle" fill="#f7dca0" font-size="15" font-weight="700" font-family="Georgia, serif" letter-spacing="0.8">Nuestra Navidad 2026 — K &amp; J</text>';
    clone.append(footerG);

    const svgStr = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 840;
        canvas.height = 1004;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 840, 1004);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = 'nuestro-arbolito-navidad-2026.png';
        document.body.append(link);
        link.click();
        link.remove();
        if (statusNoteEl) {
          statusNoteEl.textContent = 'Imagen de nuestro arbolito guardada. ♡';
          statusNoteEl.hidden = false;
        }
      } catch (_) {
        if (statusNoteEl) {
          statusNoteEl.textContent = 'No se pudo generar la imagen en este navegador.';
          statusNoteEl.hidden = false;
        }
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      if (statusNoteEl) {
        statusNoteEl.textContent = 'No se pudo preparar la imagen en este momento.';
        statusNoteEl.hidden = false;
      }
    };
    img.src = url;
  }

  // ---------------- Eventos de puntero unificados (móvil + escritorio) ----------------
  function onSvgClick(ev) {
    if (movedDuringDrag) {
      movedDuringDrag = false;
      return;
    }
    const target = ev.target;
    if (target.closest && (target.closest('[data-day16-placed-id]') || target.closest('[data-day16-star-slot]') || target.closest('[data-day16-special-gift]'))) {
      return;
    }
    const pt = clientToSvg(ev.clientX, ev.clientY);
    if (isInsideTree(pt.x, pt.y)) {
      placeOrnamentAt(activeToolType, pt.x, pt.y);
    } else if (selectedOrnId) {
      selectedOrnId = null;
      renderPlacedOrnaments();
      updateControls();
    }
  }

  function onPointerMove(ev) {
    if (!draggingPlacedId && !dragFromTrayType) return;
    if (dragStartPt) {
      const dist = Math.hypot(ev.clientX - dragStartPt.x, ev.clientY - dragStartPt.y);
      if (dist > 5) movedDuringDrag = true;
    }
    if (draggingPlacedId && movedDuringDrag) {
      const orn = state.ornaments.find(o => o.id === draggingPlacedId);
      if (!orn) return;
      const pt = clientToSvg(ev.clientX, ev.clientY);
      const clamped = clampToTree(pt.x, pt.y);
      orn.nx = clamped.x / VIEW_W;
      orn.ny = clamped.y / VIEW_H;
      const node = ornamentsLayer.querySelector('[data-day16-placed-id="' + orn.id + '"]');
      if (node) {
        node.setAttribute('transform', 'translate(' + clamped.x.toFixed(1) + ', ' + clamped.y.toFixed(1) + ')');
      }
    }
  }

  function onPointerUp(ev) {
    if (draggingPlacedId) {
      const wasDragged = movedDuringDrag;
      draggingPlacedId = null;
      dragStartPt = null;
      if (wasDragged) {
        saveState(state);
        renderPlacedOrnaments();
        scheduleTimer(() => { movedDuringDrag = false; }, 30);
      }
    }
    if (dragFromTrayType) {
      const type = dragFromTrayType;
      const wasDragged = movedDuringDrag;
      dragFromTrayType = null;
      dragStartPt = null;
      if (wasDragged) {
        const pt = clientToSvg(ev.clientX, ev.clientY);
        if (isInsideTree(pt.x, pt.y)) {
          activeToolType = type;
          renderTray();
          placeOrnamentAt(type, pt.x, pt.y);
        }
        scheduleTimer(() => { movedDuringDrag = false; }, 30);
      }
    }
  }

  function onKeyDown(ev) {
    if (!workshopEl || workshopEl.hidden) return;
    if ((ev.key === 'Delete' || ev.key === 'Backspace') && selectedOrnId) {
      ev.preventDefault();
      deleteSelectedOrnament();
    }
  }

  // ---------------- Enlace de botones ----------------
  function onStartClick() {
    if (welcomeEl) welcomeEl.hidden = true;
    if (workshopEl) workshopEl.hidden = false;
    if (modal) modal.scrollTop = 0;
  }

  function onToggleLights() {
    if (state.ornaments.length < MIN_ORNAMENTS_FOR_LIGHTS) return;
    state.lightsOn = !state.lightsOn;
    if (state.lightsOn) state.lightsEverOn = true;
    saveState(state);
    updateControls();
  }

  function onToggleSnow() {
    state.snowOn = !state.snowOn;
    saveState(state);
    updateControls();
  }

  function onResetClick() {
    if (confirmBar) confirmBar.hidden = false;
  }

  function onConfirmNo() {
    if (confirmBar) confirmBar.hidden = true;
  }

  function onOpenMessages() {
    const items = state.discoveredTypes
      .map(t => ORNAMENT_MAP[t])
      .filter(Boolean);
    openStoryCard({
      badge: '✦ Mensajes descubiertos (' + items.length + '/10) ✦',
      title: 'Pequeños mensajitos del arbolito',
      listItems: items
    });
  }

  function onGiftKeyDown(ev) {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      openSpecialGift();
    }
  }

  if (startBtn) startBtn.addEventListener('click', onStartClick);
  if (svgEl) svgEl.addEventListener('click', onSvgClick);
  if (starSlot) starSlot.addEventListener('click', placeMainStar);
  if (placeStarBtn) placeStarBtn.addEventListener('click', placeMainStar);
  if (specialGift) {
    specialGift.addEventListener('click', openSpecialGift);
    specialGift.addEventListener('keydown', onGiftKeyDown);
  }
  if (openGiftBtn) openGiftBtn.addEventListener('click', openSpecialGift);
  if (toastClose) toastClose.addEventListener('click', hideToast);
  if (placeKbdBtn) placeKbdBtn.addEventListener('click', placeNextOrnamentByKeyboard);
  if (openMessagesBtn) openMessagesBtn.addEventListener('click', onOpenMessages);
  if (toggleLightsBtn) toggleLightsBtn.addEventListener('click', onToggleLights);
  if (toggleSnowBtn) toggleSnowBtn.addEventListener('click', onToggleSnow);
  if (undoBtn) undoBtn.addEventListener('click', undoLastOrnament);
  if (deleteBtn) deleteBtn.addEventListener('click', deleteSelectedOrnament);
  if (exportBtn) exportBtn.addEventListener('click', exportTreeImage);
  if (resetBtn) resetBtn.addEventListener('click', onResetClick);
  if (confirmYesBtn) confirmYesBtn.addEventListener('click', resetTree);
  if (confirmNoBtn) confirmNoBtn.addEventListener('click', onConfirmNo);
  if (storyCloseBtn) storyCloseBtn.addEventListener('click', closeStoryCard);

  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);

  renderTray();
  renderPlacedOrnaments();
  updateControls();

  // Si ya había decorado su arbolito antes, permitir ir directo o ver la bienvenida
  if (state.ornaments.length > 0 && welcomeEl && workshopEl) {
    welcomeEl.hidden = true;
    workshopEl.hidden = false;
  }

  const cleanup = () => {
    clearAllTimers();
    if (startBtn) startBtn.removeEventListener('click', onStartClick);
    if (svgEl) svgEl.removeEventListener('click', onSvgClick);
    if (starSlot) starSlot.removeEventListener('click', placeMainStar);
    if (placeStarBtn) placeStarBtn.removeEventListener('click', placeMainStar);
    if (specialGift) {
      specialGift.removeEventListener('click', openSpecialGift);
      specialGift.removeEventListener('keydown', onGiftKeyDown);
    }
    if (openGiftBtn) openGiftBtn.removeEventListener('click', openSpecialGift);
    if (toastClose) toastClose.removeEventListener('click', hideToast);
    if (placeKbdBtn) placeKbdBtn.removeEventListener('click', placeNextOrnamentByKeyboard);
    if (openMessagesBtn) openMessagesBtn.removeEventListener('click', onOpenMessages);
    if (toggleLightsBtn) toggleLightsBtn.removeEventListener('click', onToggleLights);
    if (toggleSnowBtn) toggleSnowBtn.removeEventListener('click', onToggleSnow);
    if (undoBtn) undoBtn.removeEventListener('click', undoLastOrnament);
    if (deleteBtn) deleteBtn.removeEventListener('click', deleteSelectedOrnament);
    if (exportBtn) exportBtn.removeEventListener('click', exportTreeImage);
    if (resetBtn) resetBtn.removeEventListener('click', onResetClick);
    if (confirmYesBtn) confirmYesBtn.removeEventListener('click', resetTree);
    if (confirmNoBtn) confirmNoBtn.removeEventListener('click', onConfirmNo);
    if (storyCloseBtn) storyCloseBtn.removeEventListener('click', closeStoryCard);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('keydown', onKeyDown);
  };

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
