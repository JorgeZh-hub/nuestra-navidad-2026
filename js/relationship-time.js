import { ecuadorDateTimeMs, getEcuadorParts } from './app-time.js';

export const RELATIONSHIP_START_MS = Date.parse('2026-09-19T11:00:00-05:00');

function anniversaryMs(years, months) {
  const totalMonths = 8 + years * 12 + months;
  const year = 2026 + Math.floor(totalMonths / 12);
  const month = totalMonths % 12 + 1;
  return ecuadorDateTimeMs(year, month, 19, 11);
}

export function relationshipDuration(nowMs) {
  if (nowMs <= RELATIONSHIP_START_MS) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  const now = getEcuadorParts(nowMs);
  let years = Math.max(0, now.year - 2026);
  if (anniversaryMs(years, 0) > nowMs) years -= 1;
  let months = (now.year - (2026 + years)) * 12 + now.month - 9;
  months = Math.max(0, months);
  if (anniversaryMs(years, months) > nowMs) months -= 1;
  if (months >= 12) { years += Math.floor(months / 12); months %= 12; }

  let rest = nowMs - anniversaryMs(years, months);
  const days = Math.floor(rest / 86400000); rest %= 86400000;
  const hours = Math.floor(rest / 3600000); rest %= 3600000;
  const minutes = Math.floor(rest / 60000);
  const seconds = Math.floor((rest % 60000) / 1000);
  return { years, months, days, hours, minutes, seconds };
}
