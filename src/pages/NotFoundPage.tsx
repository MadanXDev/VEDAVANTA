import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export const NotFoundPage: React.FC = () => (
  <div className="max-w-2xl mx-auto px-4 py-28 text-center space-y-5">
    <SeoHead title="Page Not Found" description="The requested page could not be found." />
    <p className="text-xs uppercase tracking-[0.2em] text-[#C68B2C] font-semibold">404 • VEDAVANTA</p>
    <h1 className="font-serif text-5xl font-semibold text-[#0E2419]">Page Not Found</h1>
    <p className="text-sm text-[#214B36]">
      The page you are looking for may have moved. Return to our botanical apothecary homepage or explore all products.
    </p>
    <div className="flex justify-center gap-3 pt-2">
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold"
      >
        <ArrowLeft className="w-4 h-4" /> Back Home
      </Link>
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D96B27] text-white text-sm font-semibold"
      >
        Shop All
      </Link>
    </div>
  </div>
);
