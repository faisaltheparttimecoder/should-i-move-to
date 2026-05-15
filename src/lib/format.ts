/** Format cents as euros, e.g. 123456 → "€1,234.56" or "€1,235" if whole */
export function formatEuro(cents: number | null, decimals = false): string {
  if (cents === null) return '—';
  const euros = cents / 100;
  return '€' + euros.toLocaleString('en-IE', {
    minimumFractionDigits: decimals ? 2 : 0,
    maximumFractionDigits: decimals ? 2 : 0,
  });
}

/** Format cents as monthly euro amount */
export function formatMonthly(cents: number | null): string {
  if (cents === null) return '—';
  return formatEuro(cents) + '/mo';
}

/** Format cents as annual euro amount */
export function formatAnnual(cents: number | null): string {
  if (cents === null) return '—';
  return formatEuro(cents) + '/yr';
}

/** Format minutes as human-readable duration */
export function formatDuration(minutes: number | null): string {
  if (minutes === null) return '—';
  if (minutes === 0) return 'N/A';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

/** Format km */
export function formatDistance(km: number | null): string {
  if (km === null) return '—';
  return `${km} km`;
}

/** Format a delta in cents: +€400 or −€200 */
export function formatDelta(deltaCents: number): string {
  if (deltaCents === 0) return '€0';
  const sign = deltaCents > 0 ? '+' : '−';
  return `${sign}${formatEuro(Math.abs(deltaCents))}`;
}

/** Format a delta in minutes: +15 min or −20 min */
export function formatDeltaMinutes(deltaMin: number): string {
  if (deltaMin === 0) return '0 min';
  const sign = deltaMin > 0 ? '+' : '−';
  return `${sign}${Math.abs(deltaMin)} min`;
}

/** Format percentage */
export function formatPct(value: number | null): string {
  if (value === null) return '—';
  return `${value}%`;
}

/** Format an index relative to national average (100) */
export function formatIndex(value: number | null): string {
  if (value === null) return '—';
  if (value === 100) return 'Average';
  const sign = value > 100 ? '+' : '';
  return `${sign}${value - 100}% vs avg`;
}
