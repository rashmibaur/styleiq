// Deterministic fake-data scaling so every filter visibly changes the numbers (same input -> same output).
export type Category = 'women' | 'men' | 'kids';

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967295;
};
export const jit = (key: string, spread = 0.2) => 1 - spread + 2 * spread * hash(key);
export const scaleNum = (n: number, f: number, key: string) => Math.max(1, Math.round(n * f * jit(key)));

export const CATEGORY_SCALE: Record<Category, number> = { women: 1, men: 0.8, kids: 0.45 };
export const TIME_SCALE: Record<string, number> = { '1m': 1, '3m': 2.7, '6m': 5.2, '12m': 9.8 };

// Base data is for an 11-day window (08-18 Apr)
export const dateFactor = (from: string, to: string) => {
  const days = Math.round((+new Date(to) - +new Date(from)) / 864e5) + 1;
  return Math.min(8, Math.max(0.15, (Number.isFinite(days) ? days : 11) / 11));
};

const RENAME: Record<Category, Record<string, string>> = {
  women: {},
  men: { Heels: 'Formal Shoes', Sandals: 'Slides', Mules: 'Derbies' },
  kids: { Heels: 'School Shoes', Loafers: 'Mary Janes', Mules: 'Clogs' },
};
export const rename = (name: string, c: Category) => RENAME[c][name] ?? name;

type Tree = { name: string; size: number; count: string; percentage: string };
export function scaleTree<T extends Tree>(items: T[], f: number, seed: string, c: Category = 'women'): T[] {
  const sized = items.map(i => ({ ...i, name: rename(i.name, c), size: scaleNum(i.size, f, seed + i.name) }));
  const total = sized.reduce((s, i) => s + i.size, 0) || 1;
  return sized.map(i => ({
    ...i,
    count: i.count.replace(/\d+/, String(i.size)),
    percentage: `${Math.round((i.size / total) * 100)}%`,
  }));
}
