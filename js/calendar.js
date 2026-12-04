// ==========================================================================
// CALENDAR.JS — Zona horaria de Ecuador (America/Guayaquil) y cuadrícula
// ==========================================================================

import { getSurpriseState, SURPRISE_STATES } from './surprises.js';

const ECUADOR_TZ = 'America/Guayaquil';
const ADVENT_YEAR = 2026;
const ADVENT_MONTH = 12;
const TOTAL_DAYS = 24;

function getLocalPreviewDateCode() {
  if (typeof window === 'undefined') return null;
  const host = window.location.hostname;
  if (host !== 'localhost' && host !== '127.0.0.1') return null;
  const param = new URLSearchParams(window.location.search).get('previewDate');
  if (!param) return null;
  const match = param.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  return Number(match[1]) * 10000 + Number(match[2]) * 100 + Number(match[3]);
}

export function getEcuadorDateCode(now = new Date()) {
  const preview = getLocalPreviewDateCode();
  if (preview !== null) return preview;

  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: ECUADOR_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(now);

  const f = Object.fromEntries(parts.map(x => [x.type, x.value]));
  return Number(f.year) * 10000 + Number(f.month) * 100 + Number(f.day);
}

export function isDayUnlocked(day, todayCode) {
  return todayCode >= ADVENT_YEAR * 10000 + ADVENT_MONTH * 100 + day;
}

export function initCalendar({ surprises, onLogout }) {
  const calendarApp = document.getElementById('calendar-app');
  const grid = document.getElementById('grid');
  const logoutBtn = document.getElementById('logout-btn');
  const todayCode = getEcuadorDateCode();

  grid.innerHTML = '';

  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const unlocked = isDayUnlocked(d, todayCode);
    const state = getSurpriseState(d, unlocked);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'door' + (unlocked ? ' ready' : '');
    b.dataset.day = String(d);
    b.dataset.state = state;
    b.innerHTML = d + '<span>' + (unlocked ? '✦ Abrir' : '🔒') + '</span>';

    const ariaEstado = state === SURPRISE_STATES.LOCKED
      ? ', aún cerrado'
      : state === SURPRISE_STATES.AVAILABLE
        ? ', abrir sorpresa'
        : ', sorpresa en preparación';
    b.setAttribute('aria-label', 'Día ' + d + ariaEstado);

    b.onclick = () => surprises.openDay(d, { isUnlocked: unlocked });
    grid.append(b);
  }

  logoutBtn.onclick = () => {
    surprises.closeModal();
    calendarApp.hidden = true;
    onLogout();
  };

  return {
    showCalendar() {
      calendarApp.hidden = false;
      window.scrollTo(0, 0);
    },
    hideCalendar() {
      surprises.closeModal();
      calendarApp.hidden = true;
    }
  };
}
