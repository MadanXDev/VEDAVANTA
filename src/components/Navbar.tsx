import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  Leaf,
  ArrowRight,
  ShoppingBag,
  Shield,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { ALL_PRODUCTS, CATEGORIES, formatINR, getCategoryMeta, getDisplayMrp, matchesSearch } from '../utils/catalog';
import { useStore } from '../context/StoreContext';

export const Navbar: React.FC = () => {
  const { wishlistIds, setWishlistOpen, cartItemCount, setCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setSearchFocused(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return ALL_PRODUCTS.filter((p) => matchesSearch(p, searchQuery)).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      navigate('/shop');
    } else {
      navigate(`/shop?q=${encodeURIComponent(q)}`);
    }
    setSearchFocused(false);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Top Announcement Ribbon */}
      <div className="bg-[#091811] text-[#FAF6EE] text-xs py-2 px-4 border-b border-[#C68B2C]/25">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 tracking-wide">
            <Leaf className="w-3.5 h-3.5 text-[#DFB563]" />
            <span className="font-medium text-[#DFB563]">{BRAND.tagline}</span>
            <span className="hidden sm:inline text-[#FAF6EE]/70">
              • Complete Official Catalogue ({ALL_PRODUCTS.length} Products across {CATEGORIES.length} Collections)
            </span>
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-[#FAF6EE]/75 hover:text-[#DFB563] transition-colors font-medium"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(`Namaste ${BRAND.name} Concierge, I would like assistance with your wellness catalogue.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#DFB563] hover:text-white transition-colors font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-[#0E2419]/95 backdrop-blur-md text-[#FAF6EE] border-b border-[#C68B2C]/30 shadow-lg">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0 group min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#C68B2C]/70 bg-[#163626] flex items-center justify-center shadow-inner group-hover:border-[#DFB563] transition-colors shrink-0">
              <span className="font-serif text-base sm:text-xl font-bold text-[#DFB563]">V</span>
            </div>
            <div className="min-w-0">
              <span className="font-serif text-lg sm:text-2xl xl:text-3xl font-semibold tracking-[0.08em] sm:tracking-[0.14em] text-[#FAF6EE] block leading-none">
                {BRAND.name}
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.22em] uppercase text-[#DFB563] block mt-0.5 sm:mt-1">
                Nature’s Wisdom
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <Link to="/" className="hover:text-[#DFB563] transition-colors">
              Home
            </Link>
            <Link to="/shop" className="hover:text-[#DFB563] transition-colors">
              All Products
            </Link>

            {/* Categories Mega Dropdown */}
            <div ref={megaRef} className="relative">
              <button
                type="button"
                onClick={() => setMegaOpen((o) => !o)}
                className="inline-flex items-center gap-1 hover:text-[#DFB563] transition-colors py-2"
                aria-expanded={megaOpen}
              >
                <span>Collections</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
              </button>

              {megaOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[680px] rounded-2xl bg-[#FAF6EE] text-[#0E2419] border border-[#C68B2C]/40 shadow-2xl p-6 z-50 animate-fade-up">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E4D7C1]">
                    <div>
                      <p className="font-serif text-xl font-semibold text-[#0E2419]">
                        Explore All {CATEGORIES.length} Collections
                      </p>
                      <p className="text-xs text-[#214B36]/80">
                        Directly curated from the official 11-page product manual
                      </p>
                    </div>
                    <Link
                      to="/shop"
                      className="text-xs font-semibold text-[#D96B27] hover:underline inline-flex items-center gap-1"
                    >
                      View All {ALL_PRODUCTS.length} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/category/${cat.slug}`}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#F1E9DA] transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white border border-[#E4D7C1] p-1 flex items-center justify-center shrink-0">
                          <img src={cat.heroImage} alt="" className="max-h-full max-w-full object-contain" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#0E2419] group-hover:text-[#D96B27] truncate">
                            {cat.displayName}
                          </p>
                          <p className="text-[11px] text-[#214B36]/70">
                            {cat.count} products
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/wishlist" className="hover:text-[#DFB563] transition-colors">
              Wishlist
            </Link>
            <Link to="/about" className="hover:text-[#DFB563] transition-colors">
              Heritage
            </Link>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Desktop Instant Search */}
            <div ref={searchRef} className="relative hidden md:block w-64 xl:w-72">
              <form onSubmit={handleSearchSubmit}>
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search herbs, tulsi, kajal..."
                  aria-label="Search products"
                  className="w-full pl-9 pr-4 py-2 rounded-full bg-[#163626] text-sm text-[#FAF6EE] placeholder:text-[#FAF6EE]/55 border border-[#C68B2C]/35 focus:outline-none focus:border-[#DFB563] transition-colors"
                />
                <Search className="w-4 h-4 text-[#DFB563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </form>

              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 top-full mt-2 w-96 rounded-2xl bg-[#FAF6EE] text-[#0E2419] border border-[#C68B2C]/40 shadow-2xl overflow-hidden z-50">
                  {searchResults.length === 0 ? (
                    <div className="p-5 text-center text-sm text-[#214B36]">
                      No products found for “{searchQuery}”.
                    </div>
                  ) : (
                    <>
                      <div className="divide-y divide-[#F1E9DA] max-h-80 overflow-y-auto">
                        {searchResults.map((item) => {
                          const mrp = getDisplayMrp(item);
                          return (
                            <Link
                              key={item.id}
                              to={`/product/${item.id}`}
                              className="flex items-center gap-3 p-3 hover:bg-[#F1E9DA] transition-colors"
                            >
                              <div className="w-12 h-12 rounded-lg bg-white border border-[#E4D7C1] p-1 flex items-center justify-center shrink-0">
                                <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] uppercase tracking-wider text-[#C68B2C] font-semibold">
                                  {getCategoryMeta(item.category).displayName}
                                </p>
                                <p className="text-sm font-semibold text-[#0E2419] truncate">{item.name}</p>
                              </div>
                              <span className="text-xs font-bold text-[#0E2419] shrink-0">
                                {mrp !== null ? formatINR(mrp) : 'Enquire'}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full py-2.5 bg-[#0E2419] text-[#DFB563] text-xs font-semibold tracking-wide hover:bg-[#163626] transition-colors"
                      >
                        See all results for “{searchQuery}” →
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Wishlist Drawer Trigger */}
            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Open wishlist"
              className="relative inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-full bg-[#163626] border border-[#C68B2C]/40 hover:border-[#DFB563] text-sm font-medium transition-colors"
            >
              <Heart className={`w-4 h-4 ${wishlistIds.length > 0 ? 'text-[#D96B27] fill-current' : 'text-[#DFB563]'}`} />
              <span className="hidden xl:inline text-xs font-semibold">Wishlist</span>
              <span className="inline-flex items-center justify-center min-w-4 h-4 sm:min-w-5 sm:h-5 px-1 sm:px-1.5 rounded-full bg-[#D96B27] text-white text-[10px] sm:text-[11px] font-bold">
                {wishlistIds.length}
              </span>
            </button>

            {/* Shopping Cart Drawer Trigger */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping cart"
              className="relative inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-full bg-[#163626] border border-[#C68B2C]/40 hover:border-[#DFB563] text-sm font-medium transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-[#DFB563]" />
              <span className="hidden xl:inline text-xs font-semibold">Cart</span>
              <span className="inline-flex items-center justify-center min-w-4 h-4 sm:min-w-5 sm:h-5 px-1 sm:px-1.5 rounded-full bg-[#C68B2C] text-[#091811] text-[10px] sm:text-[11px] font-bold">
                {cartItemCount}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-1.5 sm:p-2 rounded-lg bg-[#163626] border border-[#C68B2C]/35 text-[#FAF6EE]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0E2419] border-t border-[#C68B2C]/25 px-4 py-5 space-y-5 max-h-[80vh] overflow-y-auto">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products (Hindi or English)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#163626] text-sm text-[#FAF6EE] placeholder:text-[#FAF6EE]/55 border border-[#C68B2C]/35"
              />
              <Search className="w-4 h-4 text-[#DFB563] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </form>

            <div className="flex flex-col gap-2 text-sm font-medium">
              <Link to="/" className="py-2 px-3 rounded-lg hover:bg-[#163626]">Home</Link>
              <Link to="/shop" className="py-2 px-3 rounded-lg hover:bg-[#163626]">
                All Products ({ALL_PRODUCTS.length})
              </Link>
              <Link to="/wishlist" className="py-2 px-3 rounded-lg hover:bg-[#163626]">
                Wishlist ({wishlistIds.length})
              </Link>
              <Link to="/cart" className="py-2 px-3 rounded-lg hover:bg-[#163626]">
                Shopping Cart ({cartItemCount})
              </Link>
              <Link to="/about" className="py-2 px-3 rounded-lg hover:bg-[#163626]">Our Heritage</Link>
              <Link to="/admin" className="py-2 px-3 rounded-lg hover:bg-[#163626] text-[#DFB563]">Admin Dashboard</Link>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-[#DFB563] font-semibold mb-2 px-1">
                All {CATEGORIES.length} Categories
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#163626]/70 hover:bg-[#163626] text-xs"
                  >
                    <span>{cat.displayName}</span>
                    <span className="text-[#DFB563] font-semibold">{cat.count}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
