import React, { useState } from 'react';
import CollectionListTable from './CollectionListTable';
import ImageUploadWizard from './ImageUploadWizard';
import ProductAttributeSelection from './ProductAttributeSelection';
import ProductFilterBar from '../ui/ProductFilterBar';
import { DEFAULT_FILTERS, ProductFilters } from '../../data/products';

interface NewProductIntelligenceProps {
  onNavigateToLaunch: (productId: string) => void;
  finalised: string[];
  active: boolean;
}

export default function NewProductIntelligence({ onNavigateToLaunch, finalised, active }: NewProductIntelligenceProps) {
  const [activeSubView, setActiveSubView] = useState<'list' | 'upload' | 'detail'>('list');
  const [filters, setFilters] = useState<ProductFilters>(DEFAULT_FILTERS);
  const [ready, setReady] = useState(true); // false while a freshly uploaded batch is being analysed
  const [seen, setSeen] = useState(finalised.length);
  if (seen !== finalised.length) { setSeen(finalised.length); setActiveSubView('list'); }

  const handleAnalyse = (names: { season: string; batch: string }) => {
    setFilters(f => ({ ...f, season: names.season || f.season, batch: names.batch || f.batch }));
    setReady(false);
    setActiveSubView('list');
    setTimeout(() => setReady(true), 5000);
  };

  const [selectedProductId, setSelectedProductId] = useState<string>('WH-A92K7');

  const handleViewDetail = (productId: string) => {
    setSelectedProductId(productId);
    setActiveSubView('detail');
  };

  const detail = activeSubView === 'detail';
  return (
    <>
    {detail && (
      <ProductAttributeSelection
        productId={selectedProductId}
        onBack={() => setActiveSubView('list')}
        onConfirmSelection={() => onNavigateToLaunch(selectedProductId)}
      />
    )}
    {/* kept mounted behind the detail view so list statuses keep their progress */}
    <div hidden={detail} className="space-y-5">
      <ProductFilterBar filters={filters} onChange={setFilters} />

      {/* Navigation Sub-Tabs */}
      <div className="border-b border-slate-200 flex gap-8">
        <button
          onClick={() => setActiveSubView('upload')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
            activeSubView === 'upload'
              ? 'border-brand-crimson text-brand-crimson'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          Upload Images
        </button>
        <button
          onClick={() => setActiveSubView('list')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
            activeSubView === 'list'
              ? 'border-brand-crimson text-brand-crimson'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          New Product List
        </button>
      </div>

      {/* Sub-view Rendering */}
      <div>
        {activeSubView === 'list' ? (
          <CollectionListTable
            onViewProductDetail={handleViewDetail}
            onNavigateToUpload={() => setActiveSubView('upload')}
            filters={filters}
            ready={ready}
            active={active && !detail}
            finalised={finalised}
          />
        ) : (
          <ImageUploadWizard
            onProceed={handleAnalyse}
            onNavigateToList={() => setActiveSubView('list')}
          />
        )}
      </div>
    </div>
    </>
  );
}
