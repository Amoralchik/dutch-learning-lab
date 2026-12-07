/** Small shared helpers: class names, dates, ids, deterministic randomness. */

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function uid(prefix = 'id'): string {
  const random = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}${random}`;
}

/** Local calendar day key, e.g. 2024-05-01. Using local time keeps streaks intuitive. */
export function dayKey(input: number | Date = Date.now()): string {
  const date = typeof input === 'number' ? new Date(input) : input;
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(input: number | Date | string, days: number): Date {
  const base =
    typeof input === 'string' ? new Date(`${input}T12:00:00`) : new Date(input);
  base.setDate(base.getDate() + days);
  return base;
}

/** Whole days from `from` to `to` (DST-safe, both normalised to midday). */
export function daysBetween(from: string, to: string): number {
  const a = new Date(`${from}T12:00:00`).getTime();
  const b = new Date(`${to}T12:00:00`).getTime();
  return Math.round((b - a) / 86_400_000);
}

export function formatShortDate(input: number | string): string {
  const date = typeof input === 'string' ? new Date(`${input}T12:00:00`) : new Date(input);
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function formatWeekday(input: number | string): string {
  const date = typeof input === 'string' ? new Date(`${input}T12:00:00`) : new Date(input);
  return date.toLocaleDateString('en-GB', { weekday: 'short' });
}

export function formatDuration(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return '0m';
  const minutes = Math.round(ms / 60_000);
  if (minutes < 60) return `${Math.max(1, minutes)}m`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours}h ${rest}m` : `${hours}h`;
}

export function formatRelativeDays(days: number): string {
  if (days <= 0) return 'today';
  if (days === 1) return 'tomorrow';
  if (days < 7) return `in ${days} days`;
  if (days < 30) return `in ${Math.round(days / 7)} weeks`;
  return `in ${Math.round(days / 30)} months`;
}

export function pluralise(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export function percent(value: number, digits = 0): string {
  return `${(value * 100).toFixed(digits)}%`;
}

/** Deterministic PRNG so generated exercises are stable for a given seed. */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seedFromString(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function shuffle<T>(items: T[], random: () => number = Math.random): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    const a = copy[index]!;
    const b = copy[swap]!;
    copy[index] = b;
    copy[swap] = a;
  }
  return copy;
}

export function sample<T>(items: T[], count: number, random: () => number = Math.random): T[] {
  return shuffle(items, random).slice(0, count);
}

export function groupBy<T, K extends string>(
  items: T[],
  key: (item: T) => K,
): Record<K, T[]> {
  const result = {} as Record<K, T[]>;
  for (const item of items) {
    const group = key(item);
    (result[group] ??= []).push(item);
  }
  return result;
}
