import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ALL_PRODUCTS, CATEGORIES } from '../utils/catalog';
import { ProductCard } from '../components/ProductCard';
import {
  FilterToolbar,
  PriceRangeOption,
  SortOption,
  UnitFilterOption,
} from '../components/FilterToolbar';
import { useFilteredProducts } from '../hooks/useFilteredProducts';
import { SeoHead } from '../components/SeoHead';
import { useStore } from '../context/StoreContext';

const PAGE_SIZE = 24;

export const ShopPage: React.FC = () => {
  const { effectiveProducts, adminOverrides } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(() => searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState<PriceRangeOption>('all');
  const [unitFilter, setUnitFilter] = useState<UnitFilterOption>('all');
  const [sortBy, setSortBy] = useState<SortOption>('catalogue');
  const [onlyFlagged, setOnlyFlagged] = useState(() => searchParams.get('flagged') === 'true');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    setSearch(q);
    if (searchParams.get('flagged') === 'true') setOnlyFlagged(true);
  }, [searchParams]);

  const visibleCatalog = effectiveProducts.filter((p) => !adminOverrides[p.id]?.hidden);

  const filtered = useFilteredProducts({
    source: visibleCatalog,
    search,
    category: selectedCategory,
    priceRange,
    unitFilter,
    sortBy,
    onlyFlagged,
  });

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, selectedCategory, priceRange, unitFilter, sortBy, onlyFlagged]);

  const visibleProducts = filtered.slice(0, visibleCount);

  const handleReset = () => {
    setSearch('');
    setSelectedCategory('all');
    setPriceRange('all');
    setUnitFilter('all');
    setSortBy('catalogue');
    setOnlyFlagged(false);
    setSearchParams({});
  };

  return (
    <div className="min-h-screen">
      <SeoHead
        title="All Collections — Complete Catalogue"
        description={`Browse all ${ALL_PRODUCTS.length} authentic VEDAVANTA products across ${CATEGORIES.length} collections with live search, filters, and sorting.`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'VEDAVANTA Complete Catalogue',
          numberOfItems: ALL_PRODUCTS.length,
        }}
      />

      {/* Page Banner */}
      <section className="bg-[#0E2419] text-[#FAF6EE] py-12 sm:py-16 border-b border-[#C68B2C]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.22em] text-[#DFB563] font-semibold">
            Complete Official Catalogue
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-2">
            All {ALL_PRODUCTS.length} Wellness & Living Essentials
          </h1>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 mt-2 max-w-2xl">
            Search in English or Hindi (Devanagari), filter by collection, MRP range, or pack format, and enquire directly on WhatsApp.
          </p>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap gap-2 mt-6">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#D96B27] text-white'
                  : 'bg-[#163626] text-[#FAF6EE]/85 border border-[#C68B2C]/30 hover:border-[#DFB563]'
              }`}
            >
              All ({ALL_PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.rawName}
                type="button"
                onClick={() => setSelectedCategory(cat.rawName)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selectedCategory === cat.rawName
                    ? 'bg-[#D96B27] text-white'
                    : 'bg-[#163626] text-[#FAF6EE]/85 border border-[#C68B2C]/30 hover:border-[#DFB563]'
                }`}
              >
                {cat.displayName} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <FilterToolbar
          search={search}
          onSearchChange={setSearch}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          showCategorySelect
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          unitFilter={unitFilter}
          onUnitFilterChange={setUnitFilter}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          onlyFlagged={onlyFlagged}
          onOnlyFlaggedChange={setOnlyFlagged}
          totalMatching={filtered.length}
          onReset={handleReset}
        />

        {visibleProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#FDFBF7] rounded-3xl border border-[#E4D7C1]">
            <h2 className="font-serif text-3xl font-semibold text-[#0E2419]">No Matching Products Found</h2>
            <p className="text-sm text-[#214B36]/80 mt-2">
              Try clearing a filter or searching by a botanical term such as “tulsi”, “shilajit”, “gold”, or “masala”.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold hover:bg-[#163626]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div className="flex flex-col items-center gap-3 pt-4">
                <p className="text-xs text-[#214B36]/80">
                  Displaying {visibleProducts.length} of {filtered.length} products
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="px-7 py-3 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold hover:bg-[#163626] transition-colors"
                  >
                    Load More Products
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filtered.length)}
                    className="px-7 py-3 rounded-full bg-[#F1E9DA] text-[#0E2419] border border-[#C68B2C]/40 text-sm font-semibold hover:bg-[#E4D7C1] transition-colors"
                  >
                    Show All ({filtered.length})
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
