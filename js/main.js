// ==========================================================================
// MAIN.JS — Punto de entrada de la aplicación
// ==========================================================================

import { initAccess } from './access.js';
import { initCalendar } from './calendar.js';
import { createSurpriseController } from './surprises.js';
import { initChristmasCountdown } from './christmas-countdown.js';

function initSnow() {
  for (let i = 0; i < 23; i++) {
    const s = document.createElement('span');
    s.className = 'snow';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = '✦';
    s.style.left = Math.random() * 96 + 'vw';
    s.style.fontSize = (5 + Math.random() * 9) + 'px';
    s.style.animationDuration = (7 + Math.random() * 10) + 's';
    s.style.animationDelay = (-Math.random() * 15) + 's';
    document.body.append(s);
  }
}

function boot() {
  initSnow();

  const surprises = createSurpriseController();
  const christmasCountdown = initChristmasCountdown();
  let accessApi = null;

  const calendarApi = initCalendar({
    surprises,
    onLogout: () => {
      christmasCountdown.stop();
      if (accessApi) accessApi.showGate();
    }
  });

  accessApi = initAccess({
    onEnterCalendar: () => {
      calendarApi.showCalendar();
      christmasCountdown.start();
    }
  });
}

boot();
