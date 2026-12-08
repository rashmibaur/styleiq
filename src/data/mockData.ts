// ─────────────────────────────────────────────────────────────
//  StyleIQ Mock Data — Trend Intelligence Tab
// ─────────────────────────────────────────────────────────────

import { jit } from './filters';

export interface TrendPill {
  name: string;
  change: string;          // e.g. '4%' or 'NA'
  tone?: 'green' | 'blue' | 'red'; // arrow/text colour, default green
  hl?: 'soft' | 'solid';   // highlighted (selected) state
}

export interface TrendData {
  assortment: TrendPill[];
  attributes: Record<'color' | 'ornamentation' | 'occasion' | 'heelType' | 'toeType', TrendPill[]>;
}

const p = (name: string, change: string, hl?: 'soft' | 'solid', tone?: 'blue' | 'red'): TrendPill => ({ name, change, hl, tone });

const assortment = [p('Boots', '1%'), p('Loafers', '5%'), p('Heels', '2%', 'solid'), p('Sneakers', '9%')];

export const trendDataByCategory: Record<'women' | 'men' | 'kids', { brand: TrendData; social: TrendData; summary: [string, string] }> = {
  women: {
    brand: {
      assortment,
      attributes: {
        color: [p('Ocean Blue', '4%'), p('Rose Gold', '6%', 'soft'), p('Snow White', '2%'), p('Forest Green', '5%')],
        ornamentation: [p('3D Floral', '2%', 'soft'), p('Studded Detail', 'NA'), p('Chain Accents', '1%', 'soft'), p('Ankle Wrap', '3%')],
        occasion: [p('Evening Soiree', '3%'), p('Coastal Getaway', '2%', 'soft'), p('Business Meeting', '4%', 'soft'), p('Weekend Vibe', '2%')],
        heelType: [p('Block', '2%', 'solid'), p('Sculptural', '1%'), p('Kitten Heel', '3%'), p('Stiletto', '1%')],
        toeType: [p('Square Toe', '3%', 'soft'), p('Open Toe', '1%'), p('Almond Toe', '6%'), p('Roman Toe', '2%')],
      },
    },
    social: {
      assortment,
      attributes: {
        color: [p('Lavender', '4%'), p('Rose Gold', '7%', 'soft'), p('Classic Black', '2%', undefined, 'blue'), p('Nude/Beige', '5%', undefined, 'red')],
        ornamentation: [p('3D Floral', '2%', 'soft'), p('Crystal Mesh', 'NA'), p('Chain Accents', '1%', 'soft'), p('Minimal Straps', '3%', undefined, 'blue')],
        occasion: [p('Brunch Wear', '3%'), p('Resort Luxe', '2%', 'soft'), p('Formal Office', '4%', 'soft'), p('Daily Casual', '2%', undefined, 'blue')],
        heelType: [p('Flared Block', '2%', 'soft'), p('Sculptural', '1%'), p('Kitten Heel', '3%', undefined, 'blue'), p('Stiletto', '1%', undefined, 'red')],
        toeType: [p('Square Toe', '3%', 'soft'), p('Snip Toe', '1%', undefined, 'red'), p('Pointed Toe', '6%'), p('Round Toe', '2%')],
      },
    },
    summary: [
      'Our comprehensive evaluation of premium and fast-fashion brands reveals significant growth momentum in Flats (+2%), Boots (+1%), and Loafers (+5%). The attribute landscape shows strong consumer preference for Block heels, Metallic finishes, and Evening occasion wear.',
      'Social media analysis indicates rising consumer momentum across key categories, with Flats (+2%), Boots (+1%), and Loafers (+5%) showing strong growth in engagement. Conversations highlight a clear preference for Block heels, Metallic finishes, and Evening occasion wear.',
    ],
  },
  men: {
    brand: {
      assortment: [p('Sneakers', '8%', 'solid'), p('Loafers', '4%'), p('Boots', '3%'), p('Formal Shoes', '2%', undefined, 'red')],
      attributes: {
        color: [p('Tan Brown', '5%'), p('Charcoal', '4%', 'soft'), p('Navy', '3%'), p('Off White', '6%')],
        ornamentation: [p('Brogue Detail', '2%', 'soft'), p('Tassel', '3%'), p('Contrast Stitch', '1%'), p('Metal Buckle', 'NA')],
        occasion: [p('Smart Casual', '5%', 'soft'), p('Office Wear', '3%'), p('Weekend Vibe', '4%'), p('Travel', '2%')],
        heelType: [p('Flat Sole', '4%', 'solid'), p('Cuban Heel', '1%'), p('Chunky Sole', '6%'), p('Low Block', '2%')],
        toeType: [p('Round Toe', '3%', 'soft'), p('Apron Toe', '2%'), p('Square Toe', '1%'), p('Cap Toe', '2%')],
      },
    },
    social: {
      assortment: [p('Sneakers', '11%', 'solid'), p('Loafers', '3%'), p('Boots', '5%'), p('Formal Shoes', '1%', undefined, 'red')],
      attributes: {
        color: [p('Sage Green', '6%'), p('Charcoal', '3%', 'soft', 'blue'), p('Cream', '4%'), p('Jet Black', '2%', undefined, 'red')],
        ornamentation: [p('Minimal', '5%', 'soft'), p('Tassel', '2%', undefined, 'blue'), p('Woven Leather', '3%'), p('Metal Buckle', 'NA')],
        occasion: [p('Streetwear', '7%', 'soft'), p('Smart Casual', '4%'), p('Gym to Work', '3%', undefined, 'blue'), p('Festive', '1%', undefined, 'red')],
        heelType: [p('Chunky Sole', '8%', 'solid'), p('Flat Sole', '3%'), p('Lug Sole', '4%', undefined, 'blue'), p('Cuban Heel', '1%')],
        toeType: [p('Round Toe', '4%', 'soft'), p('Apron Toe', '1%', undefined, 'red'), p('Square Toe', '2%'), p('Cap Toe', '1%')],
      },
    },
    summary: [
      'Men\u2019s brand catalogues show the strongest momentum in Sneakers (+8%), Loafers (+4%) and Boots (+3%). Chunky and flat soles, Charcoal and Off White colourways and Smart Casual styling lead the attribute landscape.',
      'Social conversation is dominated by Sneakers (+11%) and Boots (+5%). Streetwear styling, Sage Green and chunky soles show the clearest engagement growth, while Formal Shoes continue to soften.',
    ],
  },
  kids: {
    brand: {
      assortment: [p('Sneakers', '6%', 'solid'), p('Sandals', '4%'), p('School Shoes', '2%'), p('Boots', '1%', undefined, 'red')],
      attributes: {
        color: [p('Sunshine Yellow', '5%'), p('Sky Blue', '4%', 'soft'), p('Bubblegum Pink', '6%'), p('Navy', '2%')],
        ornamentation: [p('Light-up Soles', '7%', 'soft'), p('Cartoon Print', '3%'), p('Glitter', '2%'), p('Velcro Strap', 'NA')],
        occasion: [p('School', '4%', 'soft'), p('Playground', '5%'), p('Party', '2%'), p('Festive', '3%')],
        heelType: [p('Flat Sole', '5%', 'solid'), p('Cushioned Sole', '4%'), p('Rubber Grip', '2%'), p('Low Wedge', '1%')],
        toeType: [p('Round Toe', '4%', 'soft'), p('Bumper Toe', '3%'), p('Open Toe', '2%'), p('Closed Toe', '1%')],
      },
    },
    social: {
      assortment: [p('Sneakers', '9%', 'solid'), p('Sandals', '5%'), p('School Shoes', '1%'), p('Boots', '2%', undefined, 'red')],
      attributes: {
        color: [p('Pastel Mint', '6%'), p('Sky Blue', '3%', 'soft', 'blue'), p('Bubblegum Pink', '8%'), p('Navy', '1%', undefined, 'red')],
        ornamentation: [p('Light-up Soles', '9%', 'soft'), p('Cartoon Print', '4%', undefined, 'blue'), p('Glitter', '1%', undefined, 'red'), p('Velcro Strap', 'NA')],
        occasion: [p('Back to School', '6%', 'soft'), p('Playground', '4%'), p('Birthday Party', '3%', undefined, 'blue'), p('Festive', '2%')],
        heelType: [p('Cushioned Sole', '7%', 'solid'), p('Flat Sole', '3%'), p('Rubber Grip', '2%', undefined, 'blue'), p('Low Wedge', '1%', undefined, 'red')],
        toeType: [p('Bumper Toe', '5%', 'soft'), p('Round Toe', '3%'), p('Open Toe', '2%', undefined, 'blue'), p('Closed Toe', '1%')],
      },
    },
    summary: [
      'Kids\u2019 brand catalogues are led by Sneakers (+6%) and Sandals (+4%). Light-up soles, bright colourways and cushioned flat soles define the attribute landscape ahead of the school season.',
      'Social buzz centres on Sneakers (+9%) and Sandals (+5%). Light-up soles, Bubblegum Pink and Back to School content show the fastest growth in engagement.',
    ],
  },
};

// Non-default assortments get their own attribute sets: 6 candidates per group, brands take the first 4 and social
// the last 4, so two attributes per group are always shared (the light-red "common" ones).
type AttrKey = keyof TrendData['attributes'];
const POOLS: Record<'women' | 'men' | 'kids', Record<AttrKey, string[]>> = {
  women: {
    color: ['Ocean Blue', 'Rose Gold', 'Snow White', 'Forest Green', 'Lavender', 'Classic Black'],
    ornamentation: ['3D Floral', 'Chain Accents', 'Studded Detail', 'Ankle Wrap', 'Crystal Mesh', 'Minimal Straps'],
    occasion: ['Evening Soiree', 'Coastal Getaway', 'Business Meeting', 'Weekend Vibe', 'Brunch Wear', 'Resort Luxe'],
    heelType: ['Block', 'Sculptural', 'Kitten Heel', 'Stiletto', 'Wedge', 'Platform'],
    toeType: ['Square Toe', 'Open Toe', 'Almond Toe', 'Roman Toe', 'Snip Toe', 'Pointed Toe'],
  },
  men: {
    color: ['Tan Brown', 'Charcoal', 'Navy', 'Off White', 'Sage Green', 'Jet Black'],
    ornamentation: ['Brogue Detail', 'Tassel', 'Contrast Stitch', 'Metal Buckle', 'Woven Leather', 'Minimal'],
    occasion: ['Smart Casual', 'Office Wear', 'Weekend Vibe', 'Travel', 'Streetwear', 'Gym to Work'],
    heelType: ['Flat Sole', 'Cuban Heel', 'Chunky Sole', 'Low Block', 'Lug Sole', 'Stacked Heel'],
    toeType: ['Round Toe', 'Apron Toe', 'Square Toe', 'Cap Toe', 'Almond Toe', 'Moc Toe'],
  },
  kids: {
    color: ['Sunshine Yellow', 'Sky Blue', 'Bubblegum Pink', 'Navy', 'Pastel Mint', 'Coral'],
    ornamentation: ['Light-up Soles', 'Cartoon Print', 'Glitter', 'Velcro Strap', 'Star Patch', 'Neon Trim'],
    occasion: ['School', 'Playground', 'Party', 'Festive', 'Back to School', 'Birthday Party'],
    heelType: ['Flat Sole', 'Cushioned Sole', 'Rubber Grip', 'Low Wedge', 'Platform Sole', 'Grip Tread'],
    toeType: ['Round Toe', 'Bumper Toe', 'Open Toe', 'Closed Toe', 'Cap Toe', 'Wide Toe'],
  },
};

// Attribute sentiment matrix: one dot per attribute of the chosen type, for the chosen assortment (deterministic)
export const SCATTER_ATTRS = { color: 'Color', occasion: 'Occasion', ornamentation: 'Ornamentation', toeType: 'Toe type', heelType: 'Heel type' } as const;
export function scatterPointsFor(category: 'women' | 'men' | 'kids', assortment: string, attr: keyof typeof SCATTER_ATTRS): AttributeSentimentPoint[] {
  const h = (k: string) => jit(k, 0.5) - 0.5; // 0..1
  return POOLS[category][attr].map(name => {
    const k = `${assortment}|${attr}|${name}`;
    const r = h(k + 's');
    return {
      name, category: SCATTER_ATTRS[attr],
      x: Math.round(60 + h(k + 'x') * 280),
      y: Math.round((3 + h(k + 'y') * 13) * 10) / 10,
      z: Math.round(12 + h(k + 'z') * 18),
      sentiment: r < 0.45 ? 'Positive' : r < 0.8 ? 'Neutral' : 'Negative',
    };
  });
}

export function attributesFor(category: 'women' | 'men' | 'kids', assortment: string, who: 'brand' | 'social'): TrendData['attributes'] {
  const out = {} as TrendData['attributes'];
  (Object.keys(POOLS[category]) as AttrKey[]).forEach(key => {
    const order = [...POOLS[category][key]].sort((a, b) => jit(assortment + key + a) - jit(assortment + key + b));
    out[key] = (who === 'brand' ? order.slice(0, 4) : order.slice(2, 6)).map(name => {
      const v = jit(assortment + who + name, 0.5); // 0.5-1.5
      const tone = who === 'social' ? (v > 1.35 ? 'blue' : v < 0.7 ? 'red' : undefined) : undefined;
      return p(name, v < 0.55 ? 'NA' : `${Math.round(1 + (v - 0.5) * 8)}%`, undefined, tone);
    });
  });
  return out;
}

// ── Social Media Charts ───────────────────────────────────────

export interface BrandUserActivityItem {
  name: string;
  brand: number;
  user: number;
}

export const brandVsUserActivityData: BrandUserActivityItem[] = [
  { name: 'Sneakers', brand: 12000, user: 28000 },
  { name: 'Boots',    brand:  8000, user: 19000 },
  { name: 'Sandals',  brand: 20000, user: 24000 },
  { name: 'Heels',    brand: 22000, user: 18000 },
  { name: 'Loafers',  brand:  6000, user: 20000 },
  { name: 'Mules',    brand:  4000, user:  9000 },
];

export interface SentimentItem {
  name: string;
  positive: number;
  neutral: number;
  negative: number;
}

export const sentimentByAssortmentData: SentimentItem[] = [
  { name: 'Sneakers', positive: 180, neutral: 120, negative:  40 },
  { name: 'Boots',    positive: 150, neutral: 100, negative:  60 },
  { name: 'Sandals',  positive: 210, neutral: 140, negative:  90 },
  { name: 'Heels',    positive:  90, neutral: 180, negative: 120 },
  { name: 'Loafers',  positive:  80, neutral:  60, negative:  45 },
  { name: 'Mules',    positive:  70, neutral:  45, negative:  20 },
];

// Brand-led sentiment (for "Mentions by: Brand" toggle)
export const sentimentByAssortmentBrandData: SentimentItem[] = [
  { name: 'Sneakers', positive: 220, neutral:  80, negative:  30 },
  { name: 'Boots',    positive: 130, neutral:  90, negative:  70 },
  { name: 'Sandals',  positive: 190, neutral: 100, negative:  50 },
  { name: 'Heels',    positive: 110, neutral: 130, negative:  80 },
  { name: 'Loafers',  positive:  60, neutral:  70, negative:  40 },
  { name: 'Mules',    positive:  50, neutral:  35, negative:  25 },
];

export type Sentiment = 'Positive' | 'Neutral' | 'Negative';

export interface AttributeSentimentPoint {
  x: number;        // Number of Posts
  y: number;        // Engagement %
  z: number;        // Node size
  name: string;
  category: string;
  sentiment: Sentiment;
}

export const attributeSentimentMatrixData: AttributeSentimentPoint[] = [
  { x: 120, y:  7.2, z: 20, name: 'Black',          category: 'Color',         sentiment: 'Positive' },
  { x: 260, y: 12.5, z: 25, name: 'Wedding',        category: 'Occasion',      sentiment: 'Positive' },
  { x: 310, y: 11.2, z: 24, name: 'Gold Accents',   category: 'Ornamentation', sentiment: 'Positive' },
  { x: 150, y:  9.8, z: 15, name: 'Pointy Toe',     category: 'Toe',           sentiment: 'Positive' },
  { x: 140, y: 11.8, z: 28, name: 'Party Occasion', category: 'Occasion',      sentiment: 'Positive' },
  { x: 200, y:  8.5, z: 18, name: 'Stiletto',       category: 'Heel',          sentiment: 'Neutral'  },
  { x:  90, y:  5.6, z: 12, name: 'Rose Gold',      category: 'Color',         sentiment: 'Neutral'  },
  { x: 320, y:  6.4, z: 22, name: 'Block Heel',     category: 'Heel',          sentiment: 'Neutral'  },
  { x: 280, y:  8.0, z: 16, name: 'Slip-on',        category: 'Closure',       sentiment: 'Neutral'  },
  { x: 180, y:  4.8, z: 10, name: 'Square Toe',     category: 'Toe',           sentiment: 'Negative' },
  { x: 230, y: 11.0, z: 30, name: 'Bow Detail',     category: 'Ornamentation', sentiment: 'Negative' },
];

export interface TrendingThemeItem {
  name: string;
  value: number;
  rank: number;
  category: string;
}

export const trendingThemesData: TrendingThemeItem[] = [
  { name: 'Floral Detail',    value: 58000, rank: 1, category: 'Ornamentation' },
  { name: 'Platform Soles',   value: 52000, rank: 2, category: 'Sole Type'     },
  { name: 'Pointed Toe',      value: 50000, rank: 3, category: 'Toe Type'      },
  { name: 'Metallic Finish',  value: 49000, rank: 4, category: 'Color'         },
  { name: 'Slip-on Style',    value: 48000, rank: 5, category: 'Closure'       },
  { name: 'Block Heel',       value: 44000, rank: 6, category: 'Heel Type'     },
  { name: 'Strass/Glitter',   value: 41000, rank: 7, category: 'Ornamentation' },
];

// Keywords and posts behind a trending theme
const KEYWORD_BANK = ['Gradient tones', 'Single color styling', 'Monochrome stitch', 'Subtle stitching', 'Quiet luxury', 'Understated tones',
  'Unified aesthetic', 'Clean silhouette', 'Sleek design', 'Premium leather', 'Matte finish', 'Tonal perfection', 'Minimal branding',
  'Noir aesthetic', 'Statement heels', 'Evening sophistication', 'Luxe shine', 'Party-ready footwear', 'Sparkle finish', 'Elevated essentials'];
export function keywordsFor(theme: string) {
  return [...KEYWORD_BANK].sort((a, b) => jit(theme + a) - jit(theme + b)).slice(0, 13)
    .map(k => ({ k, w: 1 + Math.min(4, Math.floor((jit(theme + k + 'w', 0.5) - 0.5) * 5)) })); // w 1-5 = size / weight / shade step
}
const HANDLES = ['@fashion_forward', '@style_insider', '@footwear_daily', '@footwear_weekly', '@runway_notes', '@sole_society'];
const POST_TEMPLATES = [
  (kw: string, th: string) => `Obsessed with ${kw.toLowerCase()} right now. This ${th.toLowerCase()} look goes with everything in my wardrobe.`,
  (kw: string) => `Hot take: ${kw.toLowerCase()} is the only trend that never goes out of style. Here is how I styled it for the weekend.`,
  (kw: string, th: string) => `Style focus of the day: ${kw}. How are you wearing this ${th.toLowerCase()} trend?`,
  (kw: string) => `Three ways to wear ${kw.toLowerCase()} from desk to dinner. Save this for later.`,
  (kw: string) => `Just unboxed a pair that nails ${kw.toLowerCase()}. The finish looks even better in person.`,
  (kw: string, th: string) => `Spotted at fashion week: ${kw.toLowerCase()} paired with ${th.toLowerCase()}. Expect to see it everywhere next season.`,
  (kw: string) => `Under 5 minutes to get the ${kw.toLowerCase()} look. Comfortable, polished and easy to repeat.`,
  (kw: string) => `Why everyone is talking about ${kw.toLowerCase()}: a quick breakdown of what is driving the trend.`,
];
const TAGS = ['#StyleAdvice', '#Footwear', '#OOTD', '#ShoeLover', '#LuxuryLifestyle', '#TrendAlert', '#FashionWeek', '#QuietLuxury'];
const tagOf = (kw: string) => '#' + kw.replace(/[^A-Za-z0-9]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''));

// Posts depend on the picked keyword: its own wording, hashtags, handles and engagement (default: a mix across keywords)
export function postsFor(theme: string, keyword: string | null) {
  const kws = keywordsFor(theme).map(x => x.k);
  const order = (arr: string[], seed: string) => [...arr].sort((a, b) => jit(seed + a) - jit(seed + b));
  const handles = order(HANDLES, keyword ?? theme);
  return Array.from({ length: 6 }, (_, i) => {
    const kw = keyword ?? kws[i % kws.length];
    const tpl = POST_TEMPLATES[Math.floor((jit(kw + theme + i, 0.5) - 0.5) * POST_TEMPLATES.length) % POST_TEMPLATES.length];
    const tags = [tagOf(kw), ...order(TAGS, kw + i).slice(0, 2)].join(' ');
    return {
      handle: handles[i % handles.length],
      text: `${tpl(kw, theme)} ${tags}`,
      likes: Math.round(900 + (jit(theme + kw + i, 0.5) - 0.5) * 9000), comments: Math.round(60 + (jit(kw + i, 0.5) - 0.5) * 600), shares: Math.round(30 + (jit(i + kw, 0.5) - 0.5) * 350),
    };
  }).sort((a, b) => b.likes - a.likes);
}

// ── Brand Insights Treemaps ───────────────────────────────────

export interface TreemapItem {
  name: string;
  size: number;
  count: string;
  percentage: string;
  [key: string]: unknown; // satisfies Recharts TreemapDataType
}


export const brandCatalogSpreadData = {
  assortmentSpread: [
    { name: 'Sneakers',   size: 380, count: '380 SKUs', percentage: '24%' },
    { name: 'Heels',      size: 280, count: '280 SKUs', percentage: '18%' },
    { name: 'Boots',      size: 250, count: '250 SKUs', percentage: '16%' },
    { name: 'Sandals',    size: 320, count: '320 SKUs', percentage: '20%' },
    { name: 'Loafers',    size: 180, count: '180 SKUs', percentage: '11%' },
    { name: 'Flip Flops', size: 120, count: '120 SKUs', percentage:  '8%' },
  ] as TreemapItem[],
  catalogByBrands: [
    { name: 'Gucci',     size: 310, count: '310 SKUs', percentage: '18%' },
    { name: 'Prada',     size: 290, count: '290 SKUs', percentage: '17%' },
    { name: 'Valentino', size: 220, count: '220 SKUs', percentage: '13%' },
    { name: 'Dior',      size: 320, count: '320 SKUs', percentage: '19%' },
    { name: 'Versace',   size: 260, count: '260 SKUs', percentage: '15%' },
    { name: 'Chanel',    size: 200, count: '200 SKUs', percentage: '12%' },
    { name: 'John Lobb', size: 100, count: '100 SKUs', percentage:  '6%' },
  ] as TreemapItem[],
};

export const newProductLaunchData = {
  catalogByAssortment: [
    { name: 'Sneakers',     size: 55, count: '55 SKUs', percentage: '25%' },
    { name: 'Sandals',      size: 29, count: '29 SKUs', percentage: '13%' },
    { name: 'Sports Shoes', size: 48, count: '48 SKUs', percentage: '22%' },
    { name: 'Heels',        size: 19, count: '19 SKUs', percentage:  '9%' },
    { name: 'Boots',        size: 33, count: '33 SKUs', percentage: '15%' },
    { name: 'Loafers',      size: 14, count: '14 SKUs', percentage:  '7%' },
    { name: 'Flip Flops',   size: 10, count: '10 SKUs', percentage:  '5%' },
  ] as TreemapItem[],
  catalogByBrands: [
    { name: 'Gucci',     size: 40, count: '40 SKUs', percentage: '20%' },
    { name: 'Dior',      size: 38, count: '38 SKUs', percentage: '19%' },
    { name: 'Prada',     size: 34, count: '34 SKUs', percentage: '17%' },
    { name: 'Valentino', size: 25, count: '25 SKUs', percentage: '12%' },
    { name: 'Versace',   size: 30, count: '30 SKUs', percentage: '15%' },
    { name: 'Chanel',    size: 22, count: '22 SKUs', percentage: '11%' },
    { name: 'John Lobb', size: 14, count: '14 SKUs', percentage:  '7%' },
  ] as TreemapItem[],
};

// ── Brand Attributes Matrix ───────────────────────────────────

export interface AttributeMatrixRow {
  color:         { name: string; pct: string };
  occasion:      { name: string; pct: string };
  ornamentation: { name: string; pct: string };
  toe:           { name: string; pct: string };
  heel:          { name: string; pct: string };
}

export const brandAttributesMatrix: AttributeMatrixRow[] = [
  { color: { name: 'Jet Black',       pct: '28%' }, occasion: { name: 'Ethnic',      pct: '30%' }, ornamentation: { name: 'Chains',        pct: '20%' }, toe: { name: 'Closed Toe', pct: '30%' }, heel: { name: 'Black Heel',    pct: '30%' } },
  { color: { name: 'Sky Blue',        pct: '25%' }, occasion: { name: 'Resort Wear', pct: '20%' }, ornamentation: { name: '3D Flowers',    pct: '20%' }, toe: { name: 'Round Toe',  pct: '30%' }, heel: { name: 'Stiletto Heel', pct: '15%' } },
  { color: { name: 'Emerald Green',   pct: '20%' }, occasion: { name: 'Formal',      pct: '15%' }, ornamentation: { name: 'Gold Charms',   pct: '20%' }, toe: { name: 'Square Toe', pct: '20%' }, heel: { name: 'Wedge Heel',    pct: '20%' } },
  { color: { name: 'Sunset Orange',   pct: '18%' }, occasion: { name: 'Casual',      pct: '10%' }, ornamentation: { name: 'Shimmer Lace', pct: '15%' }, toe: { name: 'Open Toe',   pct: '11%' }, heel: { name: 'Platform Heel', pct: '11%' } },
  { color: { name: 'Lavender Purple', pct: '20%' }, occasion: { name: 'Festive',     pct: '25%' }, ornamentation: { name: 'Bow Details',   pct: '15%' }, toe: { name: 'Pointy Toe', pct: '15%' }, heel: { name: 'Cone Heel',     pct: '10%' } },
  { color: { name: 'Crimson Red',     pct: '10%' }, occasion: { name: 'Vintage',     pct: '22%' }, ornamentation: { name: 'Beaded Accents',pct: '20%' }, toe: { name: 'Open Toe',   pct: '15%' }, heel: { name: 'Kitten Heel',   pct: '22%' } },
];

// Attribute share table for a selection: names come from the category's attribute lists (heel types follow the
// assortment), shares are seeded by category + assortment + brand and sorted high to low.
const HEEL_BY_ASSORTMENT: Record<string, string[]> = {
  Boots: ['Block Heel', 'Lug Sole', 'Cuban Heel', 'Chunky Sole', 'Flat Sole', 'Low Heel'],
  Sneakers: ['Chunky Sole', 'Flat Sole', 'Cushioned Sole', 'Platform Sole', 'Wedge Sole', 'Low Profile'],
  'Sports Shoes': ['Cushioned Sole', 'Rubber Grip', 'Flat Sole', 'Air Sole', 'Chunky Sole', 'Low Profile'],
  Sandals: ['Flat Sole', 'Wedge Heel', 'Block Heel', 'Platform Sole', 'Kitten Heel', 'Slide Sole'],
  Slides: ['Flat Sole', 'Contour Footbed', 'Platform Sole', 'Cushioned Sole', 'Slim Sole', 'Rubber Grip'],
  Loafers: ['Flat Sole', 'Low Block', 'Stacked Heel', 'Cuban Heel', 'Lug Sole', 'Kitten Heel'],
  'Flip Flops': ['Flat Sole', 'Contour Footbed', 'Cushioned Sole', 'Rubber Grip', 'Wedge Sole', 'Slim Sole'],
};

export function matrixFor(category: 'women' | 'men' | 'kids', assortment: string | null, brand: string | null): AttributeMatrixRow[] {
  const seed = `${category}|${assortment}|${brand}`;
  const pool = POOLS[category];
  const col = (names: string[], k: string) =>
    [...names].sort((a, b) => jit(seed + k + a) - jit(seed + k + b)).map(name => ({ name, n: Math.round(8 + (jit(seed + k + name + 'n', 0.5) - 0.5) * 27) }))
      .sort((a, b) => b.n - a.n);
  const heels = (assortment && HEEL_BY_ASSORTMENT[assortment]) || pool.heelType;
  const c = col(pool.color, 'c'), o = col(pool.occasion, 'o'), r = col(pool.ornamentation, 'r'), t = col(pool.toeType, 't'), h = col(heels, 'h');
  const cell = (x: { name: string; n: number }) => ({ name: x.name, pct: `${x.n}%` });
  return c.map((_, i) => ({ color: cell(c[i]), occasion: cell(o[i]), ornamentation: cell(r[i]), toe: cell(t[i]), heel: cell(h[i]) }));
}

// Product-level rows behind the attribute table ("View details of new products")
const STYLES: Record<string, string[]> = {
  Heels: ['Slingback', 'Stiletto Pump', 'Block Sandal', 'Mule Heel'], Sneakers: ['Court Low', 'Runner', 'Chunky Trainer', 'Slip-on'],
  Boots: ['Chelsea', 'Ankle Boot', 'Combat', 'Riding Boot'], Sandals: ['Strappy', 'Gladiator', 'Slide', 'Espadrille'],
  Loafers: ['Penny', 'Tassel', 'Driver', 'Horsebit'], 'Flip Flops': ['Thong', 'Beach Slide', 'Cushion Slide', 'Toe-post'],
  'Sports Shoes': ['Trainer', 'Road Runner', 'Court Pro', 'Cross-trainer'],
};
const BRANDS = ['Gucci', 'Dior', 'Prada', 'Valentino', 'Versace', 'Chanel', 'John Lobb'];

export function productDetailsFor(category: 'women' | 'men' | 'kids', assortment: string | null, brand: string | null) {
  const seed = `${category}|${assortment}|${brand}`;
  const pool = POOLS[category];
  const pickOf = (arr: string[], k: string) => arr[Math.floor(jit(seed + k, 0.5) * 100) % arr.length];
  const heels = (assortment && HEEL_BY_ASSORTMENT[assortment]) || pool.heelType;
  return Array.from({ length: 8 }, (_, i) => {
    const a = assortment && STYLES[assortment] ? assortment : Object.keys(STYLES)[i % 7];
    const b = brand ?? BRANDS[i % BRANDS.length];
    return {
      name: `${b} ${pickOf(STYLES[a], 'n' + i)}`,
      color: pickOf(pool.color, 'c' + i), occasion: pickOf(pool.occasion, 'o' + i), ornamentation: pickOf(pool.ornamentation, 'r' + i),
      toe: pickOf(pool.toeType, 't' + i), heel: pickOf(heels, 'h' + i),
    };
  });
}

// ── New Product Intelligence ──────────────────────────────────

export interface ProductItem {
  id: string;
  image: string;
  color: string;
  occasion: string;
  ornamentation: string;
  toe: string;
  heel: string;
  performance: string;
  status: 'Analysing product' | 'Extracting attributes';
}

export const collectionProducts: ProductItem[] = [
  { id: 'WH-A92K7', image: 'stiletto_black.png',    color: 'Jet Black',      occasion: 'Party',   ornamentation: 'Shimmer',              toe: 'Pointy Toe', heel: 'Stiletto Heel',  performance: 'High', status: 'Analysing product'    },
  { id: 'WH-Z51P8', image: 'stiletto_ivory.png',    color: 'Ivory White',    occasion: 'Wedding', ornamentation: 'Pearl Embellishment',  toe: 'Pointy Toe', heel: 'Slim Stiletto',  performance: '-',    status: 'Analysing product'    },
  { id: 'WH-L84Q3', image: 'heel_black_block.png',  color: 'Black',          occasion: 'Formal',  ornamentation: 'Minimal Stitch',       toe: 'Pointed Toe',heel: 'Block Heel',     performance: '-',    status: 'Analysing product'    },
  { id: 'WH-R73D5', image: 'stiletto_rosegold.png', color: 'Rose Gold',      occasion: 'Festive', ornamentation: 'Metallic Finish',      toe: 'Square Toe', heel: 'Stiletto Heel',  performance: '-',    status: 'Analysing product'    },
  { id: 'WH-T09V4', image: 'green_heel.png',        color: 'Emerald Green',  occasion: 'Festive', ornamentation: 'Gold Charms',          toe: 'Open Toe',   heel: 'Block Heel',     performance: '-',    status: 'Analysing product'    },
  { id: 'WH-C18N6', image: 'pink_heel.png',         color: '-',              occasion: '-',       ornamentation: '-',                    toe: '-',          heel: '-',              performance: '-',    status: 'Extracting attributes'},
  { id: 'WH-B5W42', image: 'white_heel.png',        color: '-',              occasion: '-',       ornamentation: '-',                    toe: '-',          heel: '-',              performance: '-',    status: 'Extracting attributes'},
  { id: 'WH-YQ701', image: 'red_block.png',         color: '-',              occasion: '-',       ornamentation: '-',                    toe: '-',          heel: '-',              performance: '-',    status: 'Extracting attributes'},
  { id: 'WH-E93S8', image: 'purple_wedge.png',      color: '-',              occasion: '-',       ornamentation: '-',                    toe: '-',          heel: '-',              performance: '-',    status: 'Extracting attributes'},
  { id: 'WH-R45Y8', image: 'beige_lace.png',        color: '-',              occasion: '-',       ornamentation: '-',                    toe: '-',          heel: '-',              performance: '-',    status: 'Extracting attributes'},
];

// ── Launch Intelligence ───────────────────────────────────────

export const launchPlanMatrixData = {
  rows: [
    { cluster: 'NORTH CLUSTER', A: 8, B: 4, C: 2, total: 14 },
    { cluster: 'SOUTH CLUSTER', A: 3, B: 7, C: 4, total: 14 },
    { cluster: 'EAST CLUSTER',  A: 1, B: 3, C: 8, total: 12 },
    { cluster: 'WEST CLUSTER',  A: 9, B: 5, C: 2, total: 16 },
  ],
  totals: { A: 21, B: 19, C: 16, overall: 56 },
};

export const demandForecastSummaryData = [
  { month: 'Apr', lower: 3000, actual: 3300, upper: 3800 },
  { month: 'May', lower: 3300, actual: 3950, upper: 4400 },
  { month: 'Jun', lower: 3600, upper: 5000 },
];
