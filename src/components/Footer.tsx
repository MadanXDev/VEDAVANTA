import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { ALL_PRODUCTS, CATEGORIES } from '../utils/catalog';

export const Footer: React.FC = () => {
  const firstHalfCats = CATEGORIES.slice(0, 7);
  const secondHalfCats = CATEGORIES.slice(7);

  return (
    <footer className="bg-[#091811] text-[#FAF6EE] border-t border-[#C68B2C]/35 mt-20">
      {/* Top Value Band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#163626] border border-[#C68B2C]/40 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#DFB563]" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#FAF6EE]">Authentic Official Catalogue</h3>
              <p className="text-xs text-[#FAF6EE]/70 mt-0.5">
                All {ALL_PRODUCTS.length} products faithfully indexed with original MRP, descriptions, and net quantities.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#163626] border border-[#C68B2C]/40 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-[#D96B27]" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#FAF6EE]">Direct WhatsApp Concierge</h3>
              <p className="text-xs text-[#FAF6EE]/70 mt-0.5">
                Instant product consultation, bulk inquiries, and personalized wellness recommendations.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#163626] border border-[#C68B2C]/40 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#DFB563]" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#FAF6EE]">Modern Ayurvedic Living</h3>
              <p className="text-xs text-[#FAF6EE]/70 mt-0.5">
                ISO 9001:2015, GMP, AYUSH, USDA Organic & FSSAI certified wellness heritage.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-4">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[#C68B2C] bg-[#163626] flex items-center justify-center">
              <span className="font-serif text-xl font-bold text-[#DFB563]">V</span>
            </div>
            <div>
              <span className="font-serif text-2xl font-semibold tracking-[0.16em] block leading-none">
                {BRAND.name}
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#DFB563]">
                {BRAND.tagline}
              </span>
            </div>
          </Link>
          <p className="text-sm text-[#FAF6EE]/75 leading-relaxed max-w-sm">
            Bridging time-honored Indian botanical wisdom with modern scientific purity — curated formulations for holistic health, beauty, home, and nourishment.
          </p>
          <div className="space-y-2 pt-2 text-xs text-[#FAF6EE]/75">
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#DFB563]" />
              <span>{BRAND.supportEmail}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#DFB563]" />
              <span>{BRAND.location} • {BRAND.supportHours}</span>
            </p>
          </div>
          <a
            href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(`Namaste ${BRAND.name}, I would like to connect with your wellness concierge.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D96B27] hover:bg-[#C25818] text-white text-xs font-semibold tracking-wide transition-colors mt-2"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Category Column 1 */}
        <div className="lg:col-span-3">
          <h4 className="font-serif text-lg font-semibold text-[#DFB563] mb-4">Wellness & Beauty</h4>
          <ul className="space-y-2.5 text-sm text-[#FAF6EE]/80">
            {firstHalfCats.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/category/${cat.slug}`}
                  className="hover:text-[#DFB563] transition-colors flex items-center justify-between gap-2"
                >
                  <span>{cat.displayName}</span>
                  <span className="text-xs text-[#FAF6EE]/45">({cat.count})</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Category Column 2 */}
        <div className="lg:col-span-3">
          <h4 className="font-serif text-lg font-semibold text-[#DFB563] mb-4">Home, Spices & Living</h4>
          <ul className="space-y-2.5 text-sm text-[#FAF6EE]/80">
            {secondHalfCats.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/category/${cat.slug}`}
                  className="hover:text-[#DFB563] transition-colors flex items-center justify-between gap-2"
                >
                  <span>{cat.displayName}</span>
                  <span className="text-xs text-[#FAF6EE]/45">({cat.count})</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h4 className="font-serif text-lg font-semibold text-[#DFB563] mb-4">Explore</h4>
          <ul className="space-y-2.5 text-sm text-[#FAF6EE]/80">
            <li><Link to="/" className="hover:text-[#DFB563] transition-colors">Home</Link></li>
            <li><Link to="/shop" className="hover:text-[#DFB563] transition-colors">Shop All ({ALL_PRODUCTS.length})</Link></li>
            <li><Link to="/cart" className="hover:text-[#DFB563] transition-colors">Shopping Cart</Link></li>
            <li><Link to="/wishlist" className="hover:text-[#DFB563] transition-colors">Saved Wishlist</Link></li>
            <li><Link to="/about" className="hover:text-[#DFB563] transition-colors">Our Heritage</Link></li>
            <li><Link to="/admin" className="hover:text-[#DFB563] transition-colors text-[#DFB563]">Admin Dashboard</Link></li>
            <li><Link to="/shop?flagged=true" className="hover:text-[#DFB563] transition-colors">Catalogue Verification Notes</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 py-5 px-4 sm:px-6 lg:px-8 text-xs text-[#FAF6EE]/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} {BRAND.name}. {BRAND.tagline}</p>
          <p>Original product data & imagery sourced from the official 11-page manual.</p>
        </div>
      </div>
    </footer>
  );
};
