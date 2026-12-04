// ==========================================================================
// ACCESS.JS — Pantalla romántica de acceso, validación SHA-256 y sesión
// ==========================================================================

export const STORAGE_KEY = 'nuestra_navidad_2026_acceso';
export const STORAGE_VALUE = 'confirmada_v1';

const MENSAJES_ERROR = [
  '¿Segura que eres mi niña? 👀',
  'Mmm... piensa un poquito más.',
  'Intentemos otra vez, mi amor.'
];

const MENSAJES_ACIERTO = [
  '¡Muy bien, preciosa!',
  '¡Sabía que eras tú!',
  'Cada vez estás más cerca de tu sorpresa.'
];

export const PREGUNTAS = [
  {
    pregunta: '¿Cuál es la fecha de tu cumpleaños?',
    tipo: 'text',
    placeholder: 'DD-MM-AAAA',
    ayuda: 'Formato: DD-MM-AAAA (también puedes usar /).',
    normalizar: 'date',
    salt: 'nn26:q1:8d4a2f91c3',
    hash: '4bd5a049565f7346a97c526b9c8021b6a6695a030d042bb398b70a660c81ac1d'
  },
  {
    pregunta: '¿Qué fecha te escribí por primera vez?',
    tipo: 'choice',
    opciones: [
      '18 de septiembre de 2023',
      '28 de septiembre de 2023',
      '28 de octubre de 2023',
      '19 de septiembre de 2023'
    ],
    normalizar: 'text',
    salt: 'nn26:q2:e19b7c40a5',
    hash: '4ad4b03b53c39ca5abe82c3f77c4607d742285de261d7109901f12a7ab9d79e1'
  },
  {
    pregunta: '¿Qué día nos hicimos novios?',
    tipo: 'choice',
    opciones: [
      '19 de agosto de 2026',
      '28 de septiembre de 2026',
      '19 de septiembre de 2026',
      '19 de octubre de 2026'
    ],
    normalizar: 'text',
    salt: 'nn26:q3:3f6c1e82b9',
    hash: '778b2581d4c3725d426a2d08b4bc1c4df74fd26c7e4cfbd28fc5309fae4f4e63'
  },
  {
    pregunta: '¿Cómo me tienes registrado en tus contactos?',
    tipo: 'text',
    placeholder: 'Escribe tu respuesta...',
    ayuda: 'Escribe únicamente el nombre, sin emojis ni corazones.',
    normalizar: 'text',
    salt: 'nn26:q4:4c8f1b63e7',
    hash: 'e07fb37eb29d1770f0d9faf987e67dabdcac6bdaad9bc97d206f40eeab84663a'
  },
  {
    pregunta: '¿En dónde fue nuestra primera salida?',
    tipo: 'choice',
    opciones: [
      'Parque El Paraíso',
      'Laguna Guabizhún',
      'Tres Lagunas',
      'Centro histórico'
    ],
    normalizar: 'text',
    salt: 'nn26:q5:c71f8b36e4',
    hash: 'db34c9ea51bbdf04b2c9769ab7843dd66faa3036360cf3eb570c88cff79cd5f2'
  }
];

export function normalizarRespuesta(valor, modo) {
  if (modo === 'date') {
    const limpio = String(valor || '').trim().replace(/\s*[-/.]\s*/g, '-');
    const partes = limpio.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
    if (!partes) return limpio.toLowerCase();
    return partes[1].padStart(2, '0') + '-' + partes[2].padStart(2, '0') + '-' + partes[3];
  }
  return String(valor || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function sha256Fallback(bytes) {
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);
  const W = new Uint32Array(64);
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));
  for (let i = 0; i < paddedLen; i += 64) {
    for (let t = 0; t < 16; t++) W[t] = view.getUint32(i + t * 4, false);
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3);
      const s1 = rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10);
      W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + W[t]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  return H.map(x => x.toString(16).padStart(8, '0')).join('');
}

async function sha256Hex(texto) {
  const bytes = new TextEncoder().encode(texto);
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof crypto.subtle.digest === 'function') {
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return sha256Fallback(bytes);
}

export async function validarPregunta(preguntaObj, respuestaUsuario) {
  const normalizada = normalizarRespuesta(respuestaUsuario, preguntaObj.normalizar);
  if (!normalizada) return false;
  const hashCalculado = await sha256Hex(preguntaObj.salt + ':' + normalizada);
  return hashCalculado === preguntaObj.hash;
}

function mezclar(lista) {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function guardarAcceso(autorizado) {
  try {
    if (autorizado) localStorage.setItem(STORAGE_KEY, STORAGE_VALUE);
    else localStorage.removeItem(STORAGE_KEY);
  } catch (_) {}
}

export function tieneAccesoGuardado() {
  try {
    return localStorage.getItem(STORAGE_KEY) === STORAGE_VALUE;
  } catch (_) {
    return false;
  }
}

export function initAccess({ onEnterCalendar }) {
  const gate = document.getElementById('gate');
  const gateHearts = document.getElementById('gate-hearts');
  const celebrationLayer = document.getElementById('celebration-layer');
  const lockWrap = document.getElementById('lock-wrap');
  const gateIntro = document.getElementById('gate-intro');
  const gateQuiz = document.getElementById('gate-quiz');
  const gateSuccess = document.getElementById('gate-success');
  const progressLabel = document.getElementById('progress-label');
  const progressHearts = document.getElementById('progress-hearts');
  const progressBar = document.getElementById('progress-bar');
  const progressFill = document.getElementById('progress-fill');
  const questionStage = document.getElementById('question-stage');
  const questionText = document.getElementById('question-text');
  const questionHelp = document.getElementById('question-help');
  const textAnswerWrap = document.getElementById('text-answer-wrap');
  const answerInput = document.getElementById('answer-input');
  const submitBtn = document.getElementById('submit-btn');
  const optionsList = document.getElementById('options-list');
  const feedback = document.getElementById('feedback');
  const quizForm = document.getElementById('quiz-form');

  let indicePregunta = 0;
  let bloqueadoTransicion = false;
  let indiceError = 0;
  let indiceAcierto = 0;

  function siguienteMensaje(lista, tipo) {
    if (tipo === 'error') {
      const msg = lista[indiceError % lista.length];
      indiceError++;
      return msg;
    }
    const msg = lista[indiceAcierto % lista.length];
    indiceAcierto++;
    return msg;
  }

  function actualizarProgreso(resueltas) {
    const total = PREGUNTAS.length;
    const numeroVisible = Math.min(indicePregunta + 1, total);
    progressLabel.textContent = 'Pregunta ' + numeroVisible + ' de ' + total;
    progressBar.setAttribute('aria-valuenow', String(resueltas));
    progressFill.style.width = ((resueltas / total) * 100) + '%';
    progressHearts.textContent = Array.from({ length: total }, (_, i) => (i < resueltas ? '❤️' : '♡')).join(' ');
  }

  function sacudirCandado() {
    lockWrap.classList.remove('is-shaking');
    void lockWrap.offsetWidth;
    lockWrap.classList.add('is-shaking');
  }

  function mostrarFeedback(texto, tipo) {
    feedback.textContent = texto;
    feedback.className = 'feedback ' + (tipo === 'success' ? 'is-success' : tipo === 'error' ? 'is-error' : '');
  }

  function renderizarPregunta() {
    const p = PREGUNTAS[indicePregunta];
    bloqueadoTransicion = false;
    actualizarProgreso(indicePregunta);
    mostrarFeedback('', '');

    questionStage.style.animation = 'none';
    void questionStage.offsetWidth;
    questionStage.style.animation = '';

    questionText.textContent = p.pregunta;
    if (p.ayuda) {
      questionHelp.textContent = p.ayuda;
      questionHelp.hidden = false;
    } else {
      questionHelp.textContent = '';
      questionHelp.hidden = true;
    }

    if (p.tipo === 'text') {
      optionsList.hidden = true;
      optionsList.innerHTML = '';
      textAnswerWrap.hidden = false;
      answerInput.value = '';
      answerInput.disabled = false;
      answerInput.placeholder = p.placeholder || '';
      submitBtn.disabled = false;
      setTimeout(() => answerInput.focus(), 60);
    } else {
      textAnswerWrap.hidden = true;
      optionsList.hidden = false;
      optionsList.innerHTML = '';
      mezclar(p.opciones).forEach(opcion => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.textContent = opcion;
        btn.onclick = () => procesarIntento(opcion, btn);
        optionsList.append(btn);
      });
    }
  }

  function lanzarCelebracion() {
    celebrationLayer.innerHTML = '';
    const simbolos = ['❤️', '✨', '💖', '⭐', '♡', '🎄'];
    for (let i = 0; i < 34; i++) {
      const el = document.createElement('span');
      el.className = 'burst-item';
      el.textContent = simbolos[i % simbolos.length];
      el.style.left = (25 + Math.random() * 50) + 'vw';
      el.style.top = (28 + Math.random() * 34) + 'vh';
      el.style.setProperty('--dx', ((Math.random() - 0.5) * 260) + 'px');
      el.style.setProperty('--dy', (-90 - Math.random() * 220) + 'px');
      el.style.setProperty('--rot', ((Math.random() - 0.5) * 140) + 'deg');
      el.style.animationDelay = (Math.random() * 0.45) + 's';
      celebrationLayer.append(el);
    }
    setTimeout(() => { celebrationLayer.innerHTML = ''; }, 3000);
  }

  function mostrarExito() {
    guardarAcceso(true);
    gateQuiz.hidden = true;
    gateSuccess.hidden = false;
    lockWrap.classList.add('is-unlocked');
    lanzarCelebracion();
  }

  async function procesarIntento(respuesta, botonOpcion) {
    if (bloqueadoTransicion) return;
    const p = PREGUNTAS[indicePregunta];
    const esCorrecta = await validarPregunta(p, respuesta);

    if (!esCorrecta) {
      sacudirCandado();
      mostrarFeedback(siguienteMensaje(MENSAJES_ERROR, 'error'), 'error');
      if (botonOpcion) {
        botonOpcion.classList.remove('is-wrong');
        void botonOpcion.offsetWidth;
        botonOpcion.classList.add('is-wrong');
      } else {
        answerInput.focus();
      }
      return;
    }

    bloqueadoTransicion = true;
    if (botonOpcion) {
      botonOpcion.classList.remove('is-wrong');
      botonOpcion.classList.add('is-correct');
      Array.from(optionsList.children).forEach(b => { b.disabled = true; });
    } else {
      answerInput.disabled = true;
      submitBtn.disabled = true;
    }

    const resueltas = indicePregunta + 1;
    actualizarProgreso(resueltas);
    mostrarFeedback(siguienteMensaje(MENSAJES_ACIERTO, 'success'), 'success');

    setTimeout(() => {
      indicePregunta++;
      if (indicePregunta >= PREGUNTAS.length) {
        mostrarExito();
      } else {
        renderizarPregunta();
      }
    }, 900);
  }

  function showGate() {
    guardarAcceso(false);
    indicePregunta = 0;
    bloqueadoTransicion = false;
    lockWrap.classList.remove('is-unlocked', 'is-shaking');
    gateSuccess.hidden = true;
    gateQuiz.hidden = true;
    gateIntro.hidden = false;
    gate.hidden = false;
    gateHearts.hidden = false;
    window.scrollTo(0, 0);
  }

  function hideGate() {
    gate.hidden = true;
    gateHearts.hidden = true;
  }

  document.getElementById('start-quiz').onclick = () => {
    gateIntro.hidden = true;
    gateQuiz.hidden = false;
    indicePregunta = 0;
    renderizarPregunta();
  };

  quizForm.addEventListener('submit', e => {
    e.preventDefault();
    if (PREGUNTAS[indicePregunta] && PREGUNTAS[indicePregunta].tipo === 'text') {
      procesarIntento(answerInput.value, null);
    }
  });

  document.getElementById('enter-calendar').onclick = () => {
    hideGate();
    onEnterCalendar();
  };

  // Corazones sutiles en la pantalla de acceso
  for (let i = 0; i < 12; i++) {
    const h = document.createElement('span');
    h.className = 'float-heart';
    h.textContent = i % 3 === 0 ? '♡' : '❤';
    h.style.left = (4 + Math.random() * 92) + 'vw';
    h.style.fontSize = (10 + Math.random() * 10) + 'px';
    h.style.animationDuration = (9 + Math.random() * 10) + 's';
    h.style.animationDelay = (-Math.random() * 14) + 's';
    gateHearts.append(h);
  }

  if (tieneAccesoGuardado()) {
    hideGate();
    onEnterCalendar();
  }

  return { showGate, hideGate };
}
