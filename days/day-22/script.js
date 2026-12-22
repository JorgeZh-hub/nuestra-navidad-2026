// DAY 22 — Nuestra pequeña pastelería navideña
// Un único motor Canvas, coordenadas normalizadas y limpieza completa al cerrar.

export const STORAGE_KEY = 'nuestra_navidad_2026_day22_bakery_v1';

const LOGICAL_W = 600;
const LOGICAL_H = 460;
const COOKIE_IDS = ['heart', 'star', 'tree', 'gingerbread'];
const COOKIE_NAMES = {
  heart: 'Corazón',
  star: 'Estrella',
  tree: 'Arbolito de Navidad',
  gingerbread: 'Muñeco de jengibre'
};

const TOOLS = [
  { id: 'white', label: 'Glaseado blanco', color: '#fff9e9', kind: 'line', size: 13 },
  { id: 'pink', label: 'Glaseado rosado', color: '#f2a1b2', kind: 'line', size: 13 },
  { id: 'red', label: 'Glaseado rojo', color: '#c83b4f', kind: 'line', size: 13 },
  { id: 'green', label: 'Glaseado verde', color: '#3d7655', kind: 'line', size: 13 },
  { id: 'chocolate', label: 'Chocolate', color: '#5c3022', kind: 'line', size: 14 },
  { id: 'sprinkles', label: 'Chispitas', color: 'multicolor', kind: 'sprinkle', size: 8 },
  { id: 'gold-stars', label: 'Estrellitas doradas', color: '#e1b13f', kind: 'star', size: 15 },
  { id: 'hearts', label: 'Corazoncitos', color: '#d64965', kind: 'heart', size: 14 },
  { id: 'pencil', label: 'Lápiz de glaseado', color: '#fff7df', kind: 'line', size: 5 }
];

const RIBBONS = {
  red: '#a7273c', green: '#286149', gold: '#c18d2e', pink: '#d78394'
};

function freshCookies() {
  return Object.fromEntries(COOKIE_IDS.map(id => [id, { done: false, ops: [] }]));
}

function freshState() {
  return { version: 1, stage: 'intro', selected: 'heart', baked: false, ribbon: 'red', boxClosed: false, cookies: freshCookies() };
}

function validPoint(point) {
  return point && Number.isFinite(point.x) && Number.isFinite(point.y) && point.x >= 0 && point.x <= 1 && point.y >= 0 && point.y <= 1;
}

function sanitizeOperation(op) {
  if (!op || typeof op !== 'object') return null;
  const tool = TOOLS.find(item => item.id === op.tool);
  if (!tool) return null;
  const points = Array.isArray(op.points) ? op.points.slice(0, 900).filter(validPoint).map(p => ({ x: +p.x.toFixed(4), y: +p.y.toFixed(4) })) : [];
  if (!points.length) return null;
  return { tool: tool.id, points };
}

function readState() {
  const fallback = freshState();
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!parsed || parsed.version !== 1 || !parsed.cookies) return fallback;
    COOKIE_IDS.forEach(id => {
      const cookie = parsed.cookies[id];
      if (!cookie) return;
      fallback.cookies[id] = {
        done: Boolean(cookie.done),
        ops: Array.isArray(cookie.ops) ? cookie.ops.slice(0, 180).map(sanitizeOperation).filter(Boolean) : []
      };
    });
    fallback.selected = COOKIE_IDS.includes(parsed.selected) ? parsed.selected : 'heart';
    fallback.baked = Boolean(parsed.baked) && COOKIE_IDS.every(id => fallback.cookies[id].done);
    fallback.ribbon = RIBBONS[parsed.ribbon] ? parsed.ribbon : 'red';
    fallback.boxClosed = Boolean(parsed.boxClosed);
    const allowedStages = ['intro', 'choose', 'decorate', 'oven', 'box', 'final'];
    fallback.stage = allowedStages.includes(parsed.stage) ? parsed.stage : 'intro';
    if (fallback.stage === 'box' || fallback.stage === 'final') {
      fallback.stage = fallback.baked ? fallback.stage : 'choose';
    }
    if (fallback.stage === 'oven' && !COOKIE_IDS.every(id => fallback.cookies[id].done)) fallback.stage = 'choose';
    return fallback;
  } catch (_) {
    return fallback;
  }
}

function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
}

function removeState() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
}

function makeCookiePath(id, width = LOGICAL_W, height = LOGICAL_H) {
  const sx = width / LOGICAL_W;
  const sy = height / LOGICAL_H;
  const path = new Path2D();
  if (id === 'heart') {
    path.moveTo(300 * sx, 382 * sy);
    path.bezierCurveTo(258 * sx, 342 * sy, 124 * sx, 247 * sy, 124 * sx, 151 * sy);
    path.bezierCurveTo(124 * sx, 70 * sy, 226 * sx, 47 * sy, 300 * sx, 125 * sy);
    path.bezierCurveTo(374 * sx, 47 * sy, 476 * sx, 70 * sy, 476 * sx, 151 * sy);
    path.bezierCurveTo(476 * sx, 247 * sy, 342 * sx, 342 * sy, 300 * sx, 382 * sy);
  } else if (id === 'star') {
    const cx = 300 * sx, cy = 225 * sy;
    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const radius = (i % 2 ? 82 : 182);
      const x = cx + Math.cos(angle) * radius * sx;
      const y = cy + Math.sin(angle) * radius * sy;
      if (i === 0) path.moveTo(x, y); else path.lineTo(x, y);
    }
    path.closePath();
  } else if (id === 'tree') {
    path.moveTo(300 * sx, 45 * sy); path.lineTo(205 * sx, 168 * sy); path.lineTo(250 * sx, 168 * sy);
    path.lineTo(157 * sx, 283 * sy); path.lineTo(225 * sx, 283 * sy); path.lineTo(145 * sx, 383 * sy);
    path.lineTo(260 * sx, 383 * sy); path.lineTo(260 * sx, 421 * sy); path.lineTo(340 * sx, 421 * sy);
    path.lineTo(340 * sx, 383 * sy); path.lineTo(455 * sx, 383 * sy); path.lineTo(375 * sx, 283 * sy);
    path.lineTo(443 * sx, 283 * sy); path.lineTo(350 * sx, 168 * sy); path.lineTo(395 * sx, 168 * sy); path.closePath();
  } else {
    path.arc(300 * sx, 91 * sy, 60 * Math.min(sx, sy), 0, Math.PI * 2);
    path.moveTo(254 * sx, 132 * sy); path.bezierCurveTo(224 * sx, 142 * sy, 184 * sx, 164 * sy, 128 * sx, 202 * sy);
    path.lineTo(166 * sx, 260 * sy); path.lineTo(233 * sx, 218 * sy); path.lineTo(233 * sx, 315 * sy);
    path.lineTo(187 * sx, 402 * sy); path.lineTo(252 * sx, 425 * sy); path.lineTo(300 * sx, 344 * sy);
    path.lineTo(348 * sx, 425 * sy); path.lineTo(413 * sx, 402 * sy); path.lineTo(367 * sx, 315 * sy);
    path.lineTo(367 * sx, 218 * sy); path.lineTo(434 * sx, 260 * sy); path.lineTo(472 * sx, 202 * sy);
    path.bezierCurveTo(416 * sx, 164 * sy, 376 * sx, 142 * sy, 346 * sx, 132 * sy); path.closePath();
  }
  return path;
}

function starPath(ctx, x, y, radius) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + i * Math.PI / 5;
    const r = i % 2 ? radius * .43 : radius;
    const px = x + Math.cos(angle) * r, py = y + Math.sin(angle) * r;
    if (!i) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function heartPath(ctx, x, y, radius) {
  ctx.beginPath();
  ctx.moveTo(x, y + radius * .7);
  ctx.bezierCurveTo(x - radius * 1.3, y, x - radius * .8, y - radius, x, y - radius * .25);
  ctx.bezierCurveTo(x + radius * .8, y - radius, x + radius * 1.3, y, x, y + radius * .7);
  ctx.closePath();
}

function renderCookie(ctx, id, ops, options = {}) {
  const width = options.width || ctx.canvas.width;
  const height = options.height || ctx.canvas.height;
  ctx.clearRect(0, 0, width, height);
  if (options.background) {
    ctx.fillStyle = options.background;
    ctx.fillRect(0, 0, width, height);
  }
  const sx = width / LOGICAL_W, sy = height / LOGICAL_H;
  const path = makeCookiePath(id, width, height);
  ctx.save();
  ctx.shadowColor = 'rgba(50, 27, 12, .38)'; ctx.shadowBlur = 20 * sx; ctx.shadowOffsetY = 9 * sy;
  const gradient = ctx.createLinearGradient(0, 50 * sy, 0, 420 * sy);
  gradient.addColorStop(0, options.baked ? '#e4a75d' : '#efbd78');
  gradient.addColorStop(1, options.baked ? '#b96932' : '#ca7b3e');
  ctx.fillStyle = gradient; ctx.fill(path); ctx.restore();
  ctx.save(); ctx.strokeStyle = options.baked ? '#8e4c29' : '#a86035'; ctx.lineWidth = 7 * Math.min(sx, sy); ctx.lineJoin = 'round'; ctx.stroke(path); ctx.restore();
  ctx.save(); ctx.clip(path);
  ctx.globalAlpha = .16; ctx.fillStyle = '#6f351f';
  [[.28,.3],[.67,.26],[.38,.65],[.73,.67],[.54,.48]].forEach(([x,y]) => { ctx.beginPath(); ctx.arc(x*width,y*height,4*Math.min(sx,sy),0,Math.PI*2); ctx.fill(); });
  ctx.globalAlpha = 1;
  ops.forEach(op => {
    const tool = TOOLS.find(item => item.id === op.tool); if (!tool) return;
    if (tool.kind === 'line') {
      ctx.beginPath(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = tool.color; ctx.lineWidth = tool.size * Math.min(sx, sy);
      op.points.forEach((point, index) => { const x = point.x * width, y = point.y * height; if (!index) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      if (op.points.length === 1) { const p = op.points[0]; ctx.arc(p.x*width,p.y*height,tool.size*.5*Math.min(sx,sy),0,Math.PI*2); ctx.fillStyle = tool.color; ctx.fill(); } else ctx.stroke();
    } else {
      op.points.forEach((point, index) => {
        const x = point.x * width, y = point.y * height, size = tool.size * Math.min(sx,sy);
        if (tool.kind === 'sprinkle') {
          const colors = ['#e64b5f','#3f8062','#f0c04b','#ffffff','#5785bd'];
          ctx.save(); ctx.translate(x,y); ctx.rotate((index * 1.9 + x) % Math.PI); ctx.fillStyle = colors[Math.abs(Math.round(x+y+index)) % colors.length]; ctx.fillRect(-size, -size/4, size*2, size/2); ctx.restore();
        } else if (tool.kind === 'star') { starPath(ctx,x,y,size); ctx.fillStyle = tool.color; ctx.fill(); }
        else { heartPath(ctx,x,y,size); ctx.fillStyle = tool.color; ctx.fill(); }
      });
    }
  });
  ctx.restore();
}

function setupCanvas(canvas, cssWidth, cssHeight) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.round(cssWidth * dpr));
  const height = Math.max(1, Math.round(cssHeight * dpr));
  if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
  return { ctx: canvas.getContext('2d'), width, height };
}

export function init({ container, modal, onCleanup }) {
  const root = container.querySelector('[data-day22-root]');
  if (!root) return;
  let state = readState();
  let activeTool = TOOLS[0];
  let currentOp = null;
  let pointerId = null;
  let bakeTimer = null;
  let resizeFrame = null;
  let destroyed = false;
  const listeners = [];
  const views = Object.fromEntries(Array.from(root.querySelectorAll('[data-day22-view]')).map(el => [el.dataset.day22View, el]));
  const editor = root.querySelector('[data-day22-editor]');
  const toolWrap = root.querySelector('[data-day22-tools]');
  const cookieGrid = root.querySelector('[data-day22-cookie-grid]');
  const tray = root.querySelector('[data-day22-tray]');
  const boxCookies = root.querySelector('[data-day22-box-cookies]');
  const gift = root.querySelector('[data-day22-gift]');
  const oven = root.querySelector('[data-day22-oven]');
  const ovenView = views.oven;
  const bakeStatus = root.querySelector('[data-day22-bake-status]');

  function listen(target, type, fn, options) {
    if (!target) return;
    target.addEventListener(type, fn, options);
    listeners.push(() => target.removeEventListener(type, fn, options));
  }

  function persist() { saveState(state); }
  function allDone() { return COOKIE_IDS.every(id => state.cookies[id].done); }

  function showView(name, shouldPersist = true) {
    Object.entries(views).forEach(([id, element]) => { element.hidden = id !== name; });
    state.stage = name;
    if (shouldPersist) persist();
    if (modal) modal.scrollTop = 0;
    if (name === 'choose') renderChooser();
    if (name === 'decorate') { root.querySelector('[data-day22-cookie-name]').textContent = COOKIE_NAMES[state.selected]; requestAnimationFrame(renderEditor); }
    if (name === 'oven') renderTray();
    if (name === 'box') renderBox();
  }

  function renderEditor() {
    if (views.decorate.hidden || destroyed) return;
    const rect = editor.getBoundingClientRect();
    const { ctx, width, height } = setupCanvas(editor, rect.width || 500, rect.height || (rect.width * LOGICAL_H / LOGICAL_W));
    renderCookie(ctx, state.selected, state.cookies[state.selected].ops, { width, height, baked: state.baked });
  }

  function makePreview(id, parent, baked = state.baked) {
    const canvas = document.createElement('canvas');
    canvas.width = 360; canvas.height = 270;
    parent.appendChild(canvas);
    renderCookie(canvas.getContext('2d'), id, state.cookies[id].ops, { width: 360, height: 270, baked });
    return canvas;
  }

  function renderChooser() {
    cookieGrid.innerHTML = '';
    COOKIE_IDS.forEach(id => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'day22-cookie-card' + (state.cookies[id].done ? ' is-ready' : '');
      button.dataset.cookieId = id;
      makePreview(id, button, false);
      const name = document.createElement('strong'); name.textContent = COOKIE_NAMES[id]; button.appendChild(name);
      const status = document.createElement('span'); status.textContent = state.cookies[id].done ? 'Preparada · tocar para editar' : 'Pendiente'; button.appendChild(status);
      cookieGrid.appendChild(button);
    });
    root.querySelector('[data-day22-to-oven]').hidden = !allDone();
  }

  function renderTray() {
    tray.innerHTML = '';
    COOKIE_IDS.forEach(id => makePreview(id, tray, state.baked));
  }

  function renderBox() {
    boxCookies.innerHTML = '';
    COOKIE_IDS.forEach(id => makePreview(id, boxCookies, true));
    gift.dataset.ribbon = state.ribbon;
    gift.classList.toggle('is-closed', state.boxClosed);
    root.querySelector('[data-day22-toggle-box]').textContent = state.boxClosed ? 'Abrir la caja' : 'Cerrar la caja';
    root.querySelector('[data-day22-download]').disabled = state.boxClosed;
    root.querySelectorAll('[data-ribbon-id]').forEach(btn => btn.classList.toggle('is-active', btn.dataset.ribbonId === state.ribbon));
  }

  TOOLS.forEach(tool => {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'day22-tool'; button.dataset.toolId = tool.id; button.title = tool.label;
    const swatch = document.createElement('span'); swatch.className = 'day22-swatch';
    swatch.style.setProperty('--day22-swatch', tool.color === 'multicolor' ? 'conic-gradient(#e64b5f,#f0c04b,#3f8062,#5785bd,#e64b5f)' : tool.color);
    const label = document.createElement('span'); label.textContent = tool.label;
    button.append(swatch, label); toolWrap.appendChild(button);
  });

  const ribbonWrap = root.querySelector('[data-day22-ribbons]');
  Object.entries(RIBBONS).forEach(([id, color]) => {
    const labels = { red: 'Rojo', green: 'Verde', gold: 'Dorado', pink: 'Rosado' };
    const button = document.createElement('button'); button.type = 'button'; button.className = 'day22-ribbon'; button.dataset.ribbonId = id; button.title = labels[id]; button.setAttribute('aria-label', 'Lazo ' + labels[id]); button.style.setProperty('--day22-ribbon-color', color); ribbonWrap.appendChild(button);
  });

  function selectTool(id) {
    activeTool = TOOLS.find(tool => tool.id === id) || TOOLS[0];
    toolWrap.querySelectorAll('[data-tool-id]').forEach(btn => btn.classList.toggle('is-active', btn.dataset.toolId === activeTool.id));
    root.querySelector('[data-day22-tool-hint]').textContent = activeTool.kind === 'line' ? 'Dibuja con el dedo o el ratón sobre la galletita.' : 'Toca la galletita para colocar cada adorno.';
  }
  selectTool(activeTool.id);

  function normalizedPoint(event) {
    const rect = editor.getBoundingClientRect();
    return { x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)), y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)) };
  }

  function pointIsInside(point) {
    const path = makeCookiePath(state.selected, LOGICAL_W, LOGICAL_H);
    const test = document.createElement('canvas').getContext('2d');
    return test.isPointInPath(path, point.x * LOGICAL_W, point.y * LOGICAL_H);
  }

  function beginDraw(event) {
    if (pointerId !== null) return;
    const point = normalizedPoint(event);
    if (!pointIsInside(point)) return;
    event.preventDefault(); pointerId = event.pointerId;
    try { editor.setPointerCapture?.(pointerId); } catch (_) {}
    currentOp = { tool: activeTool.id, points: [point] };
    if (activeTool.kind !== 'line') finishDraw(event);
    else renderLive();
  }

  function moveDraw(event) {
    if (event.pointerId !== pointerId || !currentOp || activeTool.kind !== 'line') return;
    event.preventDefault(); const point = normalizedPoint(event);
    const last = currentOp.points[currentOp.points.length - 1];
    if (Math.hypot(point.x - last.x, point.y - last.y) < .006) return;
    currentOp.points.push(point); renderLive();
  }

  function renderLive() {
    const ops = currentOp ? [...state.cookies[state.selected].ops, currentOp] : state.cookies[state.selected].ops;
    const ctx = editor.getContext('2d'); renderCookie(ctx, state.selected, ops, { width: editor.width, height: editor.height, baked: state.baked });
  }

  function finishDraw(event) {
    if (!currentOp || (event.pointerId !== undefined && event.pointerId !== pointerId)) return;
    if (currentOp.points.length) state.cookies[state.selected].ops.push(sanitizeOperation(currentOp));
    currentOp = null; pointerId = null; persist(); renderEditor(); syncUndo();
  }

  function syncUndo() {
    const empty = state.cookies[state.selected].ops.length === 0;
    root.querySelector('[data-day22-undo]').disabled = empty;
    root.querySelector('[data-day22-clear]').disabled = empty;
  }

  function downloadBox() {
    const canvas = document.createElement('canvas'); canvas.width = 1600; canvas.height = 1200;
    const ctx = canvas.getContext('2d');
    const bg = ctx.createLinearGradient(0,0,0,1200); bg.addColorStop(0,'#173e30'); bg.addColorStop(1,'#0e281f'); ctx.fillStyle = bg; ctx.fillRect(0,0,1600,1200);
    ctx.fillStyle = '#f3deb2'; ctx.strokeStyle = '#b47742'; ctx.lineWidth = 28; roundRect(ctx, 120, 115, 1360, 950, 55); ctx.fill(); ctx.stroke();
    ctx.fillStyle = RIBBONS[state.ribbon]; ctx.fillRect(745,115,110,950); ctx.fillRect(120,560,1360,100);
    const positions = [[200,180],[820,180],[200,650],[820,650]];
    COOKIE_IDS.forEach((id,index) => {
      const off = document.createElement('canvas'); off.width = 580; off.height = 400;
      renderCookie(off.getContext('2d'), id, state.cookies[id].ops, { width:580, height:400, baked:true });
      ctx.drawImage(off, positions[index][0], positions[index][1], 580, 400);
    });
    ctx.save(); ctx.translate(1270,920); ctx.rotate(-.04); ctx.fillStyle='#fffaf0'; ctx.strokeStyle='#c29a55'; ctx.lineWidth=9; roundRect(ctx,-220,-95,360,180,20); ctx.fill(); ctx.stroke();
    ctx.textAlign='center'; ctx.fillStyle='#92283b'; ctx.font='bold 56px Georgia, serif'; ctx.fillText('K & J',-40,-22); ctx.fillStyle='#315b47'; ctx.font='bold 32px Georgia, serif'; ctx.fillText('Navidad 2026',-40,38); ctx.restore();
    ctx.fillStyle='#f6dd91'; ctx.font='bold 48px Georgia, serif'; ctx.textAlign='center'; ctx.fillText('Nuestra pequeña pastelería navideña',800,1145);
    const link = document.createElement('a'); link.download='Nuestras-galletitas-KyJ-2026.png'; link.href=canvas.toDataURL('image/png'); document.body.appendChild(link); link.click(); link.remove();
  }

  function roundRect(ctx,x,y,w,h,r) {
    ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath();
  }

  function startBake() {
    if (!allDone() || bakeTimer) return;
    root.querySelector('[data-day22-bake]').disabled = true; root.querySelector('[data-day22-edit-all]').disabled = true;
    ovenView.classList.add('is-baking'); oven.classList.add('is-open'); bakeStatus.textContent = 'La bandeja entra al horno…';
    setTimeoutSafe(() => { oven.classList.remove('is-open'); oven.classList.add('is-hot'); bakeStatus.textContent = 'Horneando con mucho cuidado… 5'; }, 650);
    let remaining = 5;
    const started = Date.now();
    bakeTimer = window.setInterval(() => {
      remaining = Math.max(0, 5 - Math.floor((Date.now() - started) / 1000));
      if (remaining > 0) bakeStatus.textContent = 'Horneando con mucho cuidado… ' + remaining;
      if (Date.now() - started >= 5000) finishBake();
    }, 200);
  }

  function finishBake() {
    if (bakeTimer) clearInterval(bakeTimer); bakeTimer = null;
    state.baked = true; state.stage = 'box'; persist(); oven.classList.remove('is-hot'); oven.classList.add('is-open'); bakeStatus.textContent = '¡Listas las galletitas de mi doctorita!';
    setTimeoutSafe(() => showView('box'), 850);
  }

  const pendingTimeouts = new Set();
  function setTimeoutSafe(fn, delay) { const id = window.setTimeout(() => { pendingTimeouts.delete(id); if (!destroyed) fn(); }, delay); pendingTimeouts.add(id); return id; }

  listen(root.querySelector('[data-day22-start]'), 'click', () => showView('choose'));
  listen(cookieGrid, 'click', event => { const card = event.target.closest('[data-cookie-id]'); if (!card) return; state.selected = card.dataset.cookieId; showView('decorate'); syncUndo(); });
  listen(root.querySelector('[data-day22-to-oven]'), 'click', () => showView('oven'));
  listen(toolWrap, 'click', event => { const btn = event.target.closest('[data-tool-id]'); if (btn) selectTool(btn.dataset.toolId); });
  listen(editor, 'pointerdown', beginDraw, { passive: false }); listen(editor, 'pointermove', moveDraw, { passive: false }); listen(editor, 'pointerup', finishDraw); listen(editor, 'pointercancel', finishDraw);
  listen(root.querySelector('[data-day22-undo]'), 'click', () => { state.cookies[state.selected].ops.pop(); persist(); renderEditor(); syncUndo(); });
  listen(root.querySelector('[data-day22-clear]'), 'click', () => { state.cookies[state.selected].ops = []; persist(); renderEditor(); syncUndo(); });
  listen(root.querySelector('[data-day22-back]'), 'click', () => showView('choose'));
  listen(root.querySelector('[data-day22-save]'), 'click', () => { state.cookies[state.selected].done = true; persist(); showView('choose'); });
  listen(root.querySelector('[data-day22-edit-all]'), 'click', () => showView('choose'));
  listen(root.querySelector('[data-day22-bake]'), 'click', startBake);
  listen(ribbonWrap, 'click', event => { const btn = event.target.closest('[data-ribbon-id]'); if (!btn) return; state.ribbon = btn.dataset.ribbonId; persist(); renderBox(); });
  listen(root.querySelector('[data-day22-toggle-box]'), 'click', () => { state.boxClosed = !state.boxClosed; persist(); renderBox(); });
  listen(root.querySelector('[data-day22-download]'), 'click', downloadBox);
  listen(root.querySelector('[data-day22-finish]'), 'click', () => showView('final'));
  listen(root.querySelector('[data-day22-replay]'), 'click', () => { removeState(); state = freshState(); showView('intro', false); });
  listen(window, 'resize', () => { cancelAnimationFrame(resizeFrame); resizeFrame = requestAnimationFrame(renderEditor); });

  showView(state.stage, false); syncUndo();

  function cleanup() {
    destroyed = true;
    listeners.splice(0).forEach(off => { try { off(); } catch (_) {} });
    pendingTimeouts.forEach(id => clearTimeout(id)); pendingTimeouts.clear();
    if (bakeTimer) clearInterval(bakeTimer);
    cancelAnimationFrame(resizeFrame);
    try { if (pointerId !== null) editor.releasePointerCapture?.(pointerId); } catch (_) {}
  }

  if (typeof onCleanup === 'function') { onCleanup(cleanup); return; }
  return cleanup;
}
