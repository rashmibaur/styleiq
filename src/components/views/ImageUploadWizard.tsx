import React, { useRef, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { AlertTriangle, ChevronRight, RefreshCw, Trash2, Upload } from 'lucide-react';

interface ImageUploadWizardProps {
  onProceed: (names: { season: string; batch: string }) => void;
  onNavigateToList: () => void;
}

interface UploadFile { id: string; name: string; size: string; url: string; reason?: string } // reason set = failed validation

const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
const check = (f: File) => (f.size > 10 * 1024 * 1024 ? 'File larger than 10 MB' : !/^image\/(jpeg|png)$/.test(f.type) ? 'Unsupported file type (JPG / PNG only)' : undefined);

// Prototype batch: 98 good images (Figma shoe photos) + the 4 failures from the walkthrough video
const INITIAL: UploadFile[] = [
  ...[
    ['concept_heel_blurry.png', 'Image blur detected (High noise)', '4.2 MB'],
    ['concept_pump_lowres.jpg', 'Resolution below 1000x1000 px limit', '0.8 MB'],
    ['concept_boot_background.png', 'Noisy/busy background detected', '5.1 MB'],
    ['concept_sandal_cropped.png', 'Footwear edge cropped out of frame', '3.6 MB'],
  ].map(([name, reason, size], i) => ({ id: `bad${i}`, name, size, reason, url: `/shoes/shoe${i + 1}.png` })),
  ...Array.from({ length: 98 }, (_, i): UploadFile => ({
    id: `ok${i}`, name: `heel_concept_${String(i + 1).padStart(3, '0')}.${i % 4 ? 'jpg' : 'png'}`, size: `${(1.2 + ((i * 7) % 30) / 10).toFixed(1)} MB`, url: `/shoes/shoe${i % 10 + 1}.png`,
  })),
];

export default function ImageUploadWizard({ onProceed }: ImageUploadWizardProps) {
  const [season, setSeason] = useState('');
  const [batchName, setBatchName] = useState('');
  const [files, setFiles] = useState(INITIAL);
  const [onlyBad, setOnlyBad] = useState(false);
  const replaceId = useRef<string | null>(null);
  const replaceInput = useRef<HTMLInputElement>(null);
  const bad = files.filter(f => f.reason).length;
  const total = files.length;
  const shown = onlyBad ? files.filter(f => f.reason) : files;

  const { getRootProps, getInputProps, open } = useDropzone({
    noClick: true,
    onDrop: (dropped: File[]) => {
      // react-dropzone's own accept filter would silently drop bad files, so validate here and keep them as FAIL rows
      setFiles(prev => [...dropped.map((f, i): UploadFile => ({ id: `n${Date.now()}${i}`, name: f.name, size: mb(f.size), url: URL.createObjectURL(f), reason: check(f) })), ...prev]);
    },
  });

  const replaceWith = (f: File | undefined) => {
    const id = replaceId.current;
    if (!f || !id) return;
    setFiles(prev => prev.map(x => (x.id === id ? { id, name: f.name, size: mb(f.size), url: URL.createObjectURL(f), reason: check(f) } : x)));
  };
  const remove = (id: string) => setFiles(prev => prev.filter(x => x.id !== id));

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-brand-crimson">New Batch Image Upload</h2>
        <p className="text-xs text-slate-600 mt-1">Quickly upload and process your product concepts for automated trend evaluation.</p>
      </div>

      <div className="bg-slate-100/70 border border-slate-200 rounded-md px-3 py-2.5 text-[10px] text-slate-600 leading-relaxed">
        <p className="uppercase">Image upload guidelines</p>
        <ul className="list-disc list-inside">
          <li>Use a clean, plain background (white or neutral) with no props, patterns, or visual noise.</li>
          <li>Ensure the footwear fills most of the frame, with the full product clearly visible and not cropped.</li>
          <li>Upload clear side and top views to accurately capture silhouette, toe shape, heel type, and detailing.</li>
          <li>Use sharp, well-lit images with no blur, harsh shadows, or color filters.</li>
          <li>Minimum image size: 1000 × 1000 px (recommended 1500 × 1500 px), JPG or PNG, max 10 MB per image.</li>
        </ul>
      </div>

      {/* Add batch name */}
      <div className="bg-white border border-slate-200 px-6 py-5 rounded-xl">
        <h3 className="text-sm font-bold text-slate-800 uppercase">Add batch name</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 mt-4 gap-y-4">
          {([['Season name', 'Enter season name (e.g., Fall - A123)', season, setSeason], ['Batch name', 'Enter batch name (e.g., collection - A123)', batchName, setBatchName]] as const).map(([label, ph, val, set], i) => (
            <label key={label} className={`block border-l border-slate-200 pl-3 ${i ? 'sm:ml-4' : 'mr-4'}`}>
              <span className="text-xs font-bold text-slate-700">{label}</span>
              <input value={val} onChange={e => set(e.target.value)} placeholder={ph} className="mt-3 block w-full text-[10px] text-slate-700 placeholder:text-slate-400 bg-transparent focus:outline-hidden" />
            </label>
          ))}
        </div>
      </div>

      {/* Drop zone + progress */}
      <div {...getRootProps()} className="border border-dashed border-slate-300 rounded-xl px-10 pt-12 pb-8 flex flex-col items-center text-center">
        <input {...getInputProps()} />
        <Upload size={30} className="text-slate-700" />
        <p className="mt-4 text-xs text-slate-700">Drag &amp; drop images or click to browse</p>
        <p className="text-[10px] text-slate-500 mt-2">Support for JPG, PNG up to 10MB each</p>
        <button type="button" onClick={open} className="mt-4 px-4 py-2 bg-slate-700 hover:bg-slate-900 text-white text-[10px] rounded-md cursor-pointer">
          Select Files
        </button>
        <div className="w-full mt-8 pt-8 border-t border-slate-200">
          <p className="text-xs text-slate-700">{total - bad}/{total} images processed</p>
          {bad > 0 && (
            <button type="button" onClick={() => setOnlyBad(v => !v)} className="mt-3 inline-flex items-center gap-1 text-[10px] text-brand-crimson cursor-pointer hover:underline">
              <AlertTriangle size={11} /> {bad} images incorrect
            </button>
          )}
        </div>
      </div>

      {/* Uploaded images: names, with replace / delete per file */}
      <div className="bg-white border border-slate-200 rounded-xl">
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200">
          <h3 className="text-sm font-bold text-slate-800">{onlyBad ? `Incorrect images (${bad})` : `Uploaded images (${total})`}</h3>
          {bad > 0 && (
            <button onClick={() => setOnlyBad(v => !v)} className="text-[10px] text-brand-crimson hover:underline cursor-pointer">
              {onlyBad ? 'Show all images' : `Show ${bad} incorrect only`}
            </button>
          )}
        </div>
        <input ref={replaceInput} type="file" accept="image/png,image/jpeg" hidden onChange={e => { replaceWith(e.target.files?.[0]); e.target.value = ''; }} />
        <ul className="max-h-80 overflow-y-auto divide-y divide-slate-100">
          {shown.map(f => (
            <li key={f.id} className="flex items-center gap-3 px-5 py-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.url} alt="" className="h-10 w-12 rounded object-cover bg-slate-100" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-800 truncate">{f.name}</p>
                <p className="text-[10px] text-slate-400">{f.size}</p>
              </div>
              {f.reason
                ? <span className="flex items-center gap-1 text-[10px] text-brand-crimson"><AlertTriangle size={11} />{f.reason}</span>
                : <span className="text-[10px] text-positive-green font-semibold">Valid</span>}
              <button onClick={() => { replaceId.current = f.id; replaceInput.current?.click(); }} className="flex items-center gap-1 px-2 py-1 border border-slate-300 rounded text-[10px] text-slate-700 hover:bg-slate-50 cursor-pointer">
                <RefreshCw size={11} /> Replace
              </button>
              <button aria-label={`Delete ${f.name}`} onClick={() => remove(f.id)} className="p-1.5 border border-slate-300 rounded text-slate-600 hover:text-brand-crimson hover:border-brand-crimson cursor-pointer">
                <Trash2 size={12} />
              </button>
            </li>
          ))}
          {shown.length === 0 && <li className="px-5 py-6 text-xs text-slate-400 text-center">No images</li>}
        </ul>
      </div>

      <div className="flex justify-end pt-1">
        <button
          onClick={() => onProceed({ season: season.trim(), batch: batchName.trim() })}
          className="flex items-center gap-2 px-5 py-2.5 bg-slate-700 hover:bg-slate-900 text-white font-bold text-[10px] uppercase tracking-wider rounded-md cursor-pointer"
        >
          Analyse Products <ChevronRight size={12} />
        </button>
      </div>
    </div>
  );
}
