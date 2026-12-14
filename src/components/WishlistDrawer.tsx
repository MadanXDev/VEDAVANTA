import React from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, Trash2, MessageCircle, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildWishlistWhatsAppUrl,
  formatINR,
  getCategoryMeta,
  getDisplayMrp,
} from '../utils/catalog';

export const WishlistDrawer: React.FC = () => {
  const { isWishlistOpen, setWishlistOpen, wishlistProducts, toggleWishlist, clearWishlist } = useStore();

  if (!isWishlistOpen) return null;

  const totalMrp = wishlistProducts.reduce((acc, item) => acc + (getDisplayMrp(item) ?? 0), 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#091811]/60 backdrop-blur-xs transition-opacity"
        onClick={() => setWishlistOpen(false)}
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Wishlist drawer"
        className="relative z-10 w-full max-w-md bg-[#FAF6EE] h-full shadow-2xl border-l border-[#E4D7C1] flex flex-col"
      >
        <div className="px-6 py-5 bg-[#0E2419] text-[#FAF6EE] flex items-center justify-between border-b border-[#C68B2C]/30">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#D96B27] fill-current" />
            <div>
              <h2 className="font-serif text-2xl font-semibold leading-none">Your Wishlist</h2>
              <p className="text-xs text-[#DFB563] mt-1">{wishlistProducts.length} saved item(s)</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {wishlistProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12">
              <div className="w-16 h-16 rounded-full bg-[#F1E9DA] flex items-center justify-center mb-4">
                <Heart className="w-7 h-7 text-[#C68B2C]" />
              </div>
              <h3 className="font-serif text-2xl text-[#0E2419] font-semibold">Your Wishlist is Empty</h3>
              <p className="text-sm text-[#214B36]/80 mt-2 max-w-xs">
                Save Ayurvedic formulations, beauty elixirs, and spices while browsing to compare or enquire on WhatsApp.
              </p>
              <Link
                to="/shop"
                onClick={() => setWishlistOpen(false)}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold hover:bg-[#163626]"
              >
                Explore Collection <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            wishlistProducts.map((item) => {
              const mrp = getDisplayMrp(item);
              return (
                <div
                  key={item.id}
                  className="flex gap-3.5 p-3 rounded-xl bg-[#FDFBF7] border border-[#E4D7C1] shadow-xs"
                >
                  <Link
                    to={`/product/${item.id}`}
                    onClick={() => setWishlistOpen(false)}
                    className="w-20 h-20 rounded-lg bg-white border border-[#F1E9DA] p-2 flex items-center justify-center shrink-0"
                  >
                    <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C68B2C]">
                      {getCategoryMeta(item.category).displayName}
                    </p>
                    <Link
                      to={`/product/${item.id}`}
                      onClick={() => setWishlistOpen(false)}
                      className="font-serif text-lg font-semibold text-[#0E2419] hover:text-[#D96B27] block truncate"
                    >
                      {item.name}
                    </Link>
                    <div className="flex items-center gap-2 text-xs text-[#214B36] mt-1">
                      <span className="font-bold text-[#0E2419]">
                        MRP {mrp !== null ? formatINR(mrp) : 'Price on Enquiry'}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="self-start p-1.5 text-[#214B36]/60 hover:text-[#D96B27] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {wishlistProducts.length > 0 && (
          <div className="p-5 bg-[#FDFBF7] border-t border-[#E4D7C1] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#214B36]">Estimated Total (MRP)</span>
              <span className="font-bold text-[#0E2419]">
                {formatINR(totalMrp)}
              </span>
            </div>
            <a
              href={buildWishlistWhatsAppUrl(wishlistProducts)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D96B27] text-white font-semibold text-sm hover:bg-[#C25818] transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Enquire All on WhatsApp
            </a>
            <div className="flex items-center justify-between pt-1">
              <Link
                to="/wishlist"
                onClick={() => setWishlistOpen(false)}
                className="text-xs font-semibold text-[#0E2419] underline hover:text-[#D96B27]"
              >
                Open Full Wishlist Page
              </Link>
              <button
                type="button"
                onClick={clearWishlist}
                className="text-xs text-[#214B36]/70 hover:text-[#D96B27]"
              >
                Clear All
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
