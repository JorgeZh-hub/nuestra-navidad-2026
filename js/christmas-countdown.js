// ==========================================================================
// CHRISTMAS-COUNTDOWN.JS — Cuenta regresiva principal para Navidad 2026
// Objetivo exacto: 2026-12-25T00:00:00-05:00 (America/Guayaquil)
// Equivalente UTC: 2026-12-25T05:00:00Z
// ==========================================================================

import { getAppNowMs, getEcuadorParts } from './app-time.js';
import { initPermanentHome } from './permanent-home.js';

export const CHRISTMAS_TARGET_ISO = '2026-12-25T00:00:00-05:00';
const CHRISTMAS_TARGET_MS = Date.parse(CHRISTMAS_TARGET_ISO);

export function getChristmasState(nowMs) {
  if (nowMs < CHRISTMAS_TARGET_MS) return 'countdown';
  const parts = getEcuadorParts(nowMs);
  return parts.year === 2026 && parts.month === 12 && parts.day === 25 ? 'christmas-day' : 'memory';
}

function pad2(value) {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

export function initChristmasCountdown() {
  const section = document.getElementById('christmas-countdown');
  if (!section) {
    return { start() {}, stop() {}, sync() {} };
  }

  const headEl = section.querySelector('[data-cc-head]');
  const timerView = section.querySelector('[data-cc-timer]');
  const footEl = section.querySelector('[data-cc-foot]');
  const celebrationEl = section.querySelector('[data-cc-celebration]');

  const daysEl = section.querySelector('[data-cc-days]');
  const hoursEl = section.querySelector('[data-cc-hours]');
  const minutesEl = section.querySelector('[data-cc-minutes]');
  const secondsEl = section.querySelector('[data-cc-seconds]');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const permanentHome = initPermanentHome();

  let intervalId = null;
  let isActive = false;
  let christmasState = 'countdown';
  let lastTotalSeconds = null;
  const lastRendered = { d: null, h: null, m: null, s: null };

  function stopInterval() {
    if (intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  }

  function setDigit(el, value, key) {
    if (!el || lastRendered[key] === value) return;
    const hadPrevious = lastRendered[key] !== null;
    lastRendered[key] = value;
    el.textContent = value;
    if (hadPrevious && !reducedMotion) {
      el.classList.remove('is-ticking');
      void el.offsetWidth;
      el.classList.add('is-ticking');
    }
  }

  function showChristmasState(nowMs) {
    const state = getChristmasState(nowMs);
    christmasState = state;
    section.classList.add('is-christmas');
    section.classList.toggle('is-christmas-day', state === 'christmas-day');
    section.classList.toggle('is-memory', state === 'memory');
    document.body.classList.add('post-christmas');
    document.body.classList.toggle('after-christmas-memory', state === 'memory');
    if (headEl) headEl.hidden = true;
    if (timerView) timerView.hidden = true;
    if (footEl) footEl.hidden = true;
    if (celebrationEl) celebrationEl.hidden = false;
  }

  function showCountdownState() {
    christmasState = 'countdown';
    section.classList.remove('is-christmas', 'is-christmas-day', 'is-memory');
    document.body.classList.remove('post-christmas', 'after-christmas-memory');
    if (headEl) headEl.hidden = false;
    if (timerView) timerView.hidden = false;
    if (footEl) footEl.hidden = false;
    if (celebrationEl) celebrationEl.hidden = true;
  }

  function render(force = false) {
    const nowMs = getAppNowMs();
    const remainingMs = CHRISTMAS_TARGET_MS - nowMs;

    if (remainingMs <= 0) {
      showChristmasState(nowMs);
      permanentHome.update(nowMs);
      return;
    }

    if (christmasState !== 'countdown') {
      showCountdownState();
    }

    const totalSeconds = Math.ceil(remainingMs / 1000);
    if (!force && totalSeconds === lastTotalSeconds) return;
    lastTotalSeconds = totalSeconds;

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    setDigit(daysEl, pad2(days), 'd');
    setDigit(hoursEl, pad2(hours), 'h');
    setDigit(minutesEl, pad2(minutes), 'm');
    setDigit(secondsEl, pad2(seconds), 's');
  }

  function start() {
    isActive = true;
    render(true);
    stopInterval();
    intervalId = window.setInterval(() => {
      if (!isActive) return;
      render(false);
    }, 250);
  }

  function stop() {
    isActive = false;
    stopInterval();
  }

  function sync() {
    if (!isActive) return;
    render(true);
    if (intervalId === null) {
      start();
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isActive) {
      sync();
    }
  });

  window.addEventListener('focus', () => {
    if (isActive) sync();
  });

  return { start, stop, sync };
}
