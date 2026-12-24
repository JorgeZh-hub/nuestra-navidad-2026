// ==========================================================================
// SURPRISES.JS — Registro central, carga diferida y aislamiento por día
// ==========================================================================

/**
 * Registro central de sorpresas implementadas.
 * Para agregar un nuevo día (ej. día 4):
 *   1. Crear days/day-04/content.html (y opcionalmente style.css y/o script.js).
 *   2. Registrar la entrada correspondiente en SURPRISES.
 *
 * Cada módulo script.js opcional debe exportar:
 *   export function init({ container, modal, day, onCleanup }) { ... }
 * y puede devolver una función de limpieza o registrar callbacks vía onCleanup(fn).
 */
export const SURPRISES = {
  1: {
    id: 'day-01',
    title: 'El comienzo de nuestra Navidad',
    theme: '',
    html: 'days/day-01/content.html'
  },
  2: {
    id: 'day-02',
    title: 'Donde comenzó nuestra historia',
    theme: 'modal--day-02',
    html: 'days/day-02/content.html',
    css: 'days/day-02/style.css'
  },
  3: {
    id: 'day-03',
    title: 'El día que el destino volvió a cruzarnos',
    theme: 'modal--day-03',
    html: 'days/day-03/content.html',
    css: 'days/day-03/style.css',
    script: 'days/day-03/script.js'
  },
  4: {
    id: 'day-04',
    title: 'Te buscaba entre la gente',
    theme: 'modal--day-04',
    html: 'days/day-04/content.html',
    css: 'days/day-04/style.css',
    script: 'days/day-04/script.js'
  },
  5: {
    id: 'day-05',
    title: 'Estoy orgulloso de ti, mi doctorita',
    theme: 'modal--day-05',
    html: 'days/day-05/content.html',
    css: 'days/day-05/style.css',
    script: 'days/day-05/script.js'
  },
  6: {
    id: 'day-06',
    title: 'No me doy por vencido',
    theme: 'modal--day-06',
    html: 'days/day-06/content.html',
    css: 'days/day-06/style.css',
    script: 'days/day-06/script.js'
  },
  7: {
    id: 'day-07',
    title: 'Cuando el amor venció al miedo',
    theme: 'modal--day-07',
    html: 'days/day-07/content.html',
    css: 'days/day-07/style.css',
    script: 'days/day-07/script.js'
  },
  8: {
    id: 'day-08',
    title: '¿Tenemos una cita, mi amor?',
    theme: 'modal--day-08',
    html: 'days/day-08/content.html',
    css: 'days/day-08/style.css',
    script: 'days/day-08/script.js'
  },
  9: {
    id: 'day-09',
    title: 'Cuatro fotitos, tantos recuerdos',
    theme: 'modal--day-09',
    html: 'days/day-09/content.html',
    css: 'days/day-09/style.css',
    script: 'days/day-09/script.js'
  },
  10: {
    id: 'day-10',
    title: 'Si supieras cuánto me gustas...',
    theme: 'modal--day-10',
    html: 'days/day-10/content.html',
    css: 'days/day-10/style.css',
    script: 'days/day-10/script.js'
  },
  11: {
    id: 'day-11',
    title: 'Un pedacito de mí para cuando esté lejitos',
    theme: 'modal--day-11',
    html: 'days/day-11/content.html',
    css: 'days/day-11/style.css',
    script: 'days/day-11/script.js'
  },
  12: {
    id: 'day-12',
    title: '¿Cuánto conoces a tu novio?',
    theme: 'modal--day-12',
    html: 'days/day-12/content.html',
    css: 'days/day-12/style.css',
    script: 'days/day-12/script.js'
  },
  13: {
    id: 'day-13',
    title: 'Más que ayer, pero menos que mañana',
    theme: 'modal--day-13',
    html: 'days/day-13/content.html',
    css: 'days/day-13/style.css',
    script: 'days/day-13/script.js'
  },
  14: {
    id: 'day-14',
    title: 'K · A · R · I · N · A',
    theme: 'modal--day-14',
    html: 'days/day-14/content.html',
    css: 'days/day-14/style.css',
    script: 'days/day-14/script.js'
  },
  15: {
    id: 'day-15',
    title: '10 cositas que me encantan de ti',
    theme: 'modal--day-15',
    html: 'days/day-15/content.html',
    css: 'days/day-15/style.css',
    script: 'days/day-15/script.js'
  },
  16: {
    id: 'day-16',
    title: 'Nuestro arbolito de Navidad',
    theme: 'modal--day-16',
    html: 'days/day-16/content.html',
    css: 'days/day-16/style.css',
    script: 'days/day-16/script.js'
  },
  17: {
    id: 'day-17',
    title: 'Nuestra pequeña cápsula del tiempo',
    theme: 'modal--day-17',
    html: 'days/day-17/content.html',
    css: 'days/day-17/style.css',
    script: 'days/day-17/script.js'
  },
  18: {
    id: 'day-18',
    title: 'A unas horitas de nuestros tres meses',
    theme: 'modal--day-18',
    html: 'days/day-18/content.html',
    css: 'days/day-18/style.css',
    script: 'days/day-18/script.js'
  },
  19: {
    id: 'day-19',
    title: 'Tres meses siendo tu novio',
    theme: 'modal--day-19',
    html: 'days/day-19/content.html',
    css: 'days/day-19/style.css',
    script: 'days/day-19/script.js'
  },
  20: {
    id: 'day-20',
    title: '?',
    theme: 'modal--day-20',
    html: 'days/day-20/content.html',
    css: 'days/day-20/style.css',
    script: 'days/day-20/script.js'
  },
  21: {
    id: 'day-21',
    title: 'Cuatro deseos para tu Navidad',
    theme: 'modal--day-21',
    html: 'days/day-21/content.html',
    css: 'days/day-21/style.css',
    script: 'days/day-21/script.js'
  },
  22: {
    id: 'day-22',
    title: 'Nuestra pequeña pastelería navideña',
    theme: 'modal--day-22',
    html: 'days/day-22/content.html',
    css: 'days/day-22/style.css',
    script: 'days/day-22/script.js'
  },
  23: {
    id: 'day-23',
    title: 'Mi cartita a Papá Noel',
    theme: 'modal--day-23',
    html: 'days/day-23/content.html',
    css: 'days/day-23/style.css',
    script: 'days/day-23/script.js'
  },
  24: {
    id: 'day-24',
    title: 'Nuestra primera Navidad',
    theme: 'modal--day-24',
    html: 'days/day-24/content.html',
    css: 'days/day-24/style.css',
    script: 'days/day-24/script.js'
  }
};

export const SURPRISE_STATES = {
  LOCKED: 'locked',
  AVAILABLE: 'available',
  PENDING: 'pending'
};

export function getSurpriseState(day, isUnlocked) {
  if (!isUnlocked) return SURPRISE_STATES.LOCKED;
  return SURPRISES[day] ? SURPRISE_STATES.AVAILABLE : SURPRISE_STATES.PENDING;
}

function resolveProjectUrl(relativePath) {
  return new URL('../' + relativePath, import.meta.url).href;
}

const htmlCache = new Map();
const cssLinks = new Map();

function disableAllDayStyles() {
  cssLinks.forEach(link => { link.disabled = true; });
}

function activateDayStyle(id, cssPath) {
  disableAllDayStyles();
  if (!cssPath) return Promise.resolve();

  const existing = cssLinks.get(id);
  if (existing) {
    existing.disabled = false;
    return Promise.resolve();
  }

  return new Promise(resolve => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = resolveProjectUrl(cssPath);
    link.dataset.dayStyle = id;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.append(link);
    cssLinks.set(id, link);
  });
}

async function fetchDayHtml(htmlPath) {
  const url = resolveProjectUrl(htmlPath);
  if (htmlCache.has(url)) return htmlCache.get(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status + ' al cargar ' + htmlPath);
  const text = await res.text();
  htmlCache.set(url, text);
  return text;
}

function stopEmbeddedMedia(container) {
  container.querySelectorAll('audio, video').forEach(media => {
    try {
      media.pause();
      media.currentTime = 0;
    } catch (_) {}
  });
  container.querySelectorAll('iframe').forEach(frame => {
    frame.src = 'about:blank';
  });
}

export function createSurpriseController() {
  const modal = document.getElementById('modal');
  const modalClassic = document.getElementById('modal-classic');
  const modalCustom = document.getElementById('modal-custom');
  const iconEl = document.getElementById('icon');
  const titleEl = document.getElementById('title');
  const messageEl = document.getElementById('message');
  const closeBtn = document.getElementById('close');

  let cleanups = [];
  let activeRequestId = 0;

  function registerCleanup(fn) {
    if (typeof fn === 'function') cleanups.push(fn);
  }

  function cleanupActiveSurprise() {
    activeRequestId++;
    const fns = cleanups.splice(0, cleanups.length);
    fns.forEach(fn => {
      try { fn(); } catch (_) {}
    });
    stopEmbeddedMedia(modalCustom);
    disableAllDayStyles();
    modal.className = '';
    modalCustom.innerHTML = '';
    modalCustom.hidden = true;
    modalClassic.hidden = false;
  }

  function showClassicMessage(title, message, icon) {
    cleanupActiveSurprise();
    iconEl.textContent = icon;
    titleEl.textContent = title;
    messageEl.textContent = message;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }

  async function openDay(day, { isUnlocked }) {
    const state = getSurpriseState(day, isUnlocked);

    if (state === SURPRISE_STATES.LOCKED) {
      showClassicMessage(
        'Todavía no, mi amor',
        'Esta sorpresa se abre el ' + day + ' de diciembre. ♡',
        '🎁'
      );
      return;
    }

    if (state === SURPRISE_STATES.PENDING) {
      showClassicMessage(
        'Una sorpresa en camino',
        'Estoy preparando algo especial para ti. ♡',
        '💌'
      );
      return;
    }

    const entry = SURPRISES[day];
    cleanupActiveSurprise();
    const requestId = activeRequestId;

    modalClassic.hidden = true;
    modalCustom.hidden = false;
    modalCustom.innerHTML = '<p class="surprise-loading">Abriendo tu sorpresa... ♡</p>';
    if (!modal.open) modal.showModal();

    try {
      const [html] = await Promise.all([
        fetchDayHtml(entry.html),
        activateDayStyle(entry.id, entry.css)
      ]);

      if (requestId !== activeRequestId) return;

      if (entry.theme) modal.classList.add(entry.theme);
      modalCustom.innerHTML = html;
      modal.scrollTop = 0;

      if (entry.script) {
        const mod = await import(resolveProjectUrl(entry.script));
        if (requestId !== activeRequestId) return;
        if (typeof mod.init === 'function') {
          const maybeCleanup = mod.init({
            container: modalCustom,
            modal,
            day,
            onCleanup: registerCleanup
          });
          registerCleanup(maybeCleanup);
        }
      }
    } catch (_) {
      if (requestId !== activeRequestId) return;
      showClassicMessage(
        'No se pudo abrir esta sorpresa',
        'Intenta recargar la página o abrirla desde un servidor local. ♡',
        '💌'
      );
    }
  }

  closeBtn.onclick = () => modal.close();

  modal.addEventListener('close', () => {
    if (!modal.open) cleanupActiveSurprise();
  });

  modal.addEventListener('click', e => {
    if (e.clientX === 0 && e.clientY === 0) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
      modal.close();
    }
  });

  return {
    openDay,
    closeModal: () => { if (modal.open) modal.close(); }
  };
}
