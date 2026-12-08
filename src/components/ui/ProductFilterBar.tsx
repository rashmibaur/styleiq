import React from 'react';
import { FILTER_OPTIONS, ProductFilters } from '../../data/products';

// appearance-none + our own chevron gives every select the same, even gap between text and arrow
const CHEVRON = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23475569' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";
const SEL = 'appearance-none bg-no-repeat border border-slate-200 rounded pl-3 pr-8 py-1.5 text-xs bg-white font-medium text-slate-700 focus:outline-hidden cursor-pointer';

const GROUPS = [
  { label: 'Filters:', items: [['category', 'Category'], ['assortment', 'Assortment']] },
  { label: 'Batch:', items: [['season', 'Season'], ['batch', 'Batch']] },
] as const;

export default function ProductFilterBar({ filters, onChange }: { filters: ProductFilters; onChange: (f: ProductFilters) => void }) {
  return (
    <div className="-mx-1 border-y border-slate-200 divide-y divide-slate-200">
      {GROUPS.map(g => (
          <div key={g.label} className="flex items-center gap-3 px-1 py-3">
            <span className="text-xs font-bold text-slate-800">{g.label}</span>
            {g.items.map(([key, label]) => (
              <select key={key} aria-label={label} value={filters[key]} onChange={e => onChange({ ...filters, [key]: e.target.value })} className={SEL} style={{ backgroundImage: CHEVRON, backgroundPosition: 'right 10px center' }}>
                {[...new Set([...FILTER_OPTIONS[key], filters[key]])].map(o => <option key={o} value={o}>{label}: {o}</option>)}
              </select>
            ))}
          </div>
      ))}
    </div>
  );
}
