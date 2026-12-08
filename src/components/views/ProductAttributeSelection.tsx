import { jit } from '../../data/filters';
import React, { useState } from 'react';
import { ArrowLeft, Check, Save } from 'lucide-react';
import { shoeLarge } from '../../data/products';

interface ProductAttributeSelectionProps {
  productId: string;
  onBack: () => void;
  onConfirmSelection: () => void;
}

const FIELDS: [string, string[]][] = [
  ['Color', ['Black', 'Jet Black', 'Ivory White', 'Rose Gold', 'Emerald Green']],
  ['Occasion', ['Party wear', 'Wedding', 'Formal', 'Festive']],
  ['Ornamentation', ['Shimmer', 'Pearl Embellishment', 'Minimal Stitch', 'Metallic Finish', 'Gold Charms']],
  ['Toe type', ['Round toe', 'Pointed toe', 'Open toe', 'Square toe']],
  ['Heel type', ['Stiletto heel', 'Slim stiletto', 'Block heel', 'Kitten heel']],
  ['Closure type', ['Slip on', 'Buckle', 'Lace up']],
  ['Print/ pattern', ['Solid', 'Print', 'Pattern']],
  ['Tech', ['Arch support', 'Cushioned', 'Anti-slip']],
];
const INITIAL: Record<string, string> = Object.fromEntries(FIELDS.map(([k, o]) => [k, k === 'Toe type' ? 'Round toe' : k === 'Heel type' ? 'Stiletto heel' : o[0] === 'Black' ? 'Black' : o[0]]));
const GROWTH: [string, string[]][] = [
  ['Color', ['Jet black', 'Grey', 'Plum', 'Blush', 'Navy']],
  ['Ornamentation', ['Rhinestone', 'Shimmer', 'Pearl', 'Metallic charms', 'Sparkle charms']],
  ['Occasion', ['Formal', 'Festive', 'Party', 'Cocktail', 'Evening']],
  ['Toe type', ['Pointed toe', 'Round toe', 'Open toe', 'Tapered toe']],
  ['Heel type', ['Kitten heel', 'Slim stiletto', 'High block', 'Flared heel']],
];
const SIMILAR = [
  { name: 'Midnight Spark Stiletto', sku: 'GLM-ST-9021', brand: 'METRO', tags: [['Color', 'Jet Black'], ['Ornamentation', 'Micro glitter'], ['Toe type', 'Pointy Toe'], ['Heel type', 'Stiletto Heel'], ['Occasion', 'Formal']], rate: 4.8, vol: 1440, launch: '15 Oct 2025', price: 2300 },
  { name: 'Noir Shimmer Pump', sku: 'GLM-PM-7844', brand: 'MOCHI', tags: [['Color', 'Charcoal Black'], ['Ornamentation', 'Shimmer'], ['Toe type', 'Pointy Toe'], ['Heel type', 'Stiletto Heel'], ['Occasion', 'Party']], rate: 3.5, vol: 1050, launch: '23 Nov 2025', price: 1800 },
  { name: 'Emerald Sky Loafer', sku: 'GLM-LF-7889', brand: 'METRO', tags: [['Color', 'Emerald Green'], ['Ornamentation', 'Gold buckle'], ['Toe type', 'Square Toe'], ['Heel type', 'Flat Heel'], ['Occasion', 'Casual']], rate: 5.2, vol: 1560, launch: '05 Sep 2025', price: 2500 },
];
const PERF = [
  { label: 'HIGH PERFORMANCE', cls: 'text-positive-green', left: '82%' },
  { label: 'MEDIUM PERFORMANCE', cls: 'text-sky-600', left: '50%' },
  { label: 'LOW PERFORMANCE', cls: 'text-brand-crimson', left: '17%' },
];
// A growing attribute counts as a match when it shares its key word with the configured value ("Party wear" ~ "Party", "Black" ~ "Jet black")
const keyWords = (v: string) => v.toLowerCase().split(/\s+/).filter(w => !['wear', 'toe', 'heel', 'type'].includes(w));
const matches = (pill: string, chosen = '') => { const c = keyWords(chosen); return keyWords(pill).some(w => c.includes(w)); };
const sel = 'w-full bg-transparent text-[10px] text-slate-700 focus:outline-hidden cursor-pointer';

function PerfBar({ left }: { left: string }) {
  return (
    <div>
      <div className="relative h-4 rounded-full flex">
        <div className="flex-1 bg-red-200 rounded-l-full" /><div className="flex-1 bg-sky-200" /><div className="flex-1 bg-emerald-300 rounded-r-full" />
        <div className="absolute -top-2 h-8 w-1.5 -ml-[3px] bg-slate-900 rounded-sm shadow transition-all duration-700" style={{ left }} />
      </div>
      <div className="flex justify-between text-xs font-bold text-slate-600 mt-3"><span>LOW</span><span>MEDIUM</span><span>HIGH</span></div>
    </div>
  );
}

export default function ProductAttributeSelection({ productId, onBack, onConfirmSelection }: ProductAttributeSelectionProps) {
  const [cfg, setCfg] = useState<Record<string, string>>(INITIAL);
  const [applied, setApplied] = useState(INITIAL); // attributes behind the results below; refreshed on confirm
  // Interactive submit feedback
  const [isSaved, setIsSaved] = useState(false);
  const [time, setTime] = useState('1 Month');
  const [brands, setBrands] = useState('5 brands');

  const [updating, setUpdating] = useState(false);
  const handleConfirm = () => {
    setUpdating(true);
    setTimeout(() => { setApplied(cfg); setUpdating(false); setIsSaved(true); setTimeout(() => setIsSaved(false), 3000); }, 1500);
  };

  // Fake data: the time / brands filters reorder the growing-attribute lists (and 'All brands' shows every pill)
  const view = (pills: string[], key: string, brandList = false) => {
    const k = Math.floor(jit(key + time + (brandList ? brands : ''), 0.5) * 100) % pills.length;
    const rot = [...pills.slice(k), ...pills.slice(0, k)];
    return brandList && brands === '5 brands' ? rot.slice(0, Math.max(2, pills.length - 1)) : rot;
  };

  const key = Object.values(applied).join('|');
  // Slider = how many growing-attribute lists (social + brands, 10 in all) contain a match for the confirmed attributes,
  // blended with how well the similar products are selling for those attributes
  const lists = GROWTH.flatMap(([g, pills]) => [false, true].map(b => view(pills, g + pills[0], b).some(p => matches(p, applied[g]))));
  const matchCount = lists.filter(Boolean).length;
  const salesIndex = SIMILAR.reduce((n, p) => n + jit(key + p.sku, 0.25), 0) / SIMILAR.length; // 0.75 - 1.25
  const score = 0.65 * (matchCount / lists.length) + 0.35 * Math.min(1, Math.max(0, (salesIndex - 0.75) / 0.5));
  const perf = { ...PERF[score > 0.62 ? 0 : score > 0.4 ? 1 : 2], left: `${(6 + score * 88).toFixed(1)}%` };
  const growth = (brandList: boolean) => (
    <div className="grid grid-cols-5 gap-2.5 mt-3">
      {GROWTH.map(([group, pills]) => (
        <div key={group} className="bg-slate-50 border border-slate-200 rounded-md p-2">
          <p className="text-[10px] font-bold text-slate-800 mb-2">{group}</p>
          <div className="space-y-1.5">
            {view(pills, group + pills[0], brandList).map(p => {
              const on = matches(p, cfg[group]);
              return <span key={p} className={`block text-center border rounded px-1.5 py-0.5 text-[9px] ${on ? 'border-brand-crimson bg-brand-crimson/10 text-brand-crimson font-bold' : 'border-slate-200 bg-white text-slate-600'}`}>{p}</span>;
            })}
          </div>
        </div>
      ))}
    </div>
  );
  const selectCls = 'border border-slate-200 rounded px-2 py-1 text-[10px] text-slate-600 bg-white focus:outline-hidden cursor-pointer';

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
        <button aria-label="Back to list" onClick={onBack} className="p-1 text-slate-600 hover:bg-slate-100 rounded-md cursor-pointer"><ArrowLeft size={14} /></button>
        <h1 className="text-sm font-bold text-slate-700">{productId} • Women Heel</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6">
        {/* Image + category tiles */}
        <div className="border border-slate-300 rounded-xl shadow-xs p-0 overflow-hidden self-start">
          <div className="flex items-center justify-center bg-white h-80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shoeLarge(productId)} alt={productId} className="h-full w-full object-contain" />
          </div>
          <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 border-t border-slate-200">
            {[['Category', 'Women'], ['Assortment', 'Heels']].map(([k, v]) => (
              <div key={k} className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 shadow-xs">
                <span className="block text-[8px] text-slate-500">{k}</span>
                <span className="text-xs font-bold text-slate-800">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Growing attributes */}
        <div className="border border-slate-300 rounded-xl shadow-xs p-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-base font-bold text-brand-crimson">Growing Attributes</h3>
              <p className="text-[10px] text-slate-600 mt-1">Growing attributes based on the category &amp; assortment</p>
            </div>
            <select aria-label="Time" value={time} onChange={e => setTime(e.target.value)} className={selectCls}>
              <option value="1 Month">Time: 1 Month</option>
              <option value="3 Month">Time: 3 Month</option>
            </select>
          </div>
          <div className="border border-slate-200 rounded-md p-3 mt-4">
            <h4 className="text-xs font-bold text-slate-800">Growing attributes from social media</h4>
            <p className="text-[10px] text-slate-500">Growing attributes in terms of engagement rate</p>
            {growth(false)}
          </div>
          <div className="border border-slate-200 rounded-md p-3 mt-3">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-800">Growing attributes from BRANDS</h4>
                <p className="text-[10px] text-slate-500">Growing attributes based on new launches of selected brands</p>
              </div>
              <select aria-label="Brands" value={brands} onChange={e => setBrands(e.target.value)} className={selectCls}>
                <option value="5 brands">Brands: 5 brands</option>
                <option value="All brands">Brands: All brands</option>
              </select>
            </div>
            {growth(true)}
          </div>
        </div>
      </div>

      {/* Configure attributes */}
      <div className="border border-blue-200 rounded-xl p-5 shadow-xs">
        <h3 className="text-base font-bold text-brand-crimson">Configure Product Attributes</h3>
        <p className="text-[10px] text-slate-600 mt-1">Select attributes from dropdown to view changes in sales intelligence, estimated market performance &amp; social media trend score</p>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mt-4">
          {FIELDS.map(([label, opts]) => (
            <label key={label} className="block bg-blue-50 border-l-2 border-blue-200 rounded-sm px-2.5 py-2">
              <span className="block text-[9px] font-bold text-slate-700 uppercase">{label}</span>
              <select aria-label={label} value={cfg[label]} onChange={e => setCfg({ ...cfg, [label]: e.target.value })} className={`${sel} mt-1`}>
                {opts.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
          ))}
        </div>
        <div className="flex items-center justify-end gap-4 mt-4">
          {isSaved && <span className="flex items-center gap-1.5 text-positive-green text-xs font-bold"><Check size={14} /> Attributes Selected Successfully!</span>}
          <button onClick={handleConfirm} disabled={updating} className="px-4 py-2 bg-slate-900 hover:bg-slate-700 disabled:bg-slate-500 disabled:cursor-wait text-white text-[10px] rounded-md cursor-pointer flex items-center gap-2">
            {updating && <span className="h-3 w-3 border-2 border-white/40 border-t-white rounded-full animate-spin" />}
            {updating ? 'Updating predictions…' : 'Confirm attribute selection'}
          </button>
        </div>
      </div>

      {/* Sales intelligence */}
      <div className={`border border-emerald-300 rounded-xl p-5 shadow-xs transition-opacity ${updating ? 'opacity-50' : ''}`}>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-base font-bold text-brand-crimson">Sales Intelligence &amp; Similar Products</h3>
            <p className="text-[10px] text-slate-600 mt-1">Similar products based on the chosen attributes</p>
          </div>
          <span className="text-[10px] bg-slate-100 text-slate-600 px-3 py-1.5 rounded">Results based on attributes selected</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {SIMILAR.map((p, i) => {
            // similar products re-rank and their sales numbers shift with the confirmed attributes
            const j = jit(key + p.sku, 0.25);
            const ranked = ['HIGH', 'MID', 'LOW'][Math.min(2, Math.max(0, i + (score < 0.3 ? 1 : 0) - (score > 0.62 && i > 0 ? 1 : 0)))];
            return (
              <div key={p.sku} className="border border-slate-300 rounded-lg p-3 shadow-xs">
                <p className="text-xs font-bold text-slate-800">{p.name}</p>
                <p className="text-[8px] text-slate-500">{p.sku}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className={`text-[8px] font-bold ${p.brand === 'METRO' ? 'text-brand-crimson' : 'text-brand-crimson'}`}>{p.brand}</span>
                  <span className={`text-[8px] font-bold ${ranked === 'HIGH' ? 'text-positive-green' : ranked === 'MID' ? 'text-sky-500' : 'text-brand-crimson'}`}>{ranked} PERFORMING</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {p.tags.map(([k, v]) => <span key={k} className="border border-slate-200 bg-slate-50 rounded-xs px-1 py-0.5 text-[7px] text-slate-700"><b className="uppercase">{k}</b> : {k === 'Color' && i === 0 ? applied.Color : v}</span>)}
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3 text-[7px] text-slate-500 uppercase">
                  <div>Rate of sales<b className="block text-[9px] text-slate-800 normal-case">{(p.rate * j).toFixed(1)} units/day</b></div>
                  <div>Sales volume<b className="block text-[9px] text-slate-800 normal-case">{Math.round(p.vol * j).toLocaleString()} units/mo</b></div>
                  <div>Last launch<b className="block text-[9px] text-slate-800 normal-case">{p.launch}</b></div>
                  <div>Price point<b className="block text-[9px] text-slate-800 normal-case">Rs. {p.price}</b></div>
                </div>
              </div>
            );
          })}
        </div>

        <h3 className="text-base font-bold text-brand-crimson mt-6">Product Performance</h3>
        <p className="text-[10px] text-slate-600 mt-1">Product performance based on the chosen attributes</p>
        <div className="mt-4 border-2 border-slate-500 rounded-xl shadow-md px-8 py-6">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold text-slate-700 tracking-wide">PERFORMANCE INDICATOR</p>
              <p className="text-[11px] text-slate-500 mt-1">{matchCount} of {lists.length} growing-attribute lists match · similar-products sales index {salesIndex.toFixed(2)}</p>
            </div>
            <span className={`text-base font-extrabold tracking-wide ${perf.cls}`}>{perf.label}</span>
          </div>
          <div className="mt-6"><PerfBar left={perf.left} /></div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <button onClick={() => window.print()} className="px-4 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs rounded-md shadow-xs cursor-pointer">Download Report</button>
        <button onClick={onConfirmSelection} className="px-4 py-2 bg-slate-700 hover:bg-slate-900 text-white text-xs rounded-md cursor-pointer flex items-center gap-2"><Save size={12} /> Confirm SKU Selection</button>
      </div>
    </div>
  );
}
