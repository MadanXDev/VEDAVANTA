import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../utils/catalog';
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

export const CategoryPage: React.FC = () => {
  const { slug = '' } = useParams();
  const { effectiveProducts, adminOverrides } = useStore();
  const category = getCategoryBySlug(slug);

  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState<PriceRangeOption>('all');
  const [unitFilter, setUnitFilter] = useState<UnitFilterOption>('all');
  const [sortBy, setSortBy] = useState<SortOption>('catalogue');
  const [onlyFlagged, setOnlyFlagged] = useState(false);

  useEffect(() => {
    setSearch('');
    setPriceRange('all');
    setUnitFilter('all');
    setSortBy('catalogue');
    setOnlyFlagged(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const categoryProducts = category
    ? effectiveProducts.filter((p) => p.category === category.rawName && !adminOverrides[p.id]?.hidden)
    : [];

  const filtered = useFilteredProducts({
    source: categoryProducts,
    search,
    priceRange,
    unitFilter,
    sortBy,
    onlyFlagged,
  });

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <SeoHead title="Category Not Found" description="Requested category was not found." />
        <h1 className="font-serif text-4xl font-semibold text-[#0E2419]">Collection Not Found</h1>
        <p className="text-sm text-[#214B36]">Explore all 14 curated departments in our catalogue.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop All
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SeoHead
        title={`${category.displayName} (${category.count} Products)`}
        description={`${category.tagline} Shop ${category.count} authentic ${category.displayName} (${category.rawName}) products at VEDAVANTA.`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `${category.displayName} — VEDAVANTA`,
          description: category.tagline,
          numberOfItems: category.count,
        }}
      />

      {/* Category Hero */}
      <section className="bg-[#0E2419] text-[#FAF6EE] py-12 sm:py-16 border-b border-[#C68B2C]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#DFB563] mb-4">
            <Link to="/" className="hover:underline">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/shop" className="hover:underline">All Collections</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#FAF6EE]">{category.displayName}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[#163626] border border-[#C68B2C]/45 text-[11px] font-semibold tracking-widest uppercase text-[#DFB563]">
                {category.rawName} • {category.count} Products
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold">{category.displayName}</h1>
              <p className="text-sm sm:text-base text-[#FAF6EE]/80">{category.tagline}</p>
            </div>

            <div className="w-24 h-24 rounded-2xl bg-white p-2.5 border-2 border-[#C68B2C]/60 flex items-center justify-center shrink-0 shadow-lg">
              <img src={category.heroImage} alt={category.displayName} className="max-h-full max-w-full object-contain" />
            </div>
          </div>

          {/* Sibling Category Quick Switcher */}
          <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-white/10">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  cat.slug === category.slug
                    ? 'bg-[#D96B27] text-white font-semibold'
                    : 'bg-[#163626]/80 text-[#FAF6EE]/80 border border-[#C68B2C]/25 hover:border-[#DFB563]'
                }`}
              >
                {cat.displayName} ({cat.count})
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Toolbar & Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <FilterToolbar
          search={search}
          onSearchChange={setSearch}
          showCategorySelect={false}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          unitFilter={unitFilter}
          onUnitFilterChange={setUnitFilter}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          onlyFlagged={onlyFlagged}
          onOnlyFlaggedChange={setOnlyFlagged}
          totalMatching={filtered.length}
          onReset={() => {
            setSearch('');
            setPriceRange('all');
            setUnitFilter('all');
            setSortBy('catalogue');
            setOnlyFlagged(false);
          }}
        />

        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-[#FDFBF7] rounded-3xl border border-[#E4D7C1]">
            <h2 className="font-serif text-3xl font-semibold text-[#0E2419]">No Products Match Your Filter</h2>
            <p className="text-sm text-[#214B36]/80 mt-2">Try resetting your search or price filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
