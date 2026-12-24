import { ecuadorDateTimeMs, getEcuadorParts } from './app-time.js';

const MONTH_NAMES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const ORDINALS = ['', 'primer', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima', 'octava', 'novena', 'décima'];
const MASCULINE_ORDINALS = ['', 'primer', 'segundo', 'tercer', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo'];
const CARDINALS = ['', 'Un', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez', 'Once'];

export const SPECIAL_DATE_CONFIG = Object.freeze([
  { month: 1, day: 1, hour: 0, icon: '✦', label: year => `Nuestro ${ordinal(year - 2026, true)} Año Nuevo siendo novios.` },
  { month: 2, day: 14, hour: 0, icon: '♡', label: year => `Nuestro ${ordinal(year - 2026, true)} San Valentín.` },
  { month: 7, day: 22, hour: 0, icon: '✿', label: () => 'Cumpleaños de mi Karina.' },
  { month: 7, day: 30, hour: 0, icon: '∞', label: () => 'Día Internacional de la Amistad.' },
  { month: 9, day: 28, hour: 0, icon: '✉', label: year => `${CARDINALS[year - 2023] || year - 2023} años desde aquel primer mensaje.` },
  { month: 10, day: 14, hour: 0, icon: '★', label: () => 'Cumpleaños del Sr. Inge Jorge.' },
  { month: 12, day: 24, hour: 0, icon: '☾', label: year => `Nuestra ${ordinal(year - 2025)} Nochebuena.` },
  { month: 12, day: 25, hour: 0, icon: '🎄', label: year => `Nuestra ${ordinal(year - 2025)} Navidad.` }
]);

function ordinal(number, masculine = false) {
  if (number === 1) return masculine ? 'primer' : 'primera';
  return (masculine ? MASCULINE_ORDINALS[number] : ORDINALS[number]) || `${number}.${masculine ? 'º' : 'ª'}`;
}

function monthlyLabel(totalMonths) {
  if (totalMonths === 6) return 'Medio año siendo novios.';
  if (totalMonths === 12) return 'Nuestro primer año de novios.';
  if (totalMonths < 12) return `${CARDINALS[totalMonths]} meses.`;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const yearText = years === 1 ? 'Un año' : `${CARDINALS[years] || years} años`;
  if (!months) return `Nuestro ${ordinal(years, true)} año de novios.`;
  const monthText = months === 1 ? 'un mes' : `${CARDINALS[months].toLowerCase()} meses`;
  return `${yearText} y ${monthText}.`;
}

export function eventsForTwelveMonths(nowMs) {
  const now = getEcuadorParts(nowMs);
  const startIndex = now.year * 12 + now.month - 1;
  const events = [];
  for (let offset = 0; offset < 12; offset += 1) {
    const index = startIndex + offset;
    const year = Math.floor(index / 12);
    const month = index % 12 + 1;
    const totalMonths = (year - 2026) * 12 + month - 9;
    if (totalMonths > 0) {
      events.push({
        id: `relationship-${year}-${month}`, year, month, day: 19, hour: 11, icon: '♡',
        timestamp: ecuadorDateTimeMs(year, month, 19, 11), label: monthlyLabel(totalMonths), kind: 'relationship'
      });
    }
    SPECIAL_DATE_CONFIG.filter(item => item.month === month).forEach(item => {
      events.push({
        id: `special-${year}-${month}-${item.day}`, year, month, day: item.day, hour: item.hour, icon: item.icon,
        timestamp: ecuadorDateTimeMs(year, month, item.day, item.hour), label: item.label(year), kind: 'special'
      });
    });
  }
  return events.sort((a, b) => a.timestamp - b.timestamp || a.kind.localeCompare(b.kind));
}

export function monthName(month) { return MONTH_NAMES[month - 1]; }

export function featuredEvents(events, nowMs) {
  const today = getEcuadorParts(nowMs);
  const sameDay = event => event.year === today.year && event.month === today.month && event.day === today.day;
  const todayEvents = events.filter(sameDay);
  const future = events.filter(event => event.timestamp > nowMs && !sameDay(event));
  return [...todayEvents, ...future].slice(0, 3);
}

export function countdownTo(timestamp, nowMs) {
  let rest = Math.max(0, timestamp - nowMs);
  const days = Math.floor(rest / 86400000); rest %= 86400000;
  const hours = Math.floor(rest / 3600000); rest %= 3600000;
  const minutes = Math.floor(rest / 60000);
  const seconds = Math.floor((rest % 60000) / 1000);
  return { days, hours, minutes, seconds };
}
