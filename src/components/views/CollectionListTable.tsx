import React, { useEffect, useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getPaginationRowModel,
  createColumnHelper
} from '@tanstack/react-table';
import { MessageSquare, ChevronLeft, ChevronRight, Filter, X } from 'lucide-react';
import { jit } from '../../data/filters';
import { ProductItem } from '../../data/mockData';
import { POOL, ProductFilters, productsFor, shoeFor } from '../../data/products';

interface CollectionListTableProps {
  onViewProductDetail: (productId: string) => void;
  onNavigateToUpload: () => void;
  filters: ProductFilters;
  ready: boolean;
  active: boolean; // list is on screen; statuses only progress while it is visible
  finalised: string[];
}

const EXTRA_ROWS: ProductItem[] = [
  {
    id: 'WH-X39P2',
    image: 'completed_heel.png',
    color: 'Ruby Crimson',
    occasion: 'Evening Wear',
    ornamentation: 'Glitter Mesh',
    toe: 'Pointed Toe',
    heel: 'Stiletto Heel',
    performance: 'High',
    status: 'Analysing product' // We will treat it as completed if we manually render the details
  },
  {
    id: 'WH-D10F4',
    image: 'completed_loafer.png',
    color: 'Saddle Brown',
    occasion: 'Casual Wear',
    ornamentation: 'Tassel Accent',
    toe: 'Round Toe',
    heel: 'Flat Heel',
    performance: 'Mid',
    status: 'Analysing product'
  }
];

const columnHelper = createColumnHelper<ProductItem>();
const RANK: Record<string, number> = { High: 0, Mid: 1, Low: 2 }; // anything else ('-') sorts last
const isAnalysing = (r: ProductItem) => (r as ProductItem & { analysing?: boolean }).analysing === true;

export default function CollectionListTable({ onViewProductDetail, onNavigateToUpload, filters, ready, active, finalised }: CollectionListTableProps) {
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [noteFor, setNoteFor] = useState<string | null>(null); // product whose comment box is open
  const [draft, setDraft] = useState('');
  const openNote = (id: string) => { setDraft(notes[id] ?? ''); setNoteFor(id); };
  const saveNote = () => {
    if (noteFor) setNotes(n => { const next = { ...n, [noteFor]: draft.trim() }; if (!next[noteFor]) delete next[noteFor]; return next; });
    setNoteFor(null);
  };
  const base = useMemo(() => productsFor(filters, EXTRA_ROWS), [filters]);

  // Pending rows keep progressing once the batch is ready: Extracting attributes -> Analysing product -> View analysis
  const runKey = `${ready}|${base.map(r => r.id).join()}`;
  const [run, setRun] = useState({ key: runKey, tick: 0 });
  if (run.key !== runKey) setRun({ key: runKey, tick: 0 });
  useEffect(() => {
    if (!ready || !active) return;
    const t = setInterval(() => setRun(r => (r.key === runKey ? { ...r, tick: Math.min(r.tick + 1, 40) } : r)), 1500);
    return () => clearInterval(t);
  }, [ready, active, runKey]);
  const tick = run.key === runKey ? run.tick : 0;
  const stageOf = (rowId: string) => {
    const p = base.filter(r => r.color === '-').findIndex(r => r.id === rowId);
    return p < 0 ? 2 : tick >= 5 + p ? 2 : tick >= 2 + p ? 1 : 0; // 0 extracting, 1 analysing, 2 done
  };
  // a finished row gets its High / Mid / Low score; nothing is scored while a new batch is still analysing
  const withScore = (r: ProductItem): ProductItem => !ready || r.color === '-' ? { ...r, performance: '-' }
    : r.performance !== '-' ? r : { ...r, performance: ['High', 'Mid', 'Low'][Math.floor(jit(r.id) * 100) % 3] };
  const data = useMemo(() => base.map((r) => {
    const st = r.color === '-' ? stageOf(r.id) : 2;
    if (r.color !== '-' || st === 0) return withScore(r);
    const k = r.id, pick = (a: string[], s: string) => a[Math.floor(jit(k + s) * 100) % a.length];
    const filled = {
      ...r,
      color: pick(POOL.color, 'c'), occasion: pick(POOL.occasion, 'o'), ornamentation: pick(POOL.ornamentation, 'r'),
      toe: pick(POOL.toe, 't'), heel: pick(POOL.heel[filters.assortment] ?? POOL.heel.Heels, 'h'),
      performance: ['High', 'Mid', 'Low'][Math.floor(jit(k + 'p') * 100) % 3],
    };
    return st === 2 ? withScore({ ...filled, status: 'Analysing product' as const }) : { ...filled, performance: '-', analysing: true } as ProductItem;
    // High -> Mid -> Low as analyses finish; unscored rows stay at the bottom (sort is stable, so ties keep list order)
  }).sort((a, b) => (RANK[a.performance] ?? 3) - (RANK[b.performance] ?? 3)),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [base, tick, filters.assortment, ready]);

  const columns = [
    columnHelper.accessor('image', {
      header: 'Image',
      cell: info => (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={shoeFor(info.row.original.id)} alt={info.row.original.id} className="h-[79px] w-[92px] object-cover" />
      )
    }),
    columnHelper.accessor('id', {
      header: 'Product ID',
      cell: info => <span className="font-bold text-slate-800 text-xs">{info.getValue()}</span>
    }),
    columnHelper.accessor('color', {
      header: 'Color',
      cell: info => <span className="text-slate-600 font-medium text-xs">{info.getValue()}</span>
    }),
    columnHelper.accessor('occasion', {
      header: 'Occasion',
      cell: info => <span className="text-slate-600 font-medium text-xs">{info.getValue()}</span>
    }),
    columnHelper.accessor('ornamentation', {
      header: 'Ornamentation',
      cell: info => <span className="text-slate-600 font-medium text-xs">{info.getValue()}</span>
    }),
    columnHelper.accessor('toe', {
      header: 'Toe',
      cell: info => <span className="text-slate-600 font-medium text-xs">{info.getValue()}</span>
    }),
    columnHelper.accessor('heel', {
      header: 'Heel',
      cell: info => <span className="text-slate-600 font-medium text-xs">{info.getValue()}</span>
    }),
    columnHelper.accessor('performance', {
      header: 'Performance indicator',
      cell: info => {
        const row = info.row.original;
        // While a new batch is analysing nothing is scored; afterwards every analysed row gets High / Mid / Low
        const val = isAnalysing(row) ? '-' : row.performance;
        if (val === '-') return <span className="text-slate-400 font-bold text-xs">-</span>;
        
        const color = val === 'High' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : val === 'Mid' ? 'bg-sky-50 text-sky-600 border-sky-200' : 'bg-red-50 text-red-600 border-red-200';
        return <span className={`px-2.5 py-1 rounded border text-[10px] font-bold ${color}`}>{val}</span>;
      }
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: info => {
        const row = info.row.original;
        
        if (finalised.includes(row.id)) return <span className="text-positive-green font-bold text-xs">Finalised</span>;
        // Analysed rows (every row with attributes, once the batch is ready) open the detail view
        if (ready && row.color !== '-' && !isAnalysing(row)) {
          return <button onClick={() => onViewProductDetail(row.id)} className="text-brand-crimson font-bold text-xs hover:underline cursor-pointer">View analysis</button>;
        }
        return <span className="text-slate-600 font-bold text-xs">{row.color === '-' ? 'Extracting attributes' : 'Analysing product'}</span>;
      }
    }),
    columnHelper.display({
      id: 'notes',
      header: 'Notes',
      cell: info => {
        const id = info.row.original.id;
        if (!finalised.includes(id)) return <span className="text-slate-400">--</span>;
        return (
          <button onClick={() => openNote(id)} aria-label={notes[id] ? `Edit comment for ${id}` : `Add comment for ${id}`} title={notes[id] ?? 'Add comment'}
            className={`p-1.5 rounded cursor-pointer hover:bg-slate-100 ${notes[id] ? 'text-brand-crimson' : 'text-slate-500'}`}>
            <MessageSquare size={15} fill={notes[id] ? 'currentColor' : 'none'} fillOpacity={0.15} />
          </button>
        );
      }
    })
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10
      }
    }
  });

  const th = 'px-3 py-2.5 text-[11px] font-semibold text-slate-700 border-r border-slate-200 last:border-r-0';
  const { pageIndex } = table.getState().pagination;
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-700">Collection - {filters.batch}</h2>
        <p className="text-xs text-slate-600 mt-1">Review and analyze your product catalogue across key performance indicators and potential.</p>
      </div>

      <div className="max-w-[1100px] mx-auto border border-slate-200 rounded-md overflow-hidden bg-white">
        <table className="w-full text-xs">
          <thead className="bg-slate-50 border-b border-slate-300">
            <tr>
              <th rowSpan={2} className={`${th} text-center`}>Image</th>
              <th rowSpan={2} className={`${th} text-left`}>Product ID</th>
              <th colSpan={5} className={`${th} text-center border-b`}>Attributes</th>
              <th rowSpan={2} className={`${th} text-left`}><span className="inline-flex items-center gap-2">Performance indicator <Filter size={11} /></span></th>
              <th rowSpan={2} className={`${th} text-left`}><span className="inline-flex items-center gap-2">Status <Filter size={11} /></span></th>
              <th rowSpan={2} className={`${th} text-center`}>Notes</th>
            </tr>
            <tr>{['Color', 'Occasion', 'Ornamentation', 'Toe', 'Heel'].map(h => <th key={h} className={`${th} text-left`}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr key={row.id} className="border-b border-slate-200 last:border-b-0">
                {row.getVisibleCells().map((cell, i) => (
                  <td key={cell.id} className={`border-r border-slate-200 last:border-r-0 text-slate-600 ${i === 0 ? 'p-0 w-[92px]' : i >= 7 ? 'px-3 py-3 text-center' : 'px-3 py-3'}`}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end items-center gap-1 px-4 py-2.5 border-t border-slate-200 text-xs text-slate-500">
          <button aria-label="Previous page" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="p-1.5 disabled:opacity-30 cursor-pointer"><ChevronLeft size={13} /></button>
          {Array.from({ length: table.getPageCount() }).map((_, i) => (
            <button key={i} onClick={() => table.setPageIndex(i)} className={`w-7 h-7 cursor-pointer ${pageIndex === i ? 'text-brand-crimson font-bold' : ''}`}>{i + 1}</button>
          ))}
          <button aria-label="Next page" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="p-1.5 disabled:opacity-30 cursor-pointer"><ChevronRight size={13} /></button>
        </div>
      </div>

      <button onClick={onNavigateToUpload} className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 hover:bg-slate-900 text-white font-bold text-[10px] uppercase tracking-wider rounded-md cursor-pointer">
        <ChevronLeft size={12} /> Upload more images
      </button>

      {noteFor && (
        <div className="fixed inset-0 bg-black/30 z-[100] flex items-center justify-center" role="dialog" aria-modal="true" aria-label="Add comment"
          onKeyDown={e => e.key === 'Escape' && setNoteFor(null)} onClick={() => setNoteFor(null)}>
          <div className="bg-white rounded-xl shadow-xl w-[488px] max-w-[92vw] px-6 py-5" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-700">Add comment</h3>
              <button aria-label="Close" onClick={() => setNoteFor(null)} className="text-slate-600 hover:text-slate-900 cursor-pointer"><X size={18} /></button>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">{noteFor}</p>
            <textarea autoFocus value={draft} onChange={e => setDraft(e.target.value)} rows={3}
              placeholder="Add notes regarding product forecast, acceptance, rejection, override, etc."
              className="mt-3 w-full resize-none bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-hidden focus:border-slate-400" />
            <div className="flex justify-end mt-4">
              <button onClick={saveNote} className="px-6 py-2 bg-slate-700 hover:bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider rounded-md cursor-pointer">Add comment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
