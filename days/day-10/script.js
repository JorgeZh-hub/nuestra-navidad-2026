// ==========================================================================
// DAY-10/SCRIPT.JS — Jardín interactivo, poema con aparición al desplazamiento,
// ramo final, besito simbólico y enlace seguro al Día 8
// ==========================================================================

const FLOWERS = [
  {
    name: 'Flor 1 · Tulipán',
    dedication: 'Por esa carita hermosa que tantas ganas me da de llenar de besitos.'
  },
  {
    name: 'Flor 2 · Girasol',
    dedication: 'Por tu inteligencia y por lo mucho que me inspiras, desde que éramos unos niños.'
  },
  {
    name: 'Flor 3 · Rosa',
    dedication: 'Por esos besitos tuyos de los que nunca tengo suficiente, jjjjj.'
  },
  {
    name: 'Flor 4 · Margarita',
    dedication: 'Por lo bonito que es conversar contigo de cualquier cosita.'
  },
  {
    name: 'Flor 5 · Lavanda',
    dedication: 'Por la tranquilidad que siento cuando te tengo a mi ladito.'
  },
  {
    name: 'Flor 6 · Flor de cerezo',
    dedication: 'Porque cada día encuentro una razón más para enamorarme de ti.'
  }
];

export function init({ container, modal, onCleanup }) {
  const introEl = container.querySelector('[data-day10-intro]');
  const phraseEls = Array.from(container.querySelectorAll('[data-day10-phrase]'));
  const openLetterBtn = container.querySelector('[data-day10-open-letter]');
  const skipBtn = container.querySelector('[data-day10-skip]');
  const contentEl = container.querySelector('[data-day10-content]');
  const stanzaEls = Array.from(container.querySelectorAll('[data-day10-stanza]'));

  const flowerBtns = Array.from(container.querySelectorAll('[data-day10-flower]'));
  const progressText = container.querySelector('[data-day10-progress]');
  const progressFill = container.querySelector('[data-day10-progress-fill]');
  const dedicationBox = container.querySelector('[data-day10-dedication-box]');
  const dedicationLabel = container.querySelector('[data-day10-dedication-label]');
  const dedicationText = container.querySelector('[data-day10-dedication-text]');
  const bouquetUnlock = container.querySelector('[data-day10-bouquet-unlock]');
  const receiveBouquetBtn = container.querySelector('[data-day10-receive-bouquet]');
  const bouquetSection = container.querySelector('[data-day10-bouquet-section]');

  const kissBtn = container.querySelector('[data-day10-kiss-btn]');
  const flyingWrap = container.querySelector('[data-day10-flying-wrap]');
  const flyingEnvelope = container.querySelector('[data-day10-flying-envelope]');
  const openDay08Btn = container.querySelector('[data-day10-open-day08]');
  const fxOverlay = container.querySelector('[data-day10-fx-overlay]');

  const timers = new Set();
  const discovered = new Set();
  let stanzaObserver = null;
  let fxTimer = null;
  let rafId = null;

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

  // ---------------- Partículas suaves ----------------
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
    for (let i = 0; i < cantidad; i++) {
      const el = document.createElement('span');
      el.className = 'day10-fx-item';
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

  // ---------------- Revelación de estrofas al desplazar ----------------
  function revealAllStanzas() {
    stanzaEls.forEach(el => el.classList.add('is-visible'));
  }

  function revealVisibleOrPassedStanzas() {
    const viewBottom = modal
      ? modal.getBoundingClientRect().bottom
      : window.innerHeight;
    stanzaEls.forEach(el => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewBottom - 20) {
        el.classList.add('is-visible');
        if (stanzaObserver) stanzaObserver.unobserve(el);
      }
    });
  }

  function setupPoemObserver() {
    if (!stanzaEls.length) return;
    if (prefersReducedMotion() || typeof IntersectionObserver !== 'function') {
      revealAllStanzas();
      return;
    }

    if (stanzaObserver) stanzaObserver.disconnect();
    stanzaObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const bottomLimit = entry.rootBounds ? entry.rootBounds.bottom : window.innerHeight;
          if (entry.isIntersecting || entry.boundingClientRect.top <= bottomLimit) {
            entry.target.classList.add('is-visible');
            if (stanzaObserver) stanzaObserver.unobserve(entry.target);
          }
        });
      },
      { root: modal || null, threshold: 0.12 }
    );

    stanzaEls.forEach(el => stanzaObserver.observe(el));
    if (modal) modal.addEventListener('scroll', revealVisibleOrPassedStanzas, { passive: true });
    revealVisibleOrPassedStanzas();
  }

  // ---------------- Introducción animada (<= 4.2s) ----------------
  function startIntroSequence() {
    if (prefersReducedMotion()) {
      phraseEls.forEach(el => el.classList.add('is-visible'));
      if (openLetterBtn) openLetterBtn.hidden = false;
      return;
    }

    const delays = [250, 1550, 2850];
    phraseEls.forEach((el, idx) => {
      scheduleTimer(() => {
        el.classList.add('is-visible');
      }, delays[idx] ?? 2850);
    });

    scheduleTimer(() => {
      if (openLetterBtn) openLetterBtn.hidden = false;
    }, 3900);
  }

  function openMainLetter() {
    clearAllTimers();
    if (introEl) introEl.hidden = true;
    if (contentEl) contentEl.hidden = false;
    if (modal) modal.scrollTop = 0;
    setupPoemObserver();
    spawnFx(['❀', '✿', '♥', '✦'], 14);
  }

  // ---------------- Jardín interactivo (6 flores) ----------------
  function updateProgress() {
    const count = discovered.size;
    if (progressText) {
      progressText.textContent = 'Has descubierto ' + count + ' de ' + FLOWERS.length + ' florcitas';
    }
    if (progressFill) {
      progressFill.style.width = Math.round((count / FLOWERS.length) * 100) + '%';
    }
    if (bouquetUnlock && count === FLOWERS.length) {
      bouquetUnlock.hidden = false;
    }
  }

  function onFlowerClick(e) {
    const btn = e.currentTarget;
    const index = Number(btn.dataset.day10Flower);
    const flower = FLOWERS[index];
    if (!flower) return;

    const isNew = !discovered.has(index);
    discovered.add(index);

    flowerBtns.forEach(b => {
      const bIdx = Number(b.dataset.day10Flower);
      const active = bIdx === index;
      b.classList.toggle('is-active', active);
      b.classList.toggle('is-discovered', discovered.has(bIdx));
      b.setAttribute('aria-pressed', String(discovered.has(bIdx)));
      const tag = b.querySelector('[data-day10-tag]');
      if (tag) tag.textContent = discovered.has(bIdx) ? 'Descubierta ♥' : 'Tocar';
    });

    if (dedicationLabel) dedicationLabel.textContent = flower.name;
    if (dedicationText) dedicationText.textContent = flower.dedication;
    if (dedicationBox) {
      dedicationBox.hidden = false;
      dedicationBox.style.animation = 'none';
      void dedicationBox.offsetWidth;
      dedicationBox.style.animation = '';
    }

    updateProgress();
    if (isNew) {
      spawnFx(['❀', '♥', '✦'], 10);
    }
  }

  // ---------------- Ramo final ----------------
  function onReceiveBouquet() {
    if (!bouquetSection) return;
    bouquetSection.hidden = false;
    if (receiveBouquetBtn) {
      receiveBouquetBtn.textContent = 'Mis florcitas recibidas ♥';
    }
    spawnFx(['❀', '✿', '♥', '✦', '💐'], 22);
    if (!prefersReducedMotion()) {
      bouquetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      bouquetSection.scrollIntoView({ block: 'start' });
    }
  }

  // ---------------- Besito simbólico ----------------
  function onSendKiss() {
    if (flyingWrap) flyingWrap.hidden = false;
    if (flyingEnvelope) {
      flyingEnvelope.classList.remove('is-flying');
      void flyingEnvelope.offsetWidth;
      flyingEnvelope.classList.add('is-flying');
    }
    spawnFx(['♥', '💋', '💌', '✦'], 20);
  }

  // ---------------- Abrir Día 8 de forma segura ----------------
  const day8Door = document.querySelector('#grid button[data-day="8"]');
  if (openDay08Btn && !day8Door) {
    openDay08Btn.hidden = true;
  }

  function onOpenDay08() {
    const targetDoor = document.querySelector('#grid button[data-day="8"]');
    if (!targetDoor || !modal || !modal.open) return;

    const afterClose = () => {
      rafId = requestAnimationFrame(() => {
        rafId = null;
        targetDoor.click();
      });
    };

    modal.addEventListener('close', afterClose, { once: true });
    modal.close();
  }

  // ---------------- Eventos ----------------
  if (openLetterBtn) openLetterBtn.addEventListener('click', openMainLetter);
  if (skipBtn) skipBtn.addEventListener('click', openMainLetter);
  flowerBtns.forEach(btn => btn.addEventListener('click', onFlowerClick));
  if (receiveBouquetBtn) receiveBouquetBtn.addEventListener('click', onReceiveBouquet);
  if (kissBtn) kissBtn.addEventListener('click', onSendKiss);
  if (openDay08Btn) openDay08Btn.addEventListener('click', onOpenDay08);

  startIntroSequence();

  const cleanup = () => {
    clearAllTimers();
    clearFx();
    if (stanzaObserver) {
      stanzaObserver.disconnect();
      stanzaObserver = null;
    }
    if (modal) modal.removeEventListener('scroll', revealVisibleOrPassedStanzas);
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (openLetterBtn) openLetterBtn.removeEventListener('click', openMainLetter);
    if (skipBtn) skipBtn.removeEventListener('click', openMainLetter);
    flowerBtns.forEach(btn => btn.removeEventListener('click', onFlowerClick));
    if (receiveBouquetBtn) receiveBouquetBtn.removeEventListener('click', onReceiveBouquet);
    if (kissBtn) kissBtn.removeEventListener('click', onSendKiss);
    if (openDay08Btn) openDay08Btn.removeEventListener('click', onOpenDay08);
  };

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
