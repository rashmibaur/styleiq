import { collectionProducts, ProductItem } from './mockData';
import { jit } from './filters';

export interface ProductFilters { category: string; assortment: string; season: string; batch: string }
export const DEFAULT_FILTERS: ProductFilters = { category: 'Women', assortment: 'Heels', season: 'Fall 26', batch: 'A1234' };

export const FILTER_OPTIONS = {
  category: ['Women', 'Men', 'Kids'],
  assortment: ['Heels', 'Boots', 'Flats', 'Sneakers', 'Sandals'],
  season: ['Fall 26', 'Spring 26'],
  batch: ['A1234', 'B5678'],
};

export const POOL = {
  color: ['Jet Black', 'Tan Brown', 'Navy', 'Off White', 'Olive Green', 'Burgundy', 'Rose Gold', 'Sky Blue'],
  occasion: ['Casual', 'Formal', 'Party', 'Festive', 'Office', 'Travel'],
  ornamentation: ['Minimal Stitch', 'Metal Buckle', 'Contrast Piping', 'Shimmer', 'Tassel', 'Perforation'],
  toe: ['Round Toe', 'Square Toe', 'Pointed Toe', 'Open Toe', 'Almond Toe'],
  heel: { Heels: ['Stiletto Heel', 'Block Heel', 'Kitten Heel'], Boots: ['Block Heel', 'Lug Sole', 'Cuban Heel'], Flats: ['Flat Sole', 'Flat Sole', 'Low Wedge'], Sneakers: ['Chunky Sole', 'Flat Sole', 'Cushioned Sole'], Sandals: ['Flat Sole', 'Wedge Heel', 'Block Heel'] } as Record<string, string[]>,
};

// Original (Women / Heels / Fall 26 / A1234) list is the real prototype data; every other combo is generated deterministically.
export function productsFor(f: ProductFilters, extra: ProductItem[]): ProductItem[] {
  // Custom batch names (typed on the upload screen) keep the prototype list; only the listed alternates generate new products
  const base = f.category === 'Women' && f.assortment === 'Heels' && f.season !== 'Spring 26' && f.batch !== 'B5678';
  if (base) return [...collectionProducts, ...extra];
  const seed = Object.values(f).join('|');
  const n = 5 + Math.floor(jit(seed, 0.5) * 6) % 6; // 5-10 rows
  const code = `${f.category[0]}${f.assortment[0]}`.toUpperCase();
  return Array.from({ length: n }, (_, i): ProductItem => {
    const k = `${seed}${i}`;
    const done = i < Math.ceil(n * 0.6);
    const heels = POOL.heel[f.assortment];
    return {
      id: `${code}-${Math.floor(jit(k, 0.5) * 90000 + 10000).toString(36).toUpperCase().slice(0, 5)}`,
      image: `${f.assortment.toLowerCase()}_${i}.png`,
      color: done ? POOL.color[Math.floor(jit(k + 'c') * 100) % POOL.color.length] : '-',
      occasion: done ? POOL.occasion[Math.floor(jit(k + 'o') * 100) % POOL.occasion.length] : '-',
      ornamentation: done ? POOL.ornamentation[Math.floor(jit(k + 'r') * 100) % POOL.ornamentation.length] : '-',
      toe: done ? POOL.toe[Math.floor(jit(k + 't') * 100) % POOL.toe.length] : '-',
      heel: done ? heels[Math.floor(jit(k + 'h') * 100) % heels.length] : '-',
      performance: done && i < 2 ? ['High', 'Mid', 'Low'][Math.floor(jit(k + 'p') * 100) % 3] : '-',
      status: done ? 'Analysing product' : 'Extracting attributes',
    };
  });
}

// Real shoe photos pulled from the Figma list screen (10 thumbnails); the prototype's own products keep their own photo
const BASE_IDS = collectionProducts.map(c => c.id);
export const shoeFor = (id: string, index = Math.floor(jit(id, 0.5) * 100)) => {
  const i = BASE_IDS.indexOf(id);
  return `/shoes/shoe${(i >= 0 ? i : index) % 10 + 1}.png`;
};
// Full-size photo exists only for the prototype's lead product; everything else reuses its thumbnail
export const shoeLarge = (id: string) => (id === 'WH-A92K7' ? '/shoes/large1.png' : shoeFor(id, Math.floor(jit(id, 0.5) * 100)));
