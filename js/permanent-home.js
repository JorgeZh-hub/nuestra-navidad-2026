import { getEcuadorParts } from './app-time.js';
import { relationshipDuration } from './relationship-time.js';
import { countdownTo, eventsForTwelveMonths, featuredEvents, monthName } from './special-dates.js';

const DATE_FORMAT = new Intl.DateTimeFormat('es-EC', { timeZone: 'America/Guayaquil', day: 'numeric', month: 'long', year: 'numeric' });

export function initPermanentHome() {
  const home = document.getElementById('permanent-home');
  if (!home) return { update() {} };
  const valueElements = {
    years: home.querySelector('[data-relationship-years]'), months: home.querySelector('[data-relationship-months]'),
    days: home.querySelector('[data-relationship-days]'), hours: home.querySelector('[data-relationship-hours]'),
    minutes: home.querySelector('[data-relationship-minutes]'), seconds: home.querySelector('[data-relationship-seconds]')
  };
  const featured = home.querySelector('[data-featured-events]');
  const yearbook = home.querySelector('[data-events-yearbook]');
  let periodKey = '';
  let events = [];
  let featuredList = [];
  let lastDuration = {};

  function eventDate(event) {
    return DATE_FORMAT.format(new Date(event.timestamp));
  }

  function renderStructure(nowMs) {
    events = eventsForTwelveMonths(nowMs);
    featuredList = featuredEvents(events, nowMs);
    featured.innerHTML = featuredList.map((event, index) => `
      <article class="event-card${index === 0 ? ' event-card--main' : ''}" data-featured-id="${event.id}">
        <div class="event-icon" aria-hidden="true">${event.icon}</div>
        <div><time datetime="${event.year}-${String(event.month).padStart(2, '0')}-${String(event.day).padStart(2, '0')}">${eventDate(event)}</time><h3>${event.label}</h3>
        ${index === 0 ? '<p class="event-countdown" data-event-countdown></p>' : ''}</div>
      </article>`).join('');

    const groups = new Map();
    events.forEach(event => {
      const key = `${event.year}-${event.month}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(event);
    });
    yearbook.innerHTML = Array.from(groups.values()).map(group => `
      <section class="event-month"><h3>${monthName(group[0].month)} ${group[0].year}</h3><ul>${group.map(event =>
        `<li><span aria-hidden="true">${event.icon}</span><time>${event.day}</time><p>${event.label}</p></li>`).join('')}</ul></section>`).join('');
  }

  function update(nowMs) {
    home.hidden = false;
    const duration = relationshipDuration(nowMs);
    Object.entries(duration).forEach(([key, value]) => {
      if (lastDuration[key] !== value) valueElements[key].textContent = String(value).padStart(key === 'years' || key === 'months' || key === 'days' ? 1 : 2, '0');
    });
    lastDuration = duration;

    const parts = getEcuadorParts(nowMs);
    const nextPeriod = `${parts.year}-${parts.month}-${parts.day}`;
    if (periodKey !== nextPeriod) {
      periodKey = nextPeriod;
      renderStructure(nowMs);
    }
    const first = featuredList[0];
    const output = featured.querySelector('[data-event-countdown]');
    if (first && output) {
      const sameDay = first.year === parts.year && first.month === parts.month && first.day === parts.day;
      if (sameDay) output.textContent = 'Hoy celebramos esta fechita. ♡';
      else {
        const left = countdownTo(first.timestamp, nowMs);
        output.textContent = `Faltan ${left.days} días · ${String(left.hours).padStart(2, '0')}:${String(left.minutes).padStart(2, '0')}:${String(left.seconds).padStart(2, '0')}`;
      }
    }
  }

  return { update };
}
