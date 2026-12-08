'use client';

import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { trendDataByCategory, attributesFor, TrendData } from '../../data/mockData';
import type { Category } from '../../data/filters';
import BrandInsightsView from './BrandInsightsView';
import SocialMediaInsightsView from './SocialMediaInsightsView';
import Chip from '../ui/Chip';
import Dropdown from '../ui/Dropdown';

const CATEGORY_OPTIONS = [
  { value: 'women', label: 'Women' },
  { value: 'men',   label: 'Men'   },
  { value: 'kids',  label: 'Kids'  },
];

const GROUPS = [
  ['Color', 'color'], ['Ornamentation', 'ornamentation'], ['Occasion', 'occasion'],
  ['Heel type', 'heelType'], ['Toe type', 'toeType'],
] as const;

function Panel({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="bg-panel rounded-2xl p-6">
      <h2 className="text-2xl font-semibold text-crimson leading-tight">{title}</h2>
      {sub && <p className="text-base text-[#555] mt-1">{sub}</p>}
      {children}
    </section>
  );
}

function Foot({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-5 flex items-center gap-2 text-xs text-[#555]">
      <RefreshCw size={12} /> {children}
    </p>
  );
}

function TrendCard({ label, sub, hint, accent, children }: { label: string; sub: string; hint: string; accent: string; children: React.ReactNode }) {
  return (
    <div className={`bg-white rounded-md shadow-sm border-l-4 ${accent} p-6`}>
      <h3 className="text-lg font-bold text-[#333]">{label}</h3>
      <p className="text-base text-[#555]">{sub}</p>
      <p className="text-xs text-[#555] mt-4 mb-4">{hint}</p>
      {children}
    </div>
  );
}

function TrendColumn({ who, data, common, sel, onSel }: { who: 'brands' | 'social media'; data: TrendData; sel: string; onSel: (n: string) => void; common: Record<keyof TrendData['attributes'], Set<string>> }) {
  const attrs = (key: keyof TrendData['attributes']) => data.attributes[key].map(p => ({ ...p, hl: common[key].has(p.name) ? ('soft' as const) : undefined }));
  const src = who === 'brands' ? 'all brands' : 'social media';
  return (
    <div className="space-y-5">
      <TrendCard
        accent="border-[#f0254f]"
        label={`Assortment insights by ${who}`}
        sub={who === 'brands' ? 'Rising assortment across all brands' : 'Rising assortment based on social media chatter'}
        hint="Click on an assortment to view the top attributes"
      >
        <div className="flex flex-wrap gap-2">{data.assortment.map(p => <Chip key={p.name} pill={{ ...p, hl: p.name === sel ? 'solid' : undefined }} onClick={() => onSel(p.name)} />)}</div>
      </TrendCard>
      <TrendCard
        accent="border-[#c9a24a]"
        label={`Attribute insights by ${who}`}
        sub={`Rising attributes across ${src} based on assortment selection`}
        hint={`Click on an attribute to view it\u2019s presence in ${who === 'brands' ? 'brand' : 'social media'} insights`}
      >
        <div className="flex flex-wrap gap-4 items-start">
          {GROUPS.map(([title, key]) => (
            <div key={key} className="bg-[#f6f7f9] border border-[#e3e5e8] rounded-sm p-3 space-y-3">
              <h4 className="text-base font-bold text-[#333]">{title}</h4>
              <div className="flex flex-col gap-3 items-start">{attrs(key).map(p => <Chip key={p.name} pill={p} />)}</div>
            </div>
          ))}
        </div>
      </TrendCard>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────

export default function TrendIntelligence({ onCreateProducts }: { onCreateProducts?: () => void }) {
  const [activeSubTab, setActiveSubTab] = useState<'brand' | 'social'>('brand');
  const [category, setCategory] = useState<Category>('women');
  const d = trendDataByCategory[category];
  // Assortment selection is shared so picking one in brands also selects it in social media (and vice versa)
  const [sel, setSel] = useState('Heels');
  const changeCategory = (c: Category) => { setCategory(c); setSel(trendDataByCategory[c].brand.assortment.find(a => a.hl === 'solid')!.name); };
  const def = d.brand.assortment.find(a => a.hl === 'solid')!.name;
  // The hand-made data is the default assortment; every other pick generates its own attribute sets
  const brand = sel === def ? d.brand : { ...d.brand, attributes: attributesFor(category, sel, 'brand') };
  const social = sel === def ? d.social : { ...d.social, attributes: attributesFor(category, sel, 'social') };
  const common = Object.fromEntries(GROUPS.map(([, k]) => {
    const other = new Set(social.attributes[k].map(p => p.name));
    return [k, new Set(brand.attributes[k].map(p => p.name).filter(n => other.has(n)))];
  })) as Record<keyof TrendData['attributes'], Set<string>>;

  return (
    <div className="space-y-5">

      <div className="flex items-center gap-3 border-b border-[#e5e5e5] -mx-6 px-6 pb-3 -mt-5 pt-3" aria-label="Page filters">
        <span className="text-base font-semibold text-[#333]">Filters:</span>
        <Dropdown id="filter-category" mode="single" label="Category" options={CATEGORY_OPTIONS} value={category} onChange={v => changeCategory(v as Category)} />
      </div>

      <Panel title="Executive Summary">
        <div className="mt-6 space-y-6 text-[15px] text-[#333] max-w-[1000px]">
          <div>
            <b className="block">Brand Intelligence Analysis:</b>
            {d.summary[0]}
          </div>
          <div>
            <b className="block">Social Intelligence Analysis:</b>
            {d.summary[1]}
          </div>
        </div>
        <Foot>Updated monthly based on total brand portfolio &amp; social media data</Foot>
      </Panel>

      <Panel title="Changes In Trends From Brands & Social Media" sub="Changes in the all brand catalogues & social media chatter compared to previous month">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <TrendColumn who="brands" data={brand} common={common} sel={sel} onSel={setSel} />
          <TrendColumn who="social media" data={social} common={common} sel={sel} onSel={setSel} />
        </div>
        <Foot>Updated weekly based on total brand portfolio &amp; social media data</Foot>
      </Panel>

      {/* ── Sub-tab Navigation ── */}
      <div
        role="tablist"
        aria-label="Insights views"
        className="border-b border-[#e5e5e5] flex gap-0"
      >
        <button
          id="subtab-brand"
          role="tab"
          aria-selected={activeSubTab === 'brand'}
          aria-controls="subtab-panel-brand"
          onClick={() => setActiveSubTab('brand')}
          className={`px-4 pb-2.5 pt-1 text-sm font-bold uppercase tracking-wide border-b-[3px] cursor-pointer transition-all duration-150 ${
            activeSubTab === 'brand'
              ? 'border-[#c8203f] text-[#c8203f]'
              : 'border-transparent text-[#555] hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          Brand Insights
        </button>
        <button
          id="subtab-social"
          role="tab"
          aria-selected={activeSubTab === 'social'}
          aria-controls="subtab-panel-social"
          onClick={() => setActiveSubTab('social')}
          className={`px-4 pb-2.5 pt-1 text-sm font-bold uppercase tracking-wide border-b-[3px] cursor-pointer transition-all duration-150 ${
            activeSubTab === 'social'
              ? 'border-[#c8203f] text-[#c8203f]'
              : 'border-transparent text-[#555] hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          Social Media Insights
        </button>
      </div>

      {/* ── Sub-view panel ── */}
      <div className="animate-fadeIn">
        {activeSubTab === 'brand'
          ? <div id="subtab-panel-brand" role="tabpanel" aria-labelledby="subtab-brand"><BrandInsightsView category={category} /></div>
          : <div id="subtab-panel-social" role="tabpanel" aria-labelledby="subtab-social"><SocialMediaInsightsView category={category} onCreateProducts={onCreateProducts} /></div>
        }
      </div>
    </div>
  );
}
