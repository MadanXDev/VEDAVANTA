import { useMemo } from 'react';
import { Product } from '../types/product';
import { getDisplayMrp, getUnitBucket, matchesSearch } from '../utils/catalog';
import { PriceRangeOption, SortOption, UnitFilterOption } from '../components/FilterToolbar';

interface UseFilteredProductsArgs {
  source: Product[];
  search: string;
  category?: string;
  priceRange: PriceRangeOption;
  unitFilter: UnitFilterOption;
  sortBy: SortOption;
  onlyFlagged: boolean;
}

export function useFilteredProducts({
  source,
  search,
  category = 'all',
  priceRange,
  unitFilter,
  sortBy,
  onlyFlagged,
}: UseFilteredProductsArgs): Product[] {
  return useMemo(() => {
    const filtered = source.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (onlyFlagged && !item.needs_verification) return false;
      if (!matchesSearch(item, search)) return false;

      if (priceRange !== 'all') {
        const mrp = getDisplayMrp(item);
        if (mrp === null) return false;
        if (priceRange === 'under-500' && mrp >= 500) return false;
        if (priceRange === '500-1500' && (mrp < 500 || mrp > 1500)) return false;
        if (priceRange === 'over-1500' && mrp <= 1500) return false;
      }

      if (unitFilter !== 'all') {
        const bucket = getUnitBucket(item.quantity);
        if (bucket !== unitFilter) return false;
      }

      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => (getDisplayMrp(a) ?? Number.MAX_SAFE_INTEGER) - (getDisplayMrp(b) ?? Number.MAX_SAFE_INTEGER));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => (getDisplayMrp(b) ?? -1) - (getDisplayMrp(a) ?? -1));
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }, [source, search, category, priceRange, unitFilter, sortBy, onlyFlagged]);
}
