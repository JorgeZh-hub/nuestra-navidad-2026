// ==========================================================================
// DAY-19/SCRIPT.JS — "Tres meses siendo tu novio"
// Contrato: export function init({ container, modal, day, onCleanup })
// Inicio exacto del noviazgo: 2026-09-19T11:00:00-05:00 (America/Guayaquil)
// ==========================================================================

const START_MS = Date.parse('2026-09-19T11:00:00-05:00');
const ECUADOR_OFFSET_MS = -5 * 60 * 60 * 1000; // America/Guayaquil es UTC-5 fijo
const START_YEAR = 2026;
const START_MONTH_INDEX = 8; // Septiembre (0-indexado)
const START_DAY = 19;
const START_HOUR = 11;
const INTRO_MONTHS = ['SEP', 'OCT', 'NOV', 'DIC'];
const PNG_FILENAME = 'K-and-J-3-meses-2026.png';

/**
 * Calcula los meses calendario cumplidos mediante aniversarios calendario
 * en hora de Ecuador (UTC-5), sin aproximar dividiendo entre 30 días.
 */
function computeCompletedCalendarMonths(nowMs) {
  if (nowMs < START_MS) return 0;

  const ec = new Date(nowMs + ECUADOR_OFFSET_MS);
  const year = ec.getUTCFullYear();
  const month = ec.getUTCMonth();
  const day = ec.getUTCDate();
  const hour = ec.getUTCHours();

  let months = (year - START_YEAR) * 12 + (month - START_MONTH_INDEX);
  if (day < START_DAY || (day === START_DAY && hour < START_HOUR)) {
    months -= 1;
  }
  return Math.max(0, months);
}

/**
 * Calcula las métricas exactas transcurridas desde 2026-09-19T11:00:00-05:00.
 */
function computeElapsedStats(nowMs) {
  const elapsedMs = Math.max(0, nowMs - START_MS);
  const totalSeconds = Math.floor(elapsedMs / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalSeconds / 3600);
  const totalDays = Math.floor(totalSeconds / 86400);
  const months = computeCompletedCalendarMonths(nowMs);

  return { months, totalDays, totalHours, totalMinutes, totalSeconds };
}

/**
 * Dibuja un corazón vectorial sobre un contexto Canvas 2D.
 */
function drawCanvasHeart(ctx, cx, cy, size, fillStyle, strokeStyle) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.35);
  ctx.bezierCurveTo(
    -size * 0.55,
    -size * 0.15,
    -size * 0.55,
    -size * 0.72,
    0,
    -size * 0.32
  );
  ctx.bezierCurveTo(
    size * 0.55,
    -size * 0.72,
    size * 0.55,
    -size * 0.15,
    0,
    size * 0.35
  );
  ctx.closePath();
  ctx.fillStyle = fillStyle;
  ctx.fill();
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Traza un rectángulo con esquinas redondeadas compatible con cualquier navegador móvil.
 */
function traceRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Genera localmente la tarjeta de aniversario en PNG (1080 × 1350) sin servicios externos.
 */
function buildAnniversaryCardCanvas() {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Fondo verde bosque profundo con halo dorado suave
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#132a20');
  bg.addColorStop(0.5, '#1d3e2f');
  bg.addColorStop(1, '#12241c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(width / 2, 290, 40, width / 2, 340, 560);
  glow.addColorStop(0, 'rgba(246, 214, 128, 0.24)');
  glow.addColorStop(1, 'rgba(246, 214, 128, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Tarjeta interior color crema artesanal
  const pad = 74;
  ctx.fillStyle = '#fcf6e9';
  traceRoundedRect(ctx, pad, pad, width - pad * 2, height - pad * 2, 36);
  ctx.fill();

  // Marco dorado doble
  ctx.strokeStyle = '#d2a246';
  ctx.lineWidth = 5;
  traceRoundedRect(ctx, pad + 22, pad + 22, width - (pad + 22) * 2, height - (pad + 22) * 2, 24);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(210, 162, 70, 0.45)';
  ctx.lineWidth = 2;
  traceRoundedRect(ctx, pad + 36, pad + 36, width - (pad + 36) * 2, height - (pad + 36) * 2, 18);
  ctx.stroke();

  // Detalles botánicos superiores e inferiores (hojitas y destellos)
  ctx.fillStyle = '#2d6246';
  const leafPairs = [
    [width / 2 - 90, 178, -0.35],
    [width / 2 - 48, 170, -0.2],
    [width / 2 + 48, 170, 0.2],
    [width / 2 + 90, 178, 0.35],
    [width / 2 - 80, height - 178, 0.3],
    [width / 2 + 80, height - 178, -0.3]
  ];
  leafPairs.forEach(([lx, ly, rot]) => {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Tres corazones dorados centrados
  drawCanvasHeart(ctx, width / 2 - 74, 265, 42, '#e2b24f', '#b78529');
  drawCanvasHeart(ctx, width / 2, 255, 50, '#d89f38', '#9f6e1c');
  drawCanvasHeart(ctx, width / 2 + 74, 265, 42, '#e2b24f', '#b78529');

  // Monograma K & J
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7f1f31';
  ctx.font = 'italic 700 104px Georgia, "Times New Roman", serif';
  ctx.fillText('K & J', width / 2, 435);

  // Separador dorado
  ctx.strokeStyle = '#d2a246';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 190, 485);
  ctx.lineTo(width / 2 + 190, 485);
  ctx.stroke();

  // Título principal
  ctx.fillStyle = '#1f4d36';
  ctx.font = '700 47px Georgia, "Times New Roman", serif';
  ctx.fillText('Nuestros primeros tres meses.', width / 2, 588, width - (pad + 70) * 2);

  // Fechas y lugar exactos
  ctx.fillStyle = '#3b2e23';
  ctx.font = '400 38px Georgia, "Times New Roman", serif';
  ctx.fillText('Desde el 19 de septiembre de 2026.', width / 2, 705);

  ctx.fillStyle = '#5a4534';
  ctx.font = '600 36px Georgia, "Times New Roman", serif';
  ctx.fillText('11h00 a. m.', width / 2, 800);
  ctx.fillText('Jardín Botánico de Cuenca.', width / 2, 860);

  // Fechas conmemorativas
  ctx.fillStyle = '#9b7024';
  ctx.font = '600 30px Georgia, "Times New Roman", serif';
  ctx.fillText('19.09.2026  —  19.12.2026', width / 2, 975);

  // Frase final
  ctx.fillStyle = '#7f1f31';
  ctx.font = 'italic 700 56px Georgia, "Times New Roman", serif';
  ctx.fillText('"Te amo, mi Karina."', width / 2, 1115);

  return canvas;
}

export function init({ container, modal, onCleanup }) {
  const root = container.querySelector('.day-19');
  if (!root) return;

  const introEl = root.querySelector('[data-day19-intro]');
  const mainEl = root.querySelector('[data-day19-main]');
  const enterBtn = root.querySelector('[data-day19-enter]');
  const skipBtn = root.querySelector('[data-day19-skip]');
  const phrases = Array.from(root.querySelectorAll('[data-day19-phrase]'));
  const calMonthEl = root.querySelector('[data-day19-cal-month]');

  const giftButtons = Array.from(root.querySelectorAll('[data-day19-gift-btn]'));
  const giftPanel = root.querySelector('[data-day19-gift-panel]');
  const giftCards = Array.from(root.querySelectorAll('[data-day19-gift-card]'));
  const closeGiftBtns = Array.from(root.querySelectorAll('[data-day19-close-gift]'));

  const monthsEl = root.querySelector('[data-day19-months]');
  const daysEl = root.querySelector('[data-day19-days]');
  const hoursEl = root.querySelector('[data-day19-hours]');
  const minutesEl = root.querySelector('[data-day19-minutes]');
  const secondsEl = root.querySelector('[data-day19-seconds]');
  const milestonePillEl = root.querySelector('[data-day19-milestone-pill]');

  const thirdHeartEl = root.querySelector('[data-day19-heart-month="3"]');
  const thirdLabelEl = root.querySelector('[data-day19-third-label]');

  const downloadBtn = root.querySelector('[data-day19-download]');
  const downloadMsgEl = root.querySelector('[data-day19-download-msg]');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const timers = new Set();
  const listeners = [];
  const objectUrls = new Set();
  let counterInterval = null;
  let isDestroyed = false;
  let lastSecondRendered = null;
  let activeGiftId = null;

  function addTimer(fn, delay) {
    const id = window.setTimeout(() => {
      timers.delete(id);
      if (!isDestroyed) fn();
    }, delay);
    timers.add(id);
    return id;
  }

  function clearAllTimers() {
    timers.forEach(id => window.clearTimeout(id));
    timers.clear();
  }

  function addListener(target, event, handler, options) {
    if (!target) return;
    target.addEventListener(event, handler, options);
    listeners.push({ target, event, handler, options });
  }

  function stopCounter() {
    if (counterInterval !== null) {
      window.clearInterval(counterInterval);
      counterInterval = null;
    }
  }

  function updateCounter(force = false) {
    if (isDestroyed) return;
    const nowMs = Date.now();
    const stats = computeElapsedStats(nowMs);

    if (!force && stats.totalSeconds === lastSecondRendered) return;
    lastSecondRendered = stats.totalSeconds;

    if (monthsEl) monthsEl.textContent = String(stats.months);
    if (daysEl) daysEl.textContent = String(stats.totalDays);
    if (hoursEl) hoursEl.textContent = String(stats.totalHours);
    if (minutesEl) minutesEl.textContent = String(stats.totalMinutes);
    if (secondsEl) secondsEl.textContent = String(stats.totalSeconds);

    const reachedThreeMonths = stats.months >= 3;
    if (thirdHeartEl) {
      thirdHeartEl.classList.toggle('is-lit', reachedThreeMonths);
      thirdHeartEl.classList.toggle('is-pending', !reachedThreeMonths);
    }
    if (thirdLabelEl) {
      thirdLabelEl.textContent = reachedThreeMonths ? 'Mes 3' : 'Mes 3 · 11h00';
    }
    if (milestonePillEl) {
      milestonePillEl.classList.toggle('is-complete', reachedThreeMonths);
      milestonePillEl.textContent = reachedThreeMonths
        ? '¡Tres meses cumplidos desde el Jardín Botánico de Cuenca!'
        : 'Los tres meses exactos se cumplen hoy a las 11h00 a. m.';
    }
  }

  function startCounter() {
    stopCounter();
    updateCounter(true);
    counterInterval = window.setInterval(() => {
      updateCounter(false);
    }, 250);
  }

  function showMainContent() {
    clearAllTimers();
    if (introEl) introEl.hidden = true;
    if (mainEl) mainEl.hidden = false;
    if (modal) modal.scrollTop = 0;
  }

  // Gestión de los tres regalos interactivos
  function closeGiftPanel() {
    activeGiftId = null;
    if (giftPanel) giftPanel.hidden = true;
    giftCards.forEach(card => { card.hidden = true; });
    giftButtons.forEach(btn => {
      btn.classList.remove('is-active');
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  function openGift(id) {
    if (activeGiftId === id) {
      closeGiftPanel();
      return;
    }
    activeGiftId = id;
    if (giftPanel) giftPanel.hidden = false;

    giftButtons.forEach(btn => {
      const isMatch = btn.dataset.day19GiftBtn === id;
      btn.classList.toggle('is-active', isMatch);
      if (isMatch) btn.classList.add('is-opened');
      btn.setAttribute('aria-expanded', String(isMatch));
    });

    giftCards.forEach(card => {
      card.hidden = card.dataset.day19GiftCard !== id;
    });

    if (giftPanel && !reducedMotion) {
      giftPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  giftButtons.forEach(btn => {
    addListener(btn, 'click', () => {
      openGift(btn.dataset.day19GiftBtn);
    });
  });

  closeGiftBtns.forEach(btn => {
    addListener(btn, 'click', closeGiftPanel);
  });

  // Descarga local de tarjeta PNG mediante Canvas
  function triggerPngDownload() {
    const canvas = buildAnniversaryCardCanvas();
    if (!canvas) {
      if (downloadMsgEl) downloadMsgEl.textContent = 'No se pudo generar la tarjeta en este navegador.';
      return;
    }

    const finalize = url => {
      const link = document.createElement('a');
      link.href = url;
      link.download = PNG_FILENAME;
      link.rel = 'noopener';
      link.style.display = 'none';
      root.appendChild(link);
      link.click();
      link.remove();

      if (downloadMsgEl) {
        downloadMsgEl.textContent = 'Tarjeta lista: ' + PNG_FILENAME;
      }
    };

    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob(blob => {
        if (isDestroyed) return;
        if (!blob) {
          finalize(canvas.toDataURL('image/png'));
          return;
        }
        const url = URL.createObjectURL(blob);
        objectUrls.add(url);
        finalize(url);
        addTimer(() => {
          URL.revokeObjectURL(url);
          objectUrls.delete(url);
        }, 15000);
      }, 'image/png');
    } else {
      finalize(canvas.toDataURL('image/png'));
    }
  }

  addListener(downloadBtn, 'click', triggerPngDownload);
  addListener(enterBtn, 'click', showMainContent);
  addListener(skipBtn, 'click', showMainContent);

  // Restaurar valores exactos al regresar de una pestaña inactiva
  addListener(document, 'visibilitychange', () => {
    if (!document.hidden && !isDestroyed) {
      updateCounter(true);
    }
  });

  // Iniciar contador ascendente en tiempo real
  startCounter();

  // Introducción animada (máximo 5 segundos, siempre omitible)
  if (reducedMotion) {
    phrases.forEach(p => p.classList.add('is-visible'));
    if (calMonthEl) calMonthEl.textContent = 'DIC';
  } else {
    INTRO_MONTHS.forEach((month, idx) => {
      addTimer(() => {
        if (calMonthEl) calMonthEl.textContent = month;
      }, 950 + idx * 800);
    });

    phrases.forEach((p, idx) => {
      addTimer(() => {
        p.classList.add('is-visible');
      }, 280 + idx * 820);
    });
  }

  function cleanup() {
    if (isDestroyed) return;
    isDestroyed = true;
    stopCounter();
    clearAllTimers();
    objectUrls.forEach(url => {
      try { URL.revokeObjectURL(url); } catch (_) {}
    });
    objectUrls.clear();
    listeners.splice(0, listeners.length).forEach(({ target, event, handler, options }) => {
      try {
        target.removeEventListener(event, handler, options);
      } catch (_) {}
    });
  }

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
