'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Minus } from 'lucide-react';

export interface BrandGroup { label: string; options: { value: string; label: string }[] }

// Multi-select with one level of hierarchy: ticking a group ticks every brand in it (tri-state when only some are on)
export default function GroupedDropdown({ label, groups, value, onChange, id }: {
  label: string; groups: BrandGroup[]; value: string[]; onChange: (v: string[]) => void; id?: string;
}) {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const all = groups.flatMap(g => g.options.map(o => o.value));
  const text = value.length === 0 ? 'None' : value.length === all.length ? 'All' : `${value.length} selected`;
  const toggle = (v: string) => onChange(value.includes(v) ? value.filter(x => x !== v) : [...value, v]);
  const toggleGroup = (g: BrandGroup) => {
    const vals = g.options.map(o => o.value);
    const full = vals.every(v => value.includes(v));
    onChange(full ? value.filter(v => !vals.includes(v)) : [...new Set([...value, ...vals])]);
  };
  const box = (state: 'on' | 'part' | 'off') => (
    <span className={`h-4 w-4 rounded flex items-center justify-center shrink-0 border ${state === 'off' ? 'border-outline bg-white' : 'border-brand-crimson bg-brand-crimson'}`}>
      {state === 'on' && <Check size={11} className="text-white" strokeWidth={3} />}
      {state === 'part' && <Minus size={11} className="text-white" strokeWidth={3} />}
    </span>
  );

  return (
    <div ref={ref} className="relative inline-block" id={id}>
      <button type="button" onClick={() => setOpen(o => !o)} aria-haspopup="listbox" aria-expanded={open}
        className="flex items-center gap-1.5 border border-button-outline bg-white rounded-md px-3 py-1.5 text-[11px] font-semibold text-primary-text-grey hover:bg-chip-fill hover:border-outline transition-all duration-150 cursor-pointer shadow-xs whitespace-nowrap">
        <span>{label}: {text}</span>
        <ChevronDown size={12} className={`text-grey transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1.5 bg-white border border-outline rounded-lg shadow-lg z-50 w-[240px] max-h-[340px] overflow-y-auto py-1.5 animate-slideDown custom-scroll" role="listbox">
          {groups.map(g => {
            const on = g.options.filter(o => value.includes(o.value)).length;
            const state = on === 0 ? 'off' : on === g.options.length ? 'on' : 'part';
            const shut = collapsed.includes(g.label);
            return (
              <div key={g.label}>
                <div className="flex items-center gap-2 px-3 py-2 hover:bg-chip-fill">
                  <button type="button" aria-label={`${shut ? 'Expand' : 'Collapse'} ${g.label}`} onClick={() => setCollapsed(c => (shut ? c.filter(x => x !== g.label) : [...c, g.label]))} className="text-slate-500 cursor-pointer">
                    <ChevronDown size={13} className={`transition-transform ${shut ? '-rotate-90' : ''}`} />
                  </button>
                  <button type="button" role="option" aria-selected={state === 'on'} onClick={() => toggleGroup(g)} className="flex flex-1 items-center gap-2.5 text-[11px] font-bold text-slate-800 cursor-pointer">
                    {box(state)}<span>{g.label}</span><span className="ml-auto text-[10px] font-medium text-slate-400">{on}/{g.options.length}</span>
                  </button>
                </div>
                {!shut && g.options.map(o => (
                  <button key={o.value} type="button" role="option" aria-selected={value.includes(o.value)} onClick={() => toggle(o.value)}
                    className="w-full flex items-center gap-2.5 pl-11 pr-3.5 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-chip-fill cursor-pointer">
                    {box(value.includes(o.value) ? 'on' : 'off')}<span>{o.label}</span>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
