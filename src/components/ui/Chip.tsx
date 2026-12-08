'use client';

import React from 'react';
import type { TrendPill } from '../../data/mockData';

const TONE = { green: 'text-[#0b6b4a]', blue: 'text-[#1ba0d8]', red: 'text-[#e11d48]' };

// Filled triangle + value, in one of three tones; soft/solid = selected states from the final design
export default function Chip({ pill, onClick }: { pill: TrendPill; onClick?: () => void }) {
  const { name, change, hl, tone = 'green' } = pill;
  const box =
    hl === 'solid' ? 'bg-[#f0254f] border-[#f0254f] text-white shadow-md'
    : hl === 'soft' ? 'bg-[#fbd5dc] border-[#e11d48] text-[#333]'
    : 'bg-white border-[#d9d9d9] text-[#333]';
  const val = hl === 'solid' ? 'text-white' : TONE[tone];
  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      aria-pressed={onClick ? !!hl : undefined}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border text-[13px] w-fit select-none ${onClick ? 'cursor-pointer hover:border-[#e11d48]' : ''} ${box}`}
    >
      <span>{name}</span>
      <span className={`inline-flex items-center gap-1 font-bold ${val}`}>
        <svg width="9" height="8" viewBox="0 0 9 8" aria-hidden><path d="M4.5 0L9 8H0z" fill="currentColor" /></svg>
        {change}
      </span>
    </div>
  );
}
