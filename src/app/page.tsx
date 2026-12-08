"use client";

import { useState } from 'react';
import Shell from '@/components/layout/Shell';
import TrendIntelligence from '@/components/views/TrendIntelligence';
import NewProductIntelligence from '@/components/views/NewProductIntelligence';
import LaunchIntelligence from '@/components/views/LaunchIntelligence';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'trend' | 'new-product' | 'launch'>('trend');
  const [finalised, setFinalised] = useState<string[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string>('WH-A92K7');

  const handleNavigateToLaunch = (productId: string) => {
    setSelectedProductId(productId);
    setActiveTab('launch');
  };

  return (
    <Shell activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'trend' && <TrendIntelligence onCreateProducts={() => setActiveTab('new-product')} />}
      {/* Kept mounted so batch names, analysis state and the product list survive a trip to Launch Intelligence */}
      <div hidden={activeTab !== 'new-product'}>
        <NewProductIntelligence onNavigateToLaunch={handleNavigateToLaunch} finalised={finalised} active={activeTab === 'new-product'} />
      </div>
      {activeTab === 'launch' && (
        <LaunchIntelligence
          productId={selectedProductId}
          onBack={() => setActiveTab('new-product')}
          onFinalise={id => { setFinalised(f => (f.includes(id) ? f : [...f, id])); setActiveTab('new-product'); }}
        />
      )}
    </Shell>
  );
}
