// DAY 23 — Mi cartita a Papá Noel
// Estado local, envío simbólico y limpieza completa al cerrar el modal.

export const STORAGE_KEY = 'nuestra_navidad_2026_day23_santa_letter_v1';

const MESSAGES = Object.freeze({
  fold: 'Dobla la carta y guárdala dentro del sobre.',
  seal: 'Ahora toca cerrar el sobre con el sello de cera.',
  mailbox: 'El sobre está listo. Llevémoslo al buzón del Polo Norte.',
  savedWish: 'Tu deseo quedó guardado únicamente en este dispositivo.',
  emptyWish: 'Escribe un deseo o continúa sin agregarlo.',
  sending: 'La cartita va rumbo al Polo Norte…',
  delivered: '¡Nuestra cartita ya está en camino!'
});

const VIEWS = ['intro', 'letter', 'wish', 'prepare', 'sending', 'result'];
const ENVELOPE_STATES = ['open', 'folded', 'sealed'];

function initialState() {
  return { version: 1, view: 'intro', letterRead: false, wish: '', envelope: 'open', sent: false };
}

function cleanWish(value) {
  return typeof value === 'string' ? value.slice(0, 600).trim() : '';
}

function loadState() {
  const state = initialState();
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!parsed || parsed.version !== 1) return state;
    state.letterRead = Boolean(parsed.letterRead);
    state.wish = cleanWish(parsed.wish);
    state.envelope = ENVELOPE_STATES.includes(parsed.envelope) ? parsed.envelope : 'open';
    state.sent = Boolean(parsed.sent);
    state.view = VIEWS.includes(parsed.view) ? parsed.view : 'intro';
    if (state.sent && state.view === 'sending') state.view = 'result';
    if (!state.letterRead && state.view !== 'intro') state.view = 'intro';
    if (state.view === 'result' && !state.sent) state.view = 'prepare';
    return state;
  } catch (_) {
    return state;
  }
}

function storeState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 1,
      view: state.view,
      letterRead: Boolean(state.letterRead),
      wish: cleanWish(state.wish),
      envelope: ENVELOPE_STATES.includes(state.envelope) ? state.envelope : 'open',
      sent: Boolean(state.sent)
    }));
  } catch (_) {}
}

export function init({ container, modal, onCleanup }) {
  const root = container.querySelector('[data-day23-root]');
  if (!root) return;

  let state = loadState();
  let editingWish = !state.wish;
  let sendTimer = null;
  let statusTimer = null;
  let drag = null;
  let dragGhost = null;
  let destroyed = false;
  const listeners = [];
  const auxiliaryTimers = new Set();
  const views = Object.fromEntries(Array.from(root.querySelectorAll('[data-day23-view]')).map(element => [element.dataset.day23View, element]));

  const wishInput = root.querySelector('[data-day23-wish]');
  const wishStatus = root.querySelector('[data-day23-wish-status]');
  const wishControls = root.querySelector('[data-day23-wish-controls]');
  const addWishBtn = root.querySelector('[data-day23-add-wish]');
  const noWishBtn = root.querySelector('[data-day23-no-wish]');
  const desk = root.querySelector('.day23-desk');
  const envelope = root.querySelector('[data-day23-envelope]');
  const mailboxStage = root.querySelector('[data-day23-mailbox-stage]');
  const mailbox = root.querySelector('[data-day23-mailbox]');
  const instruction = root.querySelector('[data-day23-instruction]');
  const foldBtn = root.querySelector('[data-day23-fold]');
  const sealBtn = root.querySelector('[data-day23-seal]');
  const waxBtn = root.querySelector('[data-day23-wax]');
  const sendStatus = root.querySelector('[data-day23-send-status]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function listen(target, event, handler, options) {
    if (!target) return;
    target.addEventListener(event, handler, options);
    listeners.push(() => target.removeEventListener(event, handler, options));
  }

  function persist() { storeState(state); }

  function delayedFocus(target, delay) {
    const timer = window.setTimeout(() => {
      auxiliaryTimers.delete(timer);
      if (!destroyed) target?.focus();
    }, delay);
    auxiliaryTimers.add(timer);
  }

  function senderText(pluralPrefix = false) {
    if (state.wish) return pluralPrefix ? 'Remitentes: Karina y Jorge' : 'Karina y Jorge';
    return pluralPrefix ? 'Remitente: Jorge' : 'Jorge';
  }

  function showView(name, shouldPersist = true) {
    Object.entries(views).forEach(([id, element]) => { element.hidden = id !== name; });
    state.view = name;
    if (shouldPersist) persist();
    if (name === 'wish') renderWish();
    if (name === 'prepare') renderEnvelope();
    if (name === 'result') renderResult();
    if (modal) modal.scrollTop = 0;
  }

  function renderWish() {
    wishInput.value = state.wish;
    wishInput.disabled = Boolean(state.wish) && !editingWish;
    addWishBtn.hidden = Boolean(state.wish) && !editingWish;
    noWishBtn.hidden = Boolean(state.wish) && !editingWish;
    wishControls.hidden = !state.wish || editingWish;
    if (state.wish && !editingWish) wishStatus.textContent = MESSAGES.savedWish;
    else wishStatus.textContent = '';
  }

  function renderEnvelope() {
    const hasWish = Boolean(state.wish);
    root.querySelector('[data-day23-paper-wish]').hidden = !hasWish;
    root.querySelector('[data-day23-sender]').textContent = senderText(true);
    desk.classList.toggle('is-folded', state.envelope !== 'open');
    envelope.classList.toggle('is-folded', state.envelope !== 'open');
    envelope.classList.toggle('is-ready-to-seal', state.envelope === 'folded');
    envelope.classList.toggle('is-sealed', state.envelope === 'sealed');
    foldBtn.hidden = state.envelope !== 'open';
    sealBtn.hidden = state.envelope !== 'folded';
    waxBtn.disabled = state.envelope !== 'folded';
    mailboxStage.hidden = state.envelope !== 'sealed';
    instruction.textContent = state.envelope === 'open' ? MESSAGES.fold : state.envelope === 'folded' ? MESSAGES.seal : MESSAGES.mailbox;
  }

  function renderResult() {
    root.querySelector('[data-day23-confirm-sender]').textContent = senderText(false) + '.';
  }

  function saveWish() {
    const value = cleanWish(wishInput.value);
    if (!value) {
      wishStatus.textContent = MESSAGES.emptyWish;
      wishInput.focus();
      return;
    }
    state.wish = value;
    editingWish = false;
    persist();
    renderWish();
  }

  function deleteWish() {
    state.wish = '';
    editingWish = true;
    if (state.envelope !== 'open') state.envelope = 'open';
    persist();
    renderWish();
    wishStatus.textContent = '';
    wishInput.focus();
  }

  function continueWithoutWish() {
    state.wish = '';
    editingWish = true;
    persist();
    showView('prepare');
  }

  function foldLetter() {
    if (state.envelope !== 'open') return;
    state.envelope = 'folded';
    persist();
    renderEnvelope();
    delayedFocus(waxBtn, reduceMotion ? 0 : 560);
  }

  function sealEnvelope() {
    if (state.envelope !== 'folded') return;
    state.envelope = 'sealed';
    persist();
    renderEnvelope();
    delayedFocus(root.querySelector('[data-day23-send]'), reduceMotion ? 0 : 360);
  }

  function clearSendTimers() {
    if (sendTimer !== null) window.clearTimeout(sendTimer);
    if (statusTimer !== null) window.clearTimeout(statusTimer);
    sendTimer = null;
    statusTimer = null;
  }

  function finishSending() {
    clearSendTimers();
    state.sent = true;
    state.view = 'result';
    persist();
    showView('result', false);
  }

  function startSending() {
    if (state.envelope !== 'sealed') return;
    clearSendTimers();
    state.view = 'sending';
    persist();
    sendStatus.textContent = MESSAGES.sending;
    showView('sending', false);
    const duration = reduceMotion ? 650 : 4400;
    statusTimer = window.setTimeout(() => {
      statusTimer = null;
      if (!destroyed) sendStatus.textContent = MESSAGES.delivered;
    }, reduceMotion ? 250 : 3350);
    sendTimer = window.setTimeout(finishSending, duration);
  }

  function startDrag(event) {
    if (state.envelope !== 'sealed' || event.target.closest('[data-day23-wax]')) return;
    event.preventDefault();
    const rect = envelope.getBoundingClientRect();
    drag = { pointerId: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
    dragGhost = envelope.cloneNode(true);
    dragGhost.removeAttribute('data-day23-envelope');
    dragGhost.querySelectorAll('button').forEach(button => { button.tabIndex = -1; });
    dragGhost.classList.add('is-dragging');
    dragGhost.setAttribute('aria-hidden', 'true');
    root.appendChild(dragGhost);
    moveDrag(event);
  }

  function moveDrag(event) {
    if (!drag || event.pointerId !== drag.pointerId || !dragGhost) return;
    event.preventDefault();
    dragGhost.style.left = event.clientX + 'px';
    dragGhost.style.top = event.clientY + 'px';
    const target = mailbox.getBoundingClientRect();
    const over = event.clientX >= target.left && event.clientX <= target.right && event.clientY >= target.top && event.clientY <= target.bottom;
    mailbox.classList.toggle('is-target', over);
  }

  function endDrag(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const target = mailbox.getBoundingClientRect();
    const dropped = event.clientX >= target.left && event.clientX <= target.right && event.clientY >= target.top && event.clientY <= target.bottom;
    removeDragGhost();
    if (dropped) startSending();
  }

  function removeDragGhost() {
    if (dragGhost) dragGhost.remove();
    dragGhost = null;
    drag = null;
    mailbox.classList.remove('is-target');
  }

  listen(root.querySelector('[data-day23-read]'), 'click', () => {
    state.letterRead = true;
    persist();
    showView('letter');
  });
  listen(root.querySelector('[data-day23-to-wish]'), 'click', () => showView('wish'));
  listen(addWishBtn, 'click', saveWish);
  listen(noWishBtn, 'click', continueWithoutWish);
  listen(root.querySelector('[data-day23-edit-wish]'), 'click', () => { editingWish = true; renderWish(); wishInput.focus(); });
  listen(root.querySelector('[data-day23-delete-wish]'), 'click', deleteWish);
  listen(root.querySelector('[data-day23-continue-wish]'), 'click', () => showView('prepare'));
  listen(foldBtn, 'click', foldLetter);
  listen(sealBtn, 'click', sealEnvelope);
  listen(waxBtn, 'click', sealEnvelope);
  listen(root.querySelector('[data-day23-reread]'), 'click', () => showView('letter'));
  listen(root.querySelector('[data-day23-send]'), 'click', startSending);
  listen(root.querySelector('[data-day23-skip]'), 'click', finishSending);
  listen(root.querySelector('[data-day23-read-again]'), 'click', () => showView('letter'));
  listen(root.querySelector('[data-day23-replay-send]'), 'click', startSending);
  listen(envelope, 'pointerdown', startDrag, { passive: false });
  listen(window, 'pointermove', moveDrag, { passive: false });
  listen(window, 'pointerup', endDrag);
  listen(window, 'pointercancel', endDrag);
  listen(envelope, 'keydown', event => {
    if (state.envelope === 'sealed' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      root.querySelector('[data-day23-send]').focus();
    }
  });

  showView(state.view, false);

  function cleanup() {
    destroyed = true;
    clearSendTimers();
    auxiliaryTimers.forEach(timer => window.clearTimeout(timer));
    auxiliaryTimers.clear();
    removeDragGhost();
    listeners.splice(0).forEach(remove => { try { remove(); } catch (_) {} });
  }

  if (typeof onCleanup === 'function') {
    onCleanup(cleanup);
    return;
  }
  return cleanup;
}
