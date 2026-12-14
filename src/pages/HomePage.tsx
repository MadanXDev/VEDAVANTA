import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Leaf,
  Award,
  MessageCircle,
  ShieldCheck,
  Compass,
} from 'lucide-react';
import { BRAND, FEATURED_IDS, NEW_ARRIVAL_IDS } from '../config/brand';
import { ALL_PRODUCTS, CATEGORIES } from '../utils/catalog';
import { ProductCard } from '../components/ProductCard';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { SeoHead } from '../components/SeoHead';
import { useStore } from '../context/StoreContext';

export const HomePage: React.FC = () => {
  const { effectiveProducts, adminOverrides } = useStore();
  const visible = effectiveProducts.filter((p) => !adminOverrides[p.id]?.hidden);
  const featuredProducts = visible.filter((p) => {
    const ov = adminOverrides[p.id];
    return ov?.featured !== undefined ? ov.featured : FEATURED_IDS.includes(p.id);
  }).slice(0, 8);
  const newArrivals = visible.filter((p) => {
    const ov = adminOverrides[p.id];
    return ov?.newArrival !== undefined ? ov.newArrival : NEW_ARRIVAL_IDS.includes(p.id);
  }).slice(0, 8);

  return (
    <div>
      <SeoHead
        title={`${BRAND.name} — ${BRAND.tagline}`}
        description={`Discover ${ALL_PRODUCTS.length} authentic Ayurvedic wellness, Wellroot nutrition, Sniss beauty, Jeeveda spices, and modern home essentials at VEDAVANTA.`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: BRAND.name,
          slogan: BRAND.tagline,
          description: 'International Ayurvedic wellness and modern natural living boutique.',
        }}
      />

      {/* HERO BANNER */}
      <section className="relative min-h-[78vh] flex items-center overflow-hidden bg-[#091811] text-[#FAF6EE]">
        <img
          src="/assets/banners/hero-banner.jpg"
          alt="VEDAVANTA botanical apothecary elixirs, fresh tulsi, turmeric, and saffron"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091811]/95 via-[#091811]/75 to-[#091811]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#091811]/80 via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#163626]/85 border border-[#C68B2C]/50 text-[#DFB563] text-xs font-semibold tracking-[0.18em] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#D96B27]" />
              The Official {ALL_PRODUCTS.length}-Product Apothecary
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.03] tracking-tight text-[#FAF6EE]">
              {BRAND.tagline.split('.')[0]}.
              <span className="block text-[#DFB563] italic font-normal mt-1">
                {BRAND.tagline.split('.')[1]?.trim()}.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#FAF6EE]/85 leading-relaxed max-w-xl">
              Pure Ayurvedic botanicals, targeted Wellroot nutrition, Sniss clinical-herbal skincare, stone-ground Jeeveda spices, and mindful home rituals — curated for contemporary living.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D96B27] hover:bg-[#C25818] text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#D96B27]/25 transition-all"
              >
                Explore All {ALL_PRODUCTS.length} Products
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/category/wellness-products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF6EE] border border-[#C68B2C]/50 font-semibold text-sm tracking-wide backdrop-blur-sm transition-all"
              >
                Ayurvedic Wellness
              </Link>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/15 max-w-lg">
              <div>
                <p className="font-serif text-3xl font-semibold text-[#DFB563]">{ALL_PRODUCTS.length}</p>
                <p className="text-xs text-[#FAF6EE]/70 mt-0.5">Curated Formulations</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-[#DFB563]">{CATEGORIES.length}</p>
                <p className="text-xs text-[#FAF6EE]/70 mt-0.5">Specialized Houses</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-[#DFB563]">AYUSH</p>
                <p className="text-xs text-[#FAF6EE]/70 mt-0.5">GMP • ISO • FSSAI</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SHOWCASE GRID */}
      <section aria-labelledby="collections-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#C68B2C] font-semibold">
              <Compass className="w-3.5 h-3.5" />
              Curated Departments
            </span>
            <h2 id="collections-heading" className="font-serif text-4xl sm:text-5xl font-semibold text-[#0E2419] mt-1">
              Explore Our {CATEGORIES.length} Collections
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E2419] hover:text-[#D96B27] transition-colors"
          >
            Browse Complete Catalogue <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group flex flex-col items-center text-center p-4 rounded-2xl bg-[#FDFBF7] border border-[#E4D7C1] hover:border-[#C68B2C] luxury-card-shadow hover:luxury-card-shadow-hover transition-all duration-300"
            >
              <div className="w-20 h-20 rounded-xl bg-white border border-[#F1E9DA] p-2.5 flex items-center justify-center mb-3 overflow-hidden">
                <img
                  src={cat.heroImage}
                  alt={cat.displayName}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#0E2419] group-hover:text-[#D96B27] transition-colors leading-tight">
                {cat.displayName}
              </h3>
              <span className="text-[11px] font-medium text-[#214B36]/75 mt-1">
                {cat.count} {cat.count === 1 ? 'Product' : 'Products'}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section aria-labelledby="featured-heading" className="bg-[#F1E9DA]/65 border-y border-[#E4D7C1] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#C68B2C] font-semibold">
                <Award className="w-3.5 h-3.5" />
                Signature Icons
              </span>
              <h2 id="featured-heading" className="font-serif text-4xl sm:text-5xl font-semibold text-[#0E2419] mt-1">
                Featured Formulations
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0E2419] text-[#FAF6EE] text-xs font-semibold tracking-wide hover:bg-[#163626] transition-colors"
            >
              View All Products <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} badge="Featured" />
            ))}
          </div>
        </div>
      </section>

      {/* HERITAGE EDITORIAL SPLIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl overflow-hidden bg-[#0E2419] text-[#FAF6EE] border border-[#C68B2C]/35 shadow-2xl">
          <div className="lg:col-span-6 h-80 lg:h-[480px] relative overflow-hidden">
            <img
              src="/assets/banners/heritage-banner.jpg"
              alt="Antique brass mortar and pestle with whole spices and botanical oil"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-12 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#DFB563] font-semibold">
              <Leaf className="w-3.5 h-3.5" />
              The VEDAVANTA Standard
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Rooted in Classical Ayurveda. Refined for Today.
            </h2>
            <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed">
              From cold-extracted Ras and Shilajit resin to clinical-grade Niacinamide & 24K Gold skincare and pure single-origin spices, every product in our catalogue maintains complete transparency on MRP and net pack quantity.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2 text-xs text-[#DFB563]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>ISO 9001:2015 & GMP Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>AYUSH & FSSAI Compliant</span>
              </div>
            </div>
            <div className="pt-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DFB563] text-[#091811] font-semibold text-sm hover:bg-[#C68B2C] hover:text-white transition-colors"
              >
                Read Our Heritage <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS SECTION */}
      <section aria-labelledby="new-arrivals-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#D96B27] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Latest Additions
            </span>
            <h2 id="new-arrivals-heading" className="font-serif text-4xl sm:text-5xl font-semibold text-[#0E2419] mt-1">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/category/sniss-elite-products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E2419] hover:text-[#D96B27] transition-colors"
          >
            Explore Sniss Elite Beauty <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} badge="New Arrival" />
          ))}
        </div>
      </section>

      {/* RECENTLY VIEWED PRODUCTS */}
      <RecentlyViewedSection />

      {/* CONCIERGE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#163626] via-[#0E2419] to-[#091811] text-[#FAF6EE] p-8 sm:p-12 border border-[#C68B2C]/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#DFB563] font-semibold">
              Personalized Wellness Guidance
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              Need help choosing the right Ayurvedic regimen?
            </h2>
            <p className="text-sm text-[#FAF6EE]/80">
              Connect directly with our wellness concierge on WhatsApp for personalized product recommendations, pack details, or bulk orders.
            </p>
          </div>
          <a
            href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(`Namaste ${BRAND.name} Concierge, I need help choosing products from your wellness catalogue.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#D96B27] hover:bg-[#C25818] text-white font-semibold text-sm shadow-lg transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Enquire on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};
