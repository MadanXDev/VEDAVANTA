import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { buildWishlistWhatsAppUrl, formatINR, getDisplayMrp } from '../utils/catalog';
import { SeoHead } from '../components/SeoHead';

export const WishlistPage: React.FC = () => {
  const { wishlistProducts, clearWishlist } = useStore();
  const totalMrp = wishlistProducts.reduce((acc, item) => acc + (getDisplayMrp(item) ?? 0), 0);

  return (
    <div className="min-h-screen">
      <SeoHead
        title="Saved Wishlist"
        description="Review your saved VEDAVANTA Ayurvedic wellness, skincare, and lifestyle products and send a single WhatsApp enquiry."
      />

      <section className="bg-[#0E2419] text-[#FAF6EE] py-12 border-b border-[#C68B2C]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#DFB563] font-semibold flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-[#D96B27] fill-current" />
              Personal Curated List
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-1">
              Your Wishlist ({wishlistProducts.length})
            </h1>
          </div>

          {wishlistProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWishlistWhatsAppUrl(wishlistProducts)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D96B27] hover:bg-[#C25818] text-white text-sm font-semibold shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire All on WhatsApp
              </a>
              <button
                type="button"
                onClick={clearWishlist}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-[#163626] border border-[#C68B2C]/40 text-xs font-semibold text-[#FAF6EE] hover:border-[#D96B27]"
              >
                <Trash2 className="w-4 h-4" /> Clear Wishlist
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {wishlistProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#FDFBF7] rounded-3xl border border-[#E4D7C1] max-w-2xl mx-auto px-6">
            <div className="w-16 h-16 rounded-full bg-[#F1E9DA] flex items-center justify-center mx-auto mb-4">
              <Heart className="w-7 h-7 text-[#C68B2C]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#0E2419]">No Saved Items Yet</h2>
            <p className="text-sm text-[#214B36]/80 mt-2">
              Tap the heart icon on any product card to save formulations here for quick comparison or WhatsApp enquiry.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold hover:bg-[#163626]"
            >
              Explore Complete Catalogue <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="p-5 rounded-2xl bg-[#FDFBF7] border border-[#E4D7C1] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-6 text-sm">
                <div>
                  <span className="text-xs text-[#214B36]/70 block">Items Saved</span>
                  <span className="font-bold text-lg text-[#0E2419]">{wishlistProducts.length}</span>
                </div>
                <div>
                  <span className="text-xs text-[#214B36]/70 block">Estimated Total MRP</span>
                  <span className="font-bold text-lg text-[#0E2419]">{formatINR(totalMrp)}</span>
                </div>
              </div>
              <Link to="/shop" className="text-xs font-semibold text-[#0E2419] underline hover:text-[#D96B27]">
                + Add More Products
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
