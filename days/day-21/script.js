// ==========================================================================
// DAY-21/SCRIPT.JS — "Cuatro deseos para tu Navidad"
// Contrato: export function init({ container, modal, day, onCleanup })
// Persistencia local: nuestra_navidad_2026_day21_candles
// ==========================================================================

export const STORAGE_KEY = 'nuestra_navidad_2026_day21_candles';

const WISHES = {
  1: {
    label: 'Alegría',
    theme: 'wine',
    paragraphs: [
      'Que nunca te falten motivos para sonreír, mi amor.',
      'Me gusta mucho verte feliz y espero que esta semanita esté llena de momentos bonitos para ti.'
    ]
  },
  2: {
    label: 'Tranquilidad',
    theme: 'sage',
    paragraphs: [
      'Que puedas descansar un poquito y disfrutar de estas fechas sin tantas preocupaciones.',
      'Sé lo responsable que eres, amor, pero también mereces tener un ratito para ti y disfrutar de las cosas que te gustan.'
    ]
  },
  3: {
    label: 'Sueños',
    theme: 'lavender',
    paragraphs: [
      'Que cada esfuerzo que haces te acerque un poquito más a todo lo que quieres conseguir.',
      'Admiro mucho lo dedicada que eres y espero poder seguir viendo cómo cumples todas esas metas que tienes, mi reina.'
    ]
  },
  4: {
    label: 'Amor',
    theme: 'gold',
    paragraphs: [
      'Que podamos seguir compartiendo muchos momentos bonitos, conociéndonos y aprendiendo juntos.',
      'Que nunca nos falten las ganas de conversar, comprendernos y hacernos bien el uno al otro.',
      'Te amo, mi preciosa. <3'
    ]
  }
};

function readLitCandles() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter(id => WISHES[id]).map(String));
  } catch (_) {
    return new Set();
  }
}

function saveLitCandles(litSet) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(litSet)));
  } catch (_) {
    // localStorage puede no estar disponible en navegación privada estricta
  }
}

function clearLitCandles() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (_) {}
}

export function init({ container, modal, onCleanup }) {
  const root = container.querySelector('.day-21');
  if (!root) return;

  const introEl = root.querySelector('[data-day21-intro]');
  const sceneEl = root.querySelector('[data-day21-scene]');
  const startBtn = root.querySelector('[data-day21-start]');
  const candleBtns = Array.from(root.querySelectorAll('[data-day21-candle]'));
  const hintEl = root.querySelector('[data-day21-hint]');
  const wishPanel = root.querySelector('[data-day21-wish-panel]');
  const wishTagEl = root.querySelector('[data-day21-wish-tag]');
  const wishBodyEl = root.querySelector('[data-day21-wish-body]');
  const resetBtn = root.querySelector('[data-day21-reset]');

  const litSet = readLitCandles();
  const listeners = [];
  let selectedId = null;

  function addListener(target, event, handler) {
    if (!target) return;
    target.addEventListener(event, handler);
    listeners.push({ target, event, handler });
  }

  function renderWish(id) {
    const wish = WISHES[id];
    if (!wish || !wishPanel || !wishTagEl || !wishBodyEl) return;
    selectedId = String(id);
    wishPanel.dataset.wishTheme = wish.theme;
    wishTagEl.textContent = wish.label;
    wishBodyEl.innerHTML = '';
    wish.paragraphs.forEach(text => {
      const p = document.createElement('p');
      p.textContent = text;
      wishBodyEl.appendChild(p);
    });
    wishPanel.hidden = false;

    candleBtns.forEach(btn => {
      btn.classList.toggle('is-selected', btn.dataset.day21Candle === selectedId);
    });
  }

  function syncRoomState() {
    const count = litSet.size;
    root.dataset.litCount = String(count);

    candleBtns.forEach(btn => {
      const id = btn.dataset.day21Candle;
      const isLit = litSet.has(id);
      btn.classList.toggle('is-lit', isLit);
      btn.setAttribute('aria-pressed', String(isLit));
    });

    if (hintEl) {
      if (count === 0) {
        hintEl.textContent = 'Toca cada velita para encenderla';
      } else if (count < 4) {
        hintEl.textContent = 'Toca otra velita para seguir iluminando la habitación';
      } else {
        hintEl.textContent = 'Puedes tocar cualquier velita para volver a leer su deseo';
      }
    }

    if (resetBtn) {
      resetBtn.hidden = count === 0;
    }
  }

  function showScene() {
    if (introEl) introEl.hidden = true;
    if (sceneEl) sceneEl.hidden = false;
    if (modal) modal.scrollTop = 0;
  }

  // Interacción con las cuatro velitas
  candleBtns.forEach(btn => {
    addListener(btn, 'click', () => {
      const id = btn.dataset.day21Candle;
      if (!WISHES[id]) return;
      if (!litSet.has(id)) {
        litSet.add(id);
        saveLitCandles(litSet);
        syncRoomState();
      }
      renderWish(id);
    });
  });

  // Botón inicial
  addListener(startBtn, 'click', showScene);

  // Reinicio discreto únicamente del estado del día 21
  addListener(resetBtn, 'click', () => {
    litSet.clear();
    selectedId = null;
    clearLitCandles();
    if (wishPanel) wishPanel.hidden = true;
    candleBtns.forEach(btn => btn.classList.remove('is-selected'));
    syncRoomState();
  });

  // Restaurar estado persistido al abrir
  syncRoomState();
  if (litSet.size > 0) {
    showScene();
  }

  function cleanup() {
    listeners.splice(0, listeners.length).forEach(({ target, event, handler }) => {
      try {
        target.removeEventListener(event, handler);
      } catch (_) {}
    });
  }

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
