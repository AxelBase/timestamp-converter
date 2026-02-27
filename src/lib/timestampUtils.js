// timestampUtils.js - Advanced conversion logic

const MAX_SAFE_UNIX = 8640000000000;

function pad(n) {
  return String(n).padStart(2, '0');
}

export function formatWithTimezone(date, timeZone) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  });

  const parts = Object.fromEntries(
    formatter.formatToParts(date).map(p => [p.type, p.value])
  );

  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
}

/**
 * Auto-detect seconds vs milliseconds
 */
export function normalizeUnix(input) {
  if (!Number.isFinite(input)) return null;

  // > 1e12 likely milliseconds
  if (Math.abs(input) > 1e12) {
    return { seconds: Math.floor(input / 1000), msMode: true };
  }

  return { seconds: Math.floor(input), msMode: false };
}

export function unixToDate(unixSeconds, timeZone = 'UTC') {
  if (!Number.isInteger(unixSeconds)) return null;

  const ms = unixSeconds * 1000;
  if (Math.abs(ms) > MAX_SAFE_UNIX) return null;

  const date = new Date(ms);
  if (isNaN(date.getTime())) return null;

  return formatWithTimezone(date, timeZone);
}

export function dateToUnix(dateStr, msPrecision = false) {
  if (
    typeof dateStr !== 'string' ||
    !/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(dateStr)
  ) return null;

  const date = new Date(`${dateStr}Z`);
  const time = date.getTime();
  if (!Number.isFinite(time)) return null;

  return msPrecision ? time : Math.floor(time / 1000);
}

export function getCurrentTimestamp(msPrecision = false) {
  const now = Date.now();

  return {
    unix: msPrecision ? now : Math.floor(now / 1000),
    date: new Date(now)
  };
}