import React from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { CATEGORIES } from '../utils/catalog';

export type SortOption = 'catalogue' | 'price-asc' | 'price-desc' | 'name-asc';
export type PriceRangeOption = 'all' | 'under-500' | '500-1500' | 'over-1500';
export type UnitFilterOption = 'all' | 'weight' | 'liquid' | 'count' | 'other';

interface FilterToolbarProps {
  search: string;
  onSearchChange: (val: string) => void;
  selectedCategory?: string;
  onCategoryChange?: (rawCat: string) => void;
  showCategorySelect?: boolean;
  priceRange: PriceRangeOption;
  onPriceRangeChange: (val: PriceRangeOption) => void;
  unitFilter: UnitFilterOption;
  onUnitFilterChange: (val: UnitFilterOption) => void;
  sortBy: SortOption;
  onSortByChange: (val: SortOption) => void;
  onlyFlagged: boolean;
  onOnlyFlaggedChange: (val: boolean) => void;
  totalMatching: number;
  onReset: () => void;
}

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  search,
  onSearchChange,
  selectedCategory = 'all',
  onCategoryChange,
  showCategorySelect = true,
  priceRange,
  onPriceRangeChange,
  unitFilter,
  onUnitFilterChange,
  sortBy,
  onSortByChange,
  onlyFlagged,
  onOnlyFlaggedChange,
  totalMatching,
  onReset,
}) => {
  const hasActiveFilters =
    search.trim() !== '' ||
    (showCategorySelect && selectedCategory !== 'all') ||
    priceRange !== 'all' ||
    unitFilter !== 'all' ||
    sortBy !== 'catalogue' ||
    onlyFlagged;

  return (
    <div className="bg-[#FDFBF7] border border-[#E4D7C1] rounded-2xl p-4 sm:p-5 luxury-card-shadow space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3.5 items-center">
        {/* Search Box */}
        <div className="lg:col-span-4 relative">
          <Search className="w-4 h-4 text-[#C68B2C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search name, ingredient, Hindi or English..."
            aria-label="Filter products by keyword"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E4D7C1] text-sm text-[#0E2419] placeholder:text-[#214B36]/50 focus:outline-none focus:border-[#C68B2C]"
          />
        </div>

        {/* Category Select */}
        {showCategorySelect && onCategoryChange && (
          <div className="lg:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              aria-label="Filter by category"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4D7C1] text-sm text-[#0E2419] focus:outline-none focus:border-[#C68B2C]"
            >
              <option value="all">All Collections ({CATEGORIES.reduce((a, b) => a + b.count, 0)})</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.rawName} value={cat.rawName}>
                  {cat.displayName} ({cat.count})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Price Range */}
        <div className={showCategorySelect ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <select
            value={priceRange}
            onChange={(e) => onPriceRangeChange(e.target.value as PriceRangeOption)}
            aria-label="Filter by MRP price range"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4D7C1] text-sm text-[#0E2419] focus:outline-none focus:border-[#C68B2C]"
          >
            <option value="all">All Prices (MRP)</option>
            <option value="under-500">Under ₹500</option>
            <option value="500-1500">₹500 – ₹1,500</option>
            <option value="over-1500">Above ₹1,500</option>
          </select>
        </div>

        {/* Unit / Form Filter */}
        <div className={showCategorySelect ? 'lg:col-span-3' : 'lg:col-span-2'}>
          <select
            value={unitFilter}
            onChange={(e) => onUnitFilterChange(e.target.value as UnitFilterOption)}
            aria-label="Filter by pack format"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4D7C1] text-sm text-[#0E2419] focus:outline-none focus:border-[#C68B2C]"
          >
            <option value="all">All Formats</option>
            <option value="weight">Powders, Bars & Spices (GM/KG)</option>
            <option value="liquid">Juices, Oils & Liquids (ML)</option>
            <option value="count">Tablets, Capsules & Packs</option>
            <option value="other">Apparels & Lifestyle</option>
          </select>
        </div>

        {/* Sort */}
        {!showCategorySelect && (
          <div className="lg:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4D7C1] text-sm text-[#0E2419] focus:outline-none focus:border-[#C68B2C]"
            >
              <option value="catalogue">Sort: Catalogue Order</option>
              <option value="price-asc">MRP: Low to High</option>
              <option value="price-desc">MRP: High to Low</option>
              <option value="name-asc">Name: A – Z</option>
            </select>
          </div>
        )}
      </div>

      {/* Bottom Row: Sort (when category select visible), Verify Toggle & Result Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F1E9DA] text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0E2419]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#C68B2C]" />
            Showing <span className="text-[#D96B27]">{totalMatching}</span> product(s)
          </span>

          <label className="inline-flex items-center gap-2 cursor-pointer text-[#214B36] select-none">
            <input
              type="checkbox"
              checked={onlyFlagged}
              onChange={(e) => onOnlyFlaggedChange(e.target.checked)}
              className="rounded border-[#C68B2C] text-[#D96B27] focus:ring-[#D96B27]"
            />
            <span>Flagged for PDF verification only</span>
          </label>
        </div>

        <div className="flex items-center gap-3">
          {showCategorySelect && (
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="px-3 py-1.5 rounded-lg bg-white border border-[#E4D7C1] text-xs font-medium text-[#0E2419]"
            >
              <option value="catalogue">Sort: Catalogue Order</option>
              <option value="price-asc">MRP: Low to High</option>
              <option value="price-desc">MRP: High to Low</option>
              <option value="name-asc">Name: A – Z</option>
            </select>
          )}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F1E9DA] text-[#0E2419] font-semibold hover:bg-[#E4D7C1] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
