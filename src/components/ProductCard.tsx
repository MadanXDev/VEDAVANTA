import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, AlertTriangle, Sparkles, ShoppingBag, Zap } from 'lucide-react';
import { Product } from '../types/product';
import {
  buildWhatsAppEnquiryUrl,
  formatINR,
  getCategoryMeta,
  getDisplayMrp,
  getPublicVerificationNotes,
} from '../utils/catalog';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  badge?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, badge }) => {
  const { isWishlisted, toggleWishlist, addToCart, startBuyNow } = useStore();
  const navigate = useNavigate();
  const wished = isWishlisted(product.id);
  const catMeta = getCategoryMeta(product.category);
  const mrp = getDisplayMrp(product);
  const hasVariants = product.variants.length > 0;
  const canPurchase = mrp !== null;
  const whatsappUrl = buildWhatsAppEnquiryUrl(product);

  const handleBuyNow = () => {
    startBuyNow(product, 1);
    navigate('/checkout?mode=buy-now');
  };

  return (
    <article className="group relative flex flex-col bg-[#FDFBF7] rounded-2xl border border-[#E4D7C1] overflow-hidden luxury-card-shadow hover:luxury-card-shadow-hover hover:border-[#C68B2C]/60 transition-all duration-300">
      {/* Image Stage */}
      <div className="relative aspect-[4/3] bg-white overflow-hidden border-b border-[#F1E9DA] p-5 flex items-center justify-center">
        <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
          <img
            src={product.image}
            alt={`${product.name} — ${catMeta.displayName}`}
            loading="lazy"
            className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Top Left Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {badge && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#0E2419] text-[#DFB563] shadow-sm">
              <Sparkles className="w-3 h-3 text-[#D96B27]" />
              {badge}
            </span>
          )}
          {product.needs_verification && (
            <span
              title={getPublicVerificationNotes(product.verification_notes).join(' ')}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#FAF6EE]/95 text-[#C25818] border border-[#D96B27]/40"
            >
              <AlertTriangle className="w-2.5 h-2.5" />
              Verify Info
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 border ${
            wished
              ? 'bg-[#D96B27] text-white border-[#D96B27] scale-105 shadow-md'
              : 'bg-[#FAF6EE]/90 text-[#0E2419] border-[#E4D7C1] hover:border-[#D96B27] hover:text-[#D96B27]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wished ? 'fill-current' : ''}`} />
        </button>

        {/* Quantity Chip */}
        {product.quantity && (
          <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-md bg-[#FAF6EE]/95 border border-[#E4D7C1] text-[11px] font-semibold text-[#163626] tracking-wide">
            {product.quantity}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <Link
            to={`/category/${catMeta.slug}`}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C68B2C] hover:text-[#D96B27] transition-colors truncate"
          >
            {catMeta.displayName}
          </Link>
          <span className="text-[10px] font-mono text-[#214B36]/60 shrink-0">{product.id}</span>
        </div>

        <Link to={`/product/${product.id}`} className="block group-hover:text-[#D96B27] transition-colors">
          <h3 className="font-serif text-xl font-semibold leading-snug text-[#0E2419] line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {product.subtitle && (
          <p className="text-xs font-medium text-[#214B36]/80 mt-0.5">{product.subtitle}</p>
        )}

        {product.description ? (
          <p className="text-xs text-[#214B36]/80 leading-relaxed mt-2 line-clamp-2">
            {product.description}
          </p>
        ) : (
          <p className="text-xs text-[#214B36]/60 italic mt-2">
            {product.shades_or_options.length > 0
              ? `${product.shades_or_options.length} curated options: ${product.shades_or_options.slice(0, 3).join(', ')}${product.shades_or_options.length > 3 ? '…' : ''}`
              : 'Authentic Asclepius Wellness formulation from the official catalogue.'}
          </p>
        )}

        {/* Pricing Footer */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#F1E9DA]">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#214B36]/70 block">
                {hasVariants ? 'Starting MRP' : 'MRP'}
              </span>
              <span className="text-xl font-bold text-[#0E2419]">
                {mrp !== null ? formatINR(mrp) : 'Price on Enquiry'}
              </span>
            </div>
            {product.quantity && (
              <span className="text-xs font-semibold text-[#214B36] bg-[#F1E9DA] px-2.5 py-0.5 rounded-full">
                {product.quantity}
              </span>
            )}
          </div>

          <div className="space-y-2 pt-3">
            {canPurchase ? (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => addToCart(product, 1)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0E2419] text-[#FAF6EE] text-xs font-semibold tracking-wide hover:bg-[#163626] transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#DFB563]" />
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#D96B27] text-white text-xs font-semibold tracking-wide hover:bg-[#C25818] transition-colors shadow-xs"
                >
                  <Zap className="w-3.5 h-3.5" />
                  Buy Now
                </button>
              </div>
            ) : (
              <p className="text-[11px] text-[#C25818] bg-[#D96B27]/10 border border-[#D96B27]/25 rounded-lg px-2.5 py-1.5 text-center font-medium">
                Enquire on WhatsApp for MRP
              </p>
            )}

            <div className="grid grid-cols-[1fr_auto] gap-2">
              <Link
                to={`/product/${product.id}`}
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-[#F1E9DA] text-[#0E2419] border border-[#E4D7C1] text-xs font-semibold tracking-wide hover:border-[#C68B2C] transition-colors"
              >
                View Details
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire on WhatsApp about ${product.name}`}
                title="Enquire on WhatsApp"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#D96B27]/10 text-[#C25818] border border-[#D96B27]/30 hover:bg-[#D96B27] hover:text-white transition-all text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
