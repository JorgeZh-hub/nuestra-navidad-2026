// ==========================================================================
// DAY-09/SCRIPT.JS — Álbum fotográfico interactivo, disponibilidad temporal
// del 9 de diciembre (America/Guayaquil), lightbox y limpieza completa
// ==========================================================================

const PHOTO_WINDOW_START_MS = Date.parse('2026-12-09T00:00:00-05:00');
const PHOTO_WINDOW_END_MS = Date.parse('2026-12-10T00:00:00-05:00');

/**
 * Fuente de fotografías desacoplada para facilitar sustitución local o
 * migración posterior a una fuente externa y temporal:
 * - mode: 'placeholder' -> marcos provisionales ("Foto 1".."Foto 4"), sin peticiones 404.
 * - mode: 'local'       -> ./assets/images/day-09/foto-1.jpg .. foto-4.jpg
 * - mode: 'external'    -> URLs temporales configuradas en externalUrls
 */
const PHOTO_CONFIG = {
  mode: 'placeholder',
  localBase: './assets/images/day-09/',
  externalUrls: {
    1: '',
    2: '',
    3: '',
    4: ''
  }
};

const PHOTOS = [
  {
    num: 1,
    file: 'foto-1.jpg',
    label: 'Foto 1',
    title: 'Cuando éramos unos niños',
    alt: 'Recuerdo 1: Cuando éramos unos niños'
  },
  {
    num: 2,
    file: 'foto-2.jpg',
    label: 'Foto 2',
    title: 'Un ratito a tu lado',
    alt: 'Recuerdo 2: Un ratito a tu lado'
  },
  {
    num: 3,
    file: 'foto-3.jpg',
    label: 'Foto 3',
    title: 'El famoso postre, jjjjj',
    alt: 'Recuerdo 3: El famoso postre'
  },
  {
    num: 4,
    file: 'foto-4.jpg',
    label: 'Foto 4',
    title: 'Nuestra aventura en Guabizhún',
    alt: 'Recuerdo 4: Nuestra aventura en Guabizhún'
  }
];

function getPhotoSrc(photo) {
  if (PHOTO_CONFIG.mode === 'external') {
    return PHOTO_CONFIG.externalUrls[photo.num] || '';
  }
  if (PHOTO_CONFIG.mode === 'local') {
    return PHOTO_CONFIG.localBase + photo.file;
  }
  return '';
}

function getEffectiveNowMs() {
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      const param = new URLSearchParams(window.location.search).get('previewDate');
      if (param && /^\d{4}-\d{2}-\d{2}$/.test(param.trim())) {
        const parts = Object.fromEntries(
          new Intl.DateTimeFormat('en-GB', {
            timeZone: 'America/Guayaquil',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
          })
            .formatToParts(new Date())
            .map(x => [x.type, x.value])
        );
        const hh = parts.hour === '24' ? '00' : parts.hour;
        return Date.parse(param.trim() + 'T' + hh + ':' + parts.minute + ':' + parts.second + '-05:00');
      }
    }
  }
  return Date.now();
}

function isWithinPhotoWindow(nowMs) {
  return nowMs >= PHOTO_WINDOW_START_MS && nowMs < PHOTO_WINDOW_END_MS;
}

export function init({ container, modal }) {
  const coverStage = container.querySelector('[data-day09-cover-stage]');
  const bookEl = container.querySelector('[data-day09-book]');
  const openAlbumBtn = container.querySelector('[data-day09-open-album]');
  const albumEl = container.querySelector('[data-day09-album]');

  const activeNotice = container.querySelector('[data-day09-active-notice]');
  const expiredNotice = container.querySelector('[data-day09-expired-notice]');
  const countdownEl = container.querySelector('[data-day09-countdown]');

  const memoriesView = container.querySelector('[data-day09-memories-view]');
  const collageView = container.querySelector('[data-day09-collage-view]');
  const progressLabel = container.querySelector('[data-day09-progress]');
  const dotsWrap = container.querySelector('[data-day09-dots]');
  const stepEls = Array.from(container.querySelectorAll('[data-day09-step]'));

  const prevBtn = container.querySelector('[data-day09-prev]');
  const nextBtn = container.querySelector('[data-day09-next]');
  const toCollageBtn = container.querySelector('[data-day09-to-collage]');
  const quickCollageBtn = container.querySelector('[data-day09-quick-collage]');
  const restartBtn = container.querySelector('[data-day09-restart]');

  const dessertStage = container.querySelector('[data-day09-dessert-stage]');
  const dessertMorph = container.querySelector('[data-day09-dessert-morph]');
  const revealDessertBtn = container.querySelector('[data-day09-reveal-dessert]');
  const dessertRevealed = container.querySelector('[data-day09-dessert-revealed]');

  const lightbox = container.querySelector('[data-day09-lightbox]');
  const lightboxMedia = container.querySelector('[data-day09-lightbox-media]');
  const lightboxCaption = container.querySelector('[data-day09-lightbox-caption]');
  const lightboxCloseBtn = container.querySelector('[data-day09-lightbox-close]');
  const fxOverlay = container.querySelector('[data-day09-fx-overlay]');

  let currentStep = 0;
  let dessertOpened = false;
  let albumOpenTimer = null;
  let dessertTimer = null;
  let countdownInterval = null;
  let fxClearTimer = null;
  let photosExpired = !isWithinPhotoWindow(getEffectiveNowMs());

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------- Partículas suaves ----------------
  function clearFx() {
    if (fxClearTimer) {
      clearTimeout(fxClearTimer);
      fxClearTimer = null;
    }
    if (fxOverlay) fxOverlay.innerHTML = '';
  }

  function spawnFx(simbolos, cantidad = 14) {
    if (!fxOverlay || prefersReducedMotion()) return;
    clearFx();
    for (let i = 0; i < cantidad; i++) {
      const el = document.createElement('span');
      el.className = 'day09-fx-item';
      el.textContent = simbolos[i % simbolos.length];
      el.style.left = (8 + Math.random() * 84) + 'vw';
      el.style.fontSize = (14 + Math.random() * 12) + 'px';
      el.style.animationDelay = (Math.random() * 0.45) + 's';
      el.style.setProperty('--dur', (2 + Math.random() * 1.1) + 's');
      el.style.setProperty('--sway', ((Math.random() - 0.5) * 80) + 'px');
      fxOverlay.append(el);
    }
    fxClearTimer = setTimeout(clearFx, 3500);
  }

  // ---------------- Lightbox ----------------
  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
    if (lightboxMedia) lightboxMedia.innerHTML = '';
    if (lightboxCaption) lightboxCaption.textContent = '';
  }

  function openLightbox(photo) {
    if (photosExpired || !lightbox || !lightboxMedia) return;
    const src = getPhotoSrc(photo);
    lightboxMedia.innerHTML = '';
    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = photo.alt;
      lightboxMedia.append(img);
    } else {
      lightboxMedia.append(buildPlaceholderNode(photo));
    }
    if (lightboxCaption) lightboxCaption.textContent = photo.label + ' — ' + photo.title;
    lightbox.hidden = false;
  }

  function onLightboxBackdropClick(e) {
    if (e.target === lightbox) closeLightbox();
  }

  function onKeyDown(e) {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
      e.preventDefault();
      e.stopPropagation();
      closeLightbox();
    }
  }

  // ---------------- Renderizado diferido de fotografías ----------------
  function buildPlaceholderNode(photo) {
    const box = document.createElement('div');
    box.className = 'day09-placeholder-frame';
    const title = document.createElement('span');
    title.className = 'day09-placeholder-badge';
    title.textContent = photo.label;
    const sub = document.createElement('span');
    sub.className = 'day09-placeholder-sub';
    sub.textContent = 'Espacio reservado para ' + photo.file + ' ♡';
    box.append(title, sub);
    return box;
  }

  function buildRestingNode(photo) {
    const box = document.createElement('div');
    box.className = 'day09-rest-frame';
    const heart = document.createElement('span');
    heart.className = 'day09-rest-heart';
    heart.textContent = '♥';
    const label = document.createElement('span');
    label.className = 'day09-placeholder-sub';
    label.textContent = photo.label + ' guardada en mi corazón';
    box.append(heart, label);
    return box;
  }

  function populateFrame(frameEl, photo, { allowZoom }) {
    if (!frameEl) return;
    frameEl.innerHTML = '';

    if (photosExpired) {
      frameEl.append(buildRestingNode(photo));
      return;
    }

    const src = getPhotoSrc(photo);
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'day09-photo-trigger';
    trigger.setAttribute('aria-label', 'Ampliar ' + photo.label + ': ' + photo.title);

    if (src) {
      const img = document.createElement('img');
      img.className = 'day09-photo-img';
      img.src = src;
      img.alt = photo.alt;
      img.decoding = 'async';
      img.addEventListener('error', () => {
        trigger.innerHTML = '';
        trigger.append(buildPlaceholderNode(photo));
      }, { once: true });
      trigger.append(img);
    } else {
      trigger.append(buildPlaceholderNode(photo));
    }

    if (allowZoom) {
      trigger.addEventListener('click', () => openLightbox(photo));
      frameEl.append(trigger);
      const hint = document.createElement('span');
      hint.className = 'day09-zoom-hint';
      hint.textContent = '🔍 Tocar';
      frameEl.append(hint);
    } else {
      frameEl.append(trigger);
      trigger.addEventListener('click', () => openLightbox(photo));
    }
  }

  function renderPhotoForStep(stepIndex) {
    const photo = PHOTOS[stepIndex];
    if (!photo) return;
    if (stepIndex === 2 && !dessertOpened) return;
    const frameEl = container.querySelector('[data-day09-frame="' + photo.num + '"]');
    populateFrame(frameEl, photo, { allowZoom: true });
  }

  function renderCollageFrames() {
    PHOTOS.forEach(photo => {
      const frameEl = container.querySelector('[data-day09-collage-frame="' + photo.num + '"]');
      populateFrame(frameEl, photo, { allowZoom: false });
    });
  }

  function purgeAllPhotosOnExpiry() {
    photosExpired = true;
    closeLightbox();
    if (activeNotice) activeNotice.hidden = true;
    if (expiredNotice) expiredNotice.hidden = false;

    container.querySelectorAll('[data-day09-frame]').forEach(el => {
      const num = Number(el.dataset.day09Frame);
      const photo = PHOTOS.find(p => p.num === num);
      if (photo && el.childNodes.length) populateFrame(el, photo, { allowZoom: false });
    });

    container.querySelectorAll('[data-day09-collage-frame]').forEach(el => {
      const num = Number(el.dataset.day09CollageFrame);
      const photo = PHOTOS.find(p => p.num === num);
      if (photo && el.childNodes.length) populateFrame(el, photo, { allowZoom: false });
    });
  }

  // ---------------- Cuenta regresiva temporal ----------------
  function updateAvailabilityTimer() {
    const nowMs = getEffectiveNowMs();
    if (!isWithinPhotoWindow(nowMs)) {
      purgeAllPhotosOnExpiry();
      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }
      return;
    }

    if (activeNotice) activeNotice.hidden = false;
    if (expiredNotice) expiredNotice.hidden = true;

    const remainingSec = Math.max(0, Math.floor((PHOTO_WINDOW_END_MS - nowMs) / 1000));
    const hrs = Math.floor(remainingSec / 3600);
    const mins = Math.floor((remainingSec % 3600) / 60);
    const secs = remainingSec % 60;

    if (countdownEl) {
      countdownEl.textContent =
        String(hrs).padStart(2, '0') + ' horas : ' +
        String(mins).padStart(2, '0') + ' minutos : ' +
        String(secs).padStart(2, '0') + ' segundos';
    }
  }

  // ---------------- Navegación del álbum ----------------
  function renderStep(index, { withHearts = false } = {}) {
    currentStep = Math.max(0, Math.min(PHOTOS.length - 1, index));

    if (collageView) collageView.hidden = true;
    if (memoriesView) memoriesView.hidden = false;

    stepEls.forEach((el, i) => {
      el.hidden = i !== currentStep;
    });

    if (progressLabel) {
      progressLabel.textContent = 'Recuerdo ' + (currentStep + 1) + ' de ' + PHOTOS.length;
    }
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((dot, i) => {
        dot.classList.toggle('is-current', i === currentStep);
      });
    }

    if (prevBtn) prevBtn.hidden = currentStep === 0;
    if (nextBtn) nextBtn.hidden = currentStep === PHOTOS.length - 1;
    if (toCollageBtn) toCollageBtn.hidden = currentStep !== PHOTOS.length - 1;

    renderPhotoForStep(currentStep);
    if (withHearts) spawnFx(['❤️', '♡', '💖', '✦'], 12);
    modal.scrollTop = 0;
  }

  function showCollage() {
    if (memoriesView) memoriesView.hidden = true;
    if (collageView) collageView.hidden = false;
    renderCollageFrames();
    spawnFx(['❤️', '✨', '💖', '♡'], 16);
    modal.scrollTop = 0;
  }

  function onOpenAlbumClick() {
    if (openAlbumBtn) openAlbumBtn.disabled = true;
    if (bookEl) bookEl.classList.add('is-opening');

    const enterAlbum = () => {
      if (coverStage) coverStage.hidden = true;
      if (albumEl) albumEl.hidden = false;
      updateAvailabilityTimer();
      if (!photosExpired && !countdownInterval) {
        countdownInterval = setInterval(updateAvailabilityTimer, 1000);
      }
      renderStep(0, { withHearts: false });
      albumOpenTimer = null;
    };

    if (prefersReducedMotion()) {
      enterAlbum();
    } else {
      albumOpenTimer = setTimeout(enterAlbum, 520);
    }
  }

  function onRevealDessertClick() {
    if (dessertOpened) return;
    dessertOpened = true;
    if (revealDessertBtn) revealDessertBtn.disabled = true;
    if (dessertMorph) dessertMorph.classList.add('is-transformed');
    spawnFx(['😘', '💋', '❤️', '💖'], 20);

    const finishReveal = () => {
      if (dessertStage) dessertStage.hidden = true;
      if (dessertRevealed) dessertRevealed.hidden = false;
      renderPhotoForStep(2);
      dessertTimer = null;
    };

    if (prefersReducedMotion()) {
      finishReveal();
    } else {
      dessertTimer = setTimeout(finishReveal, 560);
    }
  }

  const onPrevClick = () => renderStep(currentStep - 1, { withHearts: true });
  const onNextClick = () => renderStep(currentStep + 1, { withHearts: true });
  const onRestartClick = () => renderStep(0, { withHearts: true });

  if (openAlbumBtn) openAlbumBtn.addEventListener('click', onOpenAlbumClick);
  if (prevBtn) prevBtn.addEventListener('click', onPrevClick);
  if (nextBtn) nextBtn.addEventListener('click', onNextClick);
  if (toCollageBtn) toCollageBtn.addEventListener('click', showCollage);
  if (quickCollageBtn) quickCollageBtn.addEventListener('click', showCollage);
  if (restartBtn) restartBtn.addEventListener('click', onRestartClick);
  if (revealDessertBtn) revealDessertBtn.addEventListener('click', onRevealDessertClick);
  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', onLightboxBackdropClick);
  window.addEventListener('keydown', onKeyDown, true);

  return () => {
    if (albumOpenTimer) { clearTimeout(albumOpenTimer); albumOpenTimer = null; }
    if (dessertTimer) { clearTimeout(dessertTimer); dessertTimer = null; }
    if (countdownInterval) { clearInterval(countdownInterval); countdownInterval = null; }
    clearFx();
    closeLightbox();

    // Limpiar referencias a imágenes del DOM al cerrar
    container.querySelectorAll('img').forEach(img => { img.removeAttribute('src'); });

    if (openAlbumBtn) openAlbumBtn.removeEventListener('click', onOpenAlbumClick);
    if (prevBtn) prevBtn.removeEventListener('click', onPrevClick);
    if (nextBtn) nextBtn.removeEventListener('click', onNextClick);
    if (toCollageBtn) toCollageBtn.removeEventListener('click', showCollage);
    if (quickCollageBtn) quickCollageBtn.removeEventListener('click', showCollage);
    if (restartBtn) restartBtn.removeEventListener('click', onRestartClick);
    if (revealDessertBtn) revealDessertBtn.removeEventListener('click', onRevealDessertClick);
    if (lightboxCloseBtn) lightboxCloseBtn.removeEventListener('click', closeLightbox);
    if (lightbox) lightbox.removeEventListener('click', onLightboxBackdropClick);
    window.removeEventListener('keydown', onKeyDown, true);
  };
}
