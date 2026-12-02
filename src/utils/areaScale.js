export const MIN_AREA_SQFT = 50;
export const MAX_AREA_SQFT = 1000000;

const LOG_MIN = Math.log(MIN_AREA_SQFT);
const LOG_MAX = Math.log(MAX_AREA_SQFT);

/** Clamps an area in sq.ft strictly within [50, 1,000,000]. */
export function clampAreaSqFt(value, fallback = 2500) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(MIN_AREA_SQFT, Math.min(MAX_AREA_SQFT, Math.round(num)));
}

/** Maps a sq.ft value in [50, 1,000,000] to a 0..1000 logarithmic slider position. */
export function areaToSliderPos(area) {
  const clamped = clampAreaSqFt(area);
  return Math.round(((Math.log(clamped) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 1000);
}

/** Maps a 0..1000 slider position back to cleanly snapped sq.ft within [50, 1,000,000]. */
export function sliderPosToArea(pos) {
  const ratio = Math.max(0, Math.min(1, Number(pos) / 1000));
  const raw = Math.exp(LOG_MIN + ratio * (LOG_MAX - LOG_MIN));
  let step = 10;
  if (raw >= 250000) step = 10000;
  else if (raw >= 50000) step = 2500;
  else if (raw >= 5000) step = 500;
  else if (raw >= 500) step = 50;
  return clampAreaSqFt(Math.round(raw / step) * step);
}

/** Formats Indian Rupee estimates cleanly across thousands, Lakhs, and Crores. */
export function formatCurrencyINR(amount) {
  const val = Math.round(Number(amount) || 0);
  if (val >= 10000000) {
    return `₹${(val / 10000000).toFixed(2)} Cr`;
  }
  if (val >= 100000) {
    return `₹${(val / 100000).toFixed(2)} Lakh`;
  }
  return `₹${val.toLocaleString('en-IN')}`;
}

/** Formats realistic architectural delivery duration across 50 sq.ft to 10L sq.ft scales. */
export function formatHandoverTimeline(sqFt) {
  const a = clampAreaSqFt(sqFt);
  if (a <= 500) return '3 – 6 Weeks';
  if (a <= 2000) return '2 – 4 Months';
  if (a <= 8000) return `${Math.max(4, Math.round(a / 750))} Months`;
  if (a <= 50000) return '12 – 18 Months';
  if (a <= 250000) return '18 – 30 Months';
  return '24 – 48 Months Phased EPC';
}
