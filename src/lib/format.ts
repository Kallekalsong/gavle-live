// Swedish locale formatting helpers

const LOCALE = 'sv-SE';

export function formatDate(iso: string | null | undefined, opts?: Intl.DateTimeFormatOptions): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(LOCALE, opts ?? { year: 'numeric', month: 'long', day: 'numeric' });
}

export function formatDateShort(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'short' });
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(LOCALE, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function formatTime(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' });
}

export function relativeTime(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const diff = Date.now() - d.getTime();
  const min = Math.round(diff / 60000);
  if (min < 1) return 'just nu';
  if (min < 60) return `${min} min sedan`;
  const h = Math.round(min / 60);
  if (h < 24) return `${h} h sedan`;
  const days = Math.round(h / 24);
  if (days < 7) return `${days} d sedan`;
  return formatDate(iso, { day: 'numeric', month: 'short', year: 'numeric' });
}

export function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Swedish weekday name for a YYYY-MM-DD string. */
export function weekdayName(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return '';
  return capitalize(d.toLocaleDateString(LOCALE, { weekday: 'long' }));
}

export function formatNumber(n: number | null | undefined, digits = 0): string {
  if (n == null || Number.isNaN(n)) return '–';
  return n.toLocaleString(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Convert wind direction degrees to Swedish compass label. */
export function windDirectionLabel(deg: number | null | undefined): string {
  if (deg == null || Number.isNaN(deg)) return '';
  const dirs = ['N', 'NNO', 'NO', 'ONO', 'O', 'OSO', 'SO', 'SSO', 'S', 'SSV', 'SV', 'VSV', 'V', 'VNV', 'NV', 'NNV'];
  return dirs[Math.round(deg / 22.5) % 16];
}

// Swedish wind direction names (long) for accessibility
export function windDirectionLong(deg: number | null | undefined): string {
  if (deg == null || Number.isNaN(deg)) return '';
  const dirs = ['norr', 'nordnordost', 'nordost', 'ostnordost', 'ost', 'ostsydost', 'sydost', 'sydsydost', 'syd', 'sydsydväst', 'sydväst', 'västsydväst', 'väst', 'västnordväst', 'nordväst', 'nordnordväst'];
  return dirs[Math.round(deg / 22.5) % 16];
}
