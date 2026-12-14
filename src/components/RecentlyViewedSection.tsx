import React from 'react';
import { Clock, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

interface RecentlyViewedSectionProps {
  excludeProductId?: string;
}

export const RecentlyViewedSection: React.FC<RecentlyViewedSectionProps> = ({ excludeProductId }) => {
  const { recentlyViewedProducts, clearRecentlyViewed } = useStore();
  const items = recentlyViewedProducts.filter((p) => p.id !== excludeProductId).slice(0, 4);

  if (items.length === 0) return null;

  return (
    <section aria-labelledby="recently-viewed-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#C68B2C] font-semibold">
            <Clock className="w-3.5 h-3.5" />
            Personal History
          </span>
          <h2 id="recently-viewed-heading" className="font-serif text-3xl sm:text-4xl font-semibold text-[#0E2419] mt-1">
            Recently Viewed Products
          </h2>
        </div>
        <button
          type="button"
          onClick={clearRecentlyViewed}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#214B36]/75 hover:text-[#D96B27] transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear History
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
