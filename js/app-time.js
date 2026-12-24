// Reloj común de la experiencia. Ecuador continental usa UTC-05:00 todo el año.
export const ECUADOR_OFFSET_MS = -5 * 60 * 60 * 1000;

export function getEcuadorParts(timestamp = Date.now()) {
  const date = new Date(timestamp + ECUADOR_OFFSET_MS);
  return {
    year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate(),
    hour: date.getUTCHours(), minute: date.getUTCMinutes(), second: date.getUTCSeconds()
  };
}

export function ecuadorDateTimeMs(year, month, day, hour = 0, minute = 0, second = 0) {
  return Date.UTC(year, month - 1, day, hour + 5, minute, second);
}

function previewTimestamp() {
  if (!['localhost', '127.0.0.1'].includes(location.hostname)) return null;
  const parameters = new URLSearchParams(location.search);
  const dateTime = parameters.get('previewDateTime');
  if (dateTime) {
    const parsed = Date.parse(dateTime);
    if (Number.isFinite(parsed)) return parsed;
  }
  const date = parameters.get('previewDate');
  if (/^\d{4}-\d{2}-\d{2}$/.test(date || '')) {
    const parsed = Date.parse(`${date}T00:00:00-05:00`);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

export function getAppNowMs() {
  return previewTimestamp() ?? Date.now();
}
