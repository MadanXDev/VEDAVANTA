import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Leaf, Award, ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND } from '../config/brand';
import { ALL_PRODUCTS, CATEGORIES } from '../utils/catalog';
import { SeoHead } from '../components/SeoHead';

const CERTIFICATIONS = [
  'ISO 9001:2015 Certified',
  'AYUSH Premium Quality',
  'GMP Good Manufacturing Practice',
  'USDA Organic',
  'FSSAI Approved',
  'HACCP Food Safety',
  'Kosher Certified',
  'Eurofins Tested',
];

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <SeoHead
        title="Our Heritage & Quality Standards"
        description={`Learn about ${BRAND.name} — ${BRAND.tagline}. Discover our Ayurvedic heritage, quality certifications, and ${CATEGORIES.length} specialized collections.`}
      />

      <section className="bg-[#0E2419] text-[#FAF6EE] py-16 border-b border-[#C68B2C]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#DFB563] font-semibold">
              <Leaf className="w-3.5 h-3.5" />
              About {BRAND.name}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
              {BRAND.tagline}
            </h1>
            <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed">
              VEDAVANTA brings together {ALL_PRODUCTS.length} verified wellness, nutrition, personal care, culinary spice, and sustainable lifestyle formulations from the official Asclepius Wellness manual into a modern international boutique experience.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D96B27] hover:bg-[#C25818] text-white text-sm font-semibold"
              >
                Explore All {ALL_PRODUCTS.length} Products <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#163626] border border-[#C68B2C]/50 text-[#FAF6EE] text-sm font-semibold hover:border-[#DFB563]"
              >
                <MessageCircle className="w-4 h-4 text-[#DFB563]" /> Concierge Enquiry
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="/assets/banners/heritage-banner.jpg"
              alt="VEDAVANTA botanical heritage ingredients"
              className="rounded-3xl border border-[#C68B2C]/40 shadow-2xl w-full object-cover aspect-video"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#C68B2C] font-semibold inline-flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            Standards & Accreditations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0E2419] mt-1">
            Certifications Displayed in the Official Manual
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert}
                className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#E4D7C1] flex items-center gap-3 luxury-card-shadow"
              >
                <ShieldCheck className="w-5 h-5 text-[#D96B27] shrink-0" />
                <span className="text-sm font-semibold text-[#0E2419]">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0E2419] mb-6">
            Complete {CATEGORIES.length}-Collection Directory
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="p-5 rounded-2xl bg-[#FDFBF7] border border-[#E4D7C1] hover:border-[#C68B2C] flex items-center gap-4 transition-all group"
              >
                <div className="w-16 h-16 rounded-xl bg-white border border-[#F1E9DA] p-2 flex items-center justify-center shrink-0">
                  <img src={cat.heroImage} alt={cat.displayName} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-xl font-semibold text-[#0E2419] group-hover:text-[#D96B27]">
                    {cat.displayName}
                  </h3>
                  <p className="text-xs text-[#214B36]/80 line-clamp-2 mt-0.5">{cat.tagline}</p>
                  <span className="text-[11px] font-semibold text-[#C68B2C] mt-1 block">
                    {cat.count} products →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
