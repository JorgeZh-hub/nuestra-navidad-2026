// DAY 24 — Nuestra primera Navidad
// Recorrido final, estrella interactiva y postal descargable.

export const STORAGE_KEY = 'nuestra_navidad_2026_day24_star_v1';

function hasPlacedStar() {
  try { return localStorage.getItem(STORAGE_KEY) === 'placed'; } catch (_) { return false; }
}

function savePlacedStar() {
  try { localStorage.setItem(STORAGE_KEY, 'placed'); } catch (_) {}
}

function downloadPostcard() {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1200;
  const context = canvas.getContext('2d');
  const sky = context.createLinearGradient(0, 0, 0, 1200);
  sky.addColorStop(0, '#102f3c');
  sky.addColorStop(1, '#071d25');
  context.fillStyle = sky;
  context.fillRect(0, 0, 1600, 1200);

  context.fillStyle = '#f7dfa0';
  for (let index = 0; index < 48; index += 1) {
    const x = (index * 173 + 67) % 1540 + 30;
    const y = (index * 89 + 43) % 600 + 25;
    context.beginPath();
    context.arc(x, y, index % 4 === 0 ? 4 : 2, 0, Math.PI * 2);
    context.fill();
  }

  context.fillStyle = '#174632';
  [[800, 250, 390], [800, 410, 500], [800, 590, 630]].forEach(([x, y, half]) => {
    context.beginPath(); context.moveTo(x, y); context.lineTo(x - half, y + 520); context.lineTo(x + half, y + 520); context.closePath(); context.fill();
  });
  context.fillStyle = '#f4cf67';
  context.font = '150px Georgia';
  context.textAlign = 'center';
  context.fillText('★', 800, 325);
  context.fillStyle = '#fff8e8';
  context.fillRect(0, 1010, 1600, 190);
  context.fillStyle = '#8d2940';
  context.font = '48px Georgia';
  context.fillText('Nuestra primera Navidad', 800, 1068);
  context.fillStyle = '#174632';
  context.font = 'bold 66px Georgia';
  context.fillText('Karina & Jorge', 800, 1140);
  context.fillStyle = '#f3d37a';
  context.font = '34px Georgia';
  context.fillText('Diciembre de 2026 · La primera de muchas, eso espero, mi amor.', 800, 980);

  const link = document.createElement('a');
  link.download = 'Nuestra-primera-Navidad-KyJ-2026.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function init({ container, modal, onCleanup }) {
  const root = container.querySelector('[data-day24-root]');
  if (!root) return;
  const views = Object.fromEntries(Array.from(root.querySelectorAll('[data-day24-view]')).map(view => [view.dataset.day24View, view]));
  const scene = root.querySelector('[data-day24-tree-scene]');
  const looseStar = root.querySelector('[data-day24-loose-star]');
  const hint = root.querySelector('[data-day24-star-hint]');
  const postcard = root.querySelector('[data-day24-postcard]');
  const resultActions = root.querySelector('[data-day24-result-actions]');
  const listeners = [];
  const timers = new Set();
  let drag = null;
  let ignoreNextClick = false;
  let destroyed = false;

  function listen(target, event, handler, options) {
    target?.addEventListener(event, handler, options);
    if (target) listeners.push(() => target.removeEventListener(event, handler, options));
  }

  function showView(name) {
    Object.entries(views).forEach(([key, view]) => { view.hidden = key !== name; });
    if (modal) modal.scrollTop = 0;
  }

  function renderPlaced() {
    scene.classList.add('is-complete');
    hint.textContent = 'Nuestra estrellita ya ilumina el arbolito. ♡';
    postcard.hidden = false;
    resultActions.hidden = false;
  }

  function placeStar() {
    if (scene.classList.contains('is-complete')) return;
    savePlacedStar();
    renderPlaced();
    postcard.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  }

  function startDrag(event) {
    if (scene.classList.contains('is-complete')) return;
    event.preventDefault();
    drag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY };
    looseStar.setPointerCapture?.(event.pointerId);
    looseStar.classList.add('is-dragging');
  }

  function moveDrag(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const bounds = scene.getBoundingClientRect();
    looseStar.style.left = `${event.clientX - bounds.left - 32}px`;
    looseStar.style.top = `${event.clientY - bounds.top - 32}px`;
    looseStar.style.right = 'auto';
    looseStar.style.bottom = 'auto';
  }

  function endDrag(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const bounds = scene.getBoundingClientRect();
    const moved = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 8;
    const nearTop = Math.hypot(event.clientX - (bounds.left + bounds.width / 2), event.clientY - (bounds.top + bounds.height * .15)) < 105;
    drag = null;
    looseStar.classList.remove('is-dragging');
    ignoreNextClick = moved;
    if (nearTop) placeStar();
    else { looseStar.removeAttribute('style'); }
  }

  listen(root.querySelector('[data-day24-open-letter]'), 'click', () => showView('letter'));
  listen(root.querySelector('[data-day24-skip-intro]'), 'click', () => showView('letter'));
  listen(root.querySelector('[data-day24-to-tree]'), 'click', () => showView('tree'));
  listen(root.querySelector('[data-day24-read-again]'), 'click', () => showView('letter'));
  listen(root.querySelector('[data-day24-download]'), 'click', downloadPostcard);
  listen(looseStar, 'click', () => {
    if (ignoreNextClick) { ignoreNextClick = false; return; }
    placeStar();
  });
  listen(looseStar, 'pointerdown', startDrag);
  listen(window, 'pointermove', moveDrag, { passive: false });
  listen(window, 'pointerup', endDrag);
  listen(window, 'pointercancel', endDrag);

  if (hasPlacedStar()) {
    showView('tree');
    renderPlaced();
  } else {
    showView('journey');
    const timer = window.setTimeout(() => {
      timers.delete(timer);
      if (!destroyed) root.querySelector('[data-day24-open-letter]')?.focus({ preventScroll: true });
    }, 3800);
    timers.add(timer);
  }

  const cleanup = () => {
    destroyed = true;
    timers.forEach(timer => window.clearTimeout(timer));
    timers.clear();
    listeners.splice(0).forEach(remove => remove());
    drag = null;
  };
  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
