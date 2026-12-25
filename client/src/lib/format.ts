/** Numeric + date formatting shared across the archive. */

export const pad2 = (n: number): string => String(Math.trunc(n)).padStart(2, "0");

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** "2000-05-11" → "2000.05.11" (ISO-ish, monospace friendly). */
export function formatDate(iso: string): string {
  return iso.replaceAll("-", ".");
}

export function formatYears(iso: string): number {
  const birth = new Date(iso);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age -= 1;
  return age;
}

/** Stable percent formatter used by the data wall and stat panel. */
export function percent(value: number, digits = 0): string {
  return `${value.toFixed(digits)}%`;
}
