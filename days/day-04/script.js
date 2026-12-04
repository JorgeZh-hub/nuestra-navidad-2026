// ==========================================================================
// DAY-04/SCRIPT.JS — Intro animada (<= 4.2s), reproductor YouTube bajo demanda
// y detección real del estado de reproducción para el vinilo
// ==========================================================================

const YOUTUBE_VIDEO_ID = 'lBiP5mkp0fM';
const YOUTUBE_ORIGINS = new Set([
  'https://www.youtube-nocookie.com',
  'https://www.youtube.com'
]);

function buildEmbedUrl() {
  const params = new URLSearchParams({
    enablejsapi: '1',
    rel: '0',
    modestbranding: '1',
    playsinline: '1'
  });
  if (typeof window !== 'undefined' && /^https?:$/.test(window.location.protocol)) {
    params.set('origin', window.location.origin);
  }
  return 'https://www.youtube-nocookie.com/embed/' + YOUTUBE_VIDEO_ID + '?' + params.toString();
}

export function init({ container, modal, onCleanup }) {
  const introStage = container.querySelector('[data-day04-intro]');
  const story = container.querySelector('[data-day04-story]');
  const skipBtn = container.querySelector('[data-day04-skip]');
  const playBtn = container.querySelector('[data-day04-play-btn]');
  const playerShell = container.querySelector('[data-day04-player-shell]');
  const playerFrame = container.querySelector('[data-day04-player-frame]');
  const vinylStage = container.querySelector('[data-day04-vinyl]');
  const statusEl = container.querySelector('[data-day04-player-status]');

  let introTimer = null;
  let handshakeTimer = null;
  let activeIframe = null;
  let playerMounted = false;

  function setPlayingVisual(isPlaying) {
    if (vinylStage) vinylStage.classList.toggle('is-spinning', isPlaying);
  }

  function revelarHistoria() {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (introStage) introStage.hidden = true;
    if (story) story.hidden = false;
    modal.scrollTop = 0;
  }

  function desmontarReproductor() {
    if (handshakeTimer) {
      clearInterval(handshakeTimer);
      handshakeTimer = null;
    }
    setPlayingVisual(false);
    if (activeIframe) {
      try {
        activeIframe.contentWindow?.postMessage(
          JSON.stringify({ event: 'command', func: 'stopVideo', args: [] }),
          '*'
        );
      } catch (_) {}
      activeIframe.src = 'about:blank';
      activeIframe.remove();
      activeIframe = null;
    }
    if (playerFrame) playerFrame.innerHTML = '';
    if (playerShell) playerShell.hidden = true;
    playerMounted = false;
    if (playBtn) playBtn.textContent = '▶ Escucha esta canción conmigo';
    if (statusEl) statusEl.textContent = 'Presiona el botón para escucharla mientras lees.';
  }

  function suscribirEventosYouTube(iframe) {
    let intentos = 0;
    const enviarHandshake = () => {
      intentos++;
      if (!activeIframe || activeIframe !== iframe || intentos > 8) {
        if (handshakeTimer) {
          clearInterval(handshakeTimer);
          handshakeTimer = null;
        }
        return;
      }
      try {
        iframe.contentWindow?.postMessage(
          JSON.stringify({ event: 'listening', id: 4, channel: 'widget' }),
          'https://www.youtube-nocookie.com'
        );
      } catch (_) {}
    };
    enviarHandshake();
    handshakeTimer = setInterval(enviarHandshake, 700);
  }

  function onYouTubeMessage(event) {
    if (!activeIframe || !YOUTUBE_ORIGINS.has(event.origin)) return;
    if (typeof event.data !== 'string') return;
    let payload;
    try {
      payload = JSON.parse(event.data);
    } catch (_) {
      return;
    }
    if (!payload) return;

    if (payload.event === 'onReady' && handshakeTimer) {
      clearInterval(handshakeTimer);
      handshakeTimer = null;
    }

    let state = null;
    if (payload.event === 'onStateChange' && typeof payload.info === 'number') {
      state = payload.info;
    } else if (payload.event === 'infoDelivery' && payload.info && typeof payload.info.playerState === 'number') {
      state = payload.info.playerState;
    }

    if (state !== null) {
      // 1 === PLAYING en la API oficial de YouTube; nunca simular si no está reproduciendo
      setPlayingVisual(state === 1);
      if (statusEl) {
        statusEl.textContent = state === 1
          ? 'Reproduciendo mientras lees tu carta ♡'
          : 'Puedes reproducirla o pausarla cuando quieras.';
      }
    }
  }

  function onPlayButtonClick() {
    if (playerMounted) {
      desmontarReproductor();
      return;
    }
    if (!playerFrame || !playerShell) return;

    const iframe = document.createElement('iframe');
    iframe.src = buildEmbedUrl();
    iframe.title = 'Sabes - Reik (YouTube)';
    iframe.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.loading = 'eager';
    iframe.addEventListener('load', () => suscribirEventosYouTube(iframe), { once: true });

    playerFrame.innerHTML = '';
    playerFrame.append(iframe);
    playerShell.hidden = false;
    activeIframe = iframe;
    playerMounted = true;

    if (playBtn) playBtn.textContent = '■ Ocultar reproductor';
    if (statusEl) statusEl.textContent = 'Dale play en el reproductor y sigue leyendo abajo ♡';
  }

  if (skipBtn) skipBtn.addEventListener('click', revelarHistoria);
  if (playBtn) playBtn.addEventListener('click', onPlayButtonClick);
  window.addEventListener('message', onYouTubeMessage);

  const reduceMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    revelarHistoria();
  } else {
    introTimer = setTimeout(revelarHistoria, 4200);
  }

  const cleanup = () => {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    window.removeEventListener('message', onYouTubeMessage);
    if (skipBtn) skipBtn.removeEventListener('click', revelarHistoria);
    if (playBtn) playBtn.removeEventListener('click', onPlayButtonClick);
    desmontarReproductor();
  };

  return cleanup;
}
