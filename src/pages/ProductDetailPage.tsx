import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Heart,
  MessageCircle,
  ChevronRight,
  AlertTriangle,
  ShieldCheck,
  Package,
  Sparkles,
  ArrowLeft,
  Check,
  ShoppingBag,
  Zap,
  Plus,
  Minus,
} from 'lucide-react';
import {
  buildWhatsAppEnquiryUrl,
  formatINR,
  getCategoryMeta,
  getPublicVerificationNotes,
} from '../utils/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { SeoHead } from '../components/SeoHead';

export const ProductDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const {
    isWishlisted,
    toggleWishlist,
    recordProductView,
    addToCart,
    startBuyNow,
    effectiveProducts,
    getEffectiveProductById,
  } = useStore();
  const product = getEffectiveProductById(id);

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (product) {
      recordProductView(product.id);
      setSelectedVariantIdx(0);
      setSelectedOption(product.shades_or_options[0] ?? null);
      setActiveImage(product.image);
      setQty(1);
    }
  }, [id, product, recordProductView]);

  const gallery = useMemo(() => {
    if (!product) return [];
    const imgs = [product.image, ...product.additional_images];
    return Array.from(new Set(imgs));
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <SeoHead title="Product Not Found" description="Requested product was not found in the VEDAVANTA catalogue." />
        <h1 className="font-serif text-4xl font-semibold text-[#0E2419]">Product Not Found</h1>
        <p className="text-sm text-[#214B36]">We could not find a product matching ID “{id}”.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Browse All Products
        </Link>
      </div>
    );
  }

  const catMeta = getCategoryMeta(product.category);
  const activeVariant = product.variants[selectedVariantIdx] ?? null;
  const displayMrp = activeVariant ? activeVariant.mrp : product.mrp;
  const displayQty = activeVariant
    ? (activeVariant.quantity ?? activeVariant.option_or_quantity ?? product.quantity)
    : product.quantity;
  const canPurchase = displayMrp !== null;

  const wished = isWishlisted(product.id);
  const whatsappUrl = buildWhatsAppEnquiryUrl(product, activeVariant, selectedOption);

  const related = effectiveProducts.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="min-h-screen">
      <SeoHead
        title={`${product.name} — ${catMeta.displayName}`}
        description={
          product.description ??
          `${product.name} (${product.quantity ?? 'Official Edition'}) in ${catMeta.displayName} — available at VEDAVANTA.`
        }
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          sku: product.id,
          category: catMeta.displayName,
          description: product.description ?? undefined,
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: displayMrp ?? undefined,
          },
        }}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-[#F1E9DA]/70 border-b border-[#E4D7C1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#214B36]">
            <Link to="/" className="hover:text-[#D96B27]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/shop" className="hover:text-[#D96B27]">Shop</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={`/category/${catMeta.slug}`} className="hover:text-[#D96B27] font-medium">
              {catMeta.displayName}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0E2419] font-semibold truncate max-w-xs">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-square rounded-3xl bg-white border border-[#E4D7C1] luxury-card-shadow p-8 flex items-center justify-center relative overflow-hidden">
              <img
                src={activeImage || product.image}
                alt={product.name}
                className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#E4D7C1] text-[11px] font-mono font-semibold text-[#214B36]">
                {product.id}
              </span>
              <span className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-[#0E2419]/90 text-[#DFB563] text-[11px] font-medium">
                PDF Page {product.pdf_page} (Manual p.{product.printed_page})
              </span>
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`w-20 h-20 rounded-xl bg-white p-2 border-2 transition-all flex items-center justify-center ${
                      (activeImage || product.image) === img
                        ? 'border-[#D96B27] shadow-md'
                        : 'border-[#E4D7C1] hover:border-[#C68B2C]'
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img src={img} alt="" className="max-h-full max-w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <Link
                to={`/category/${catMeta.slug}`}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#C68B2C] font-semibold hover:text-[#D96B27]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {catMeta.displayName} • {product.category}
              </Link>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0E2419] mt-2 leading-tight">
                {product.name}
              </h1>
              {product.subtitle && (
                <p className="text-base font-medium text-[#214B36] mt-1">{product.subtitle}</p>
              )}
            </div>

            {/* Pricing Grid */}
            <div className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-[#FDFBF7] border border-[#E4D7C1] luxury-card-shadow">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#214B36]/75 block">MRP</span>
                <span className="text-3xl font-bold text-[#0E2419]">
                  {displayMrp !== null ? formatINR(displayMrp) : 'Price on Enquiry'}
                </span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#214B36]/75 block">Net Quantity</span>
                <span className="text-xl font-semibold text-[#0E2419] inline-flex items-center gap-1.5 mt-1">
                  <Package className="w-4 h-4 text-[#C68B2C]" />
                  {displayQty ?? 'Not Listed'}
                </span>
              </div>
            </div>

            {/* Verification Alert if Flagged */}
            {product.needs_verification && (
              <div className="p-4 rounded-2xl bg-[#D96B27]/10 border border-[#D96B27]/35 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#C25818] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#0E2419] space-y-1">
                  <p className="font-semibold text-[#C25818]">Manual Catalogue Verification Note</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-[#214B36]">
                    {getPublicVerificationNotes(product.verification_notes).map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Variants Selector */}
            {product.variants.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-wider font-semibold text-[#214B36]">
                  Select Pack / Variant
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((v, idx) => {
                    const label = v.quantity ?? v.option_or_quantity ?? `Option ${idx + 1}`;
                    const active = idx === selectedVariantIdx;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => {
                          setSelectedVariantIdx(idx);
                          if (v.image) setActiveImage(v.image);
                        }}
                        className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all text-left ${
                          active
                            ? 'bg-[#0E2419] text-[#FAF6EE] border-[#0E2419] shadow-sm'
                            : 'bg-white text-[#0E2419] border-[#E4D7C1] hover:border-[#C68B2C]'
                        }`}
                      >
                        <span className="block">{label}</span>
                        <span className={`text-[11px] ${active ? 'text-[#DFB563]' : 'text-[#214B36]/80'}`}>
                          MRP {formatINR(v.mrp)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Shades / Options Selector */}
            {product.shades_or_options.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-wider font-semibold text-[#214B36]">
                  Available Shades / Options ({product.shades_or_options.length})
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.shades_or_options.map((opt) => {
                    const active = selectedOption === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedOption(opt)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                          active
                            ? 'bg-[#D96B27] text-white border-[#D96B27] shadow-sm'
                            : 'bg-white text-[#0E2419] border-[#E4D7C1] hover:border-[#C68B2C]'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="space-y-2 pt-2 border-t border-[#E4D7C1]">
              <h2 className="font-serif text-2xl font-semibold text-[#0E2419]">Product Overview & Benefits</h2>
              {product.description ? (
                <p className="text-sm sm:text-base text-[#214B36] leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              ) : (
                <p className="text-sm text-[#214B36]/75 italic">
                  No written description was printed on this card in the PDF manual. Use the WhatsApp Concierge button below for usage instructions or formulation details.
                </p>
              )}
            </div>

            {/* Quantity & Action Buttons */}
            <div className="space-y-3.5 pt-2">
              {canPurchase ? (
                <div className="flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center rounded-xl border border-[#E4D7C1] bg-white">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-3 text-[#0E2419] hover:bg-[#F1E9DA] rounded-l-xl"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-5 text-sm font-bold text-[#0E2419]" data-testid="pdp-qty">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="p-3 text-[#0E2419] hover:bg-[#F1E9DA] rounded-r-xl"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(product, qty, activeVariant, selectedOption)}
                    className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0E2419] hover:bg-[#163626] text-[#FAF6EE] font-semibold text-sm tracking-wide shadow-md transition-all"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#DFB563]" />
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      startBuyNow(product, qty, activeVariant, selectedOption);
                      navigate('/checkout?mode=buy-now');
                    }}
                    className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#D96B27] hover:bg-[#C25818] text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#D96B27]/20 transition-all"
                  >
                    <Zap className="w-4 h-4" />
                    Buy Now
                  </button>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-[#D96B27]/10 border border-[#D96B27]/30 text-xs sm:text-sm text-[#C25818] font-medium">
                  MRP is not listed in the catalogue for this item. Please use the WhatsApp Enquiry button below to request current pricing.
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#D96B27]/10 hover:bg-[#D96B27] text-[#C25818] hover:text-white border border-[#D96B27]/35 font-semibold text-sm tracking-wide transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  Enquire on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border font-semibold text-sm transition-all ${
                    wished
                      ? 'bg-[#0E2419] text-[#DFB563] border-[#0E2419]'
                      : 'bg-white text-[#0E2419] border-[#E4D7C1] hover:border-[#D96B27] hover:text-[#D96B27]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wished ? 'fill-current text-[#D96B27]' : ''}`} />
                  {wished ? 'Saved in Wishlist' : 'Add to Wishlist'}
                </button>
              </div>
            </div>

            {/* Quality Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E4D7C1] text-xs text-[#214B36]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C68B2C]" />
                <span>Original catalogue pricing & pack specs preserved</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C68B2C]" />
                <span>Direct Asclepius / VEDAVANTA concierge support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="bg-[#F1E9DA]/60 border-y border-[#E4D7C1] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#C68B2C] font-semibold">
                  More from {catMeta.displayName}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0E2419] mt-1">
                  Complementary Selections
                </h2>
              </div>
              <Link
                to={`/category/${catMeta.slug}`}
                className="text-xs font-semibold text-[#0E2419] hover:text-[#D96B27] underline"
              >
                View All in {catMeta.displayName}
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      <RecentlyViewedSection excludeProductId={product.id} />
    </div>
  );
};
