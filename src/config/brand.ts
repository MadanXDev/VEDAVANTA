export const BRAND = {
  name: 'VEDAVANTA',
  tagline: 'Nature’s Wisdom. Modern Living.',
  whatsappNumber: '919999999999', // Replace with your live WhatsApp Business number
  supportEmail: 'concierge@vedavanta.com',
  supportHours: 'Mon – Sat · 9:30 AM – 7:30 PM IST',
  location: 'New Delhi, India',
};

export interface CategoryMeta {
  rawName: string;
  slug: string;
  displayName: string;
  tagline: string;
  heroImage: string;
}

export const CATEGORY_META: Record<string, CategoryMeta> = {
  'WELLNESS PRODUCTS': {
    rawName: 'WELLNESS PRODUCTS',
    slug: 'wellness-products',
    displayName: 'Ayurvedic Wellness',
    tagline: 'Classical decoctions, immunity elixirs, and daily vitality formulations.',
    heroImage: '/assets/products/p02_c07.jpg',
  },
  'WELLROOT PRODUCTS': {
    rawName: 'WELLROOT PRODUCTS',
    slug: 'wellroot-products',
    displayName: 'Wellroot Supplements',
    tagline: 'Targeted botanical extracts, vitamins, and functional nutrition.',
    heroImage: '/assets/products/p03_c01.jpg',
  },
  'BABY CARE PRODUCTS': {
    rawName: 'BABY CARE PRODUCTS',
    slug: 'baby-care-products',
    displayName: 'Baby Care',
    tagline: 'Gentle, nourishing formulations crafted for delicate skin and growth.',
    heroImage: '/assets/products/p03_c19.jpg',
  },
  'ORAL CARE PRODUCT': {
    rawName: 'ORAL CARE PRODUCT',
    slug: 'oral-care-product',
    displayName: 'Oral Care',
    tagline: 'Herbal dental protection for gums, enamel, and lasting freshness.',
    heroImage: '/assets/products/p04_c19.jpg',
  },
  'FOOD PRODUCTS': {
    rawName: 'FOOD PRODUCTS',
    slug: 'food-products',
    displayName: 'Gourmet & Superfoods',
    tagline: 'Cold-pressed oils, herbal teas, honey, protein blends, and daily nourishment.',
    heroImage: '/assets/products/p05_c06.jpg',
  },
  'SNISS ELITE PRODUCTS': {
    rawName: 'SNISS ELITE PRODUCTS',
    slug: 'sniss-elite-products',
    displayName: 'Sniss Elite Beauty',
    tagline: 'Clinical-botanical serums, sheet masks, sun care, and luxury colour cosmetics.',
    heroImage: '/assets/products/p08_c08.jpg',
  },
  'SNISS HERBAL PRODUCTS': {
    rawName: 'SNISS HERBAL PRODUCTS',
    slug: 'sniss-herbal-products',
    displayName: 'Sniss Herbal Care',
    tagline: 'Botanical hair oils, cleansers, scrubs, and daily skincare rituals.',
    heroImage: '/assets/products/p09_c01.jpg',
  },
  'SNISS FRAGRANCES PRODUCTS': {
    rawName: 'SNISS FRAGRANCES PRODUCTS',
    slug: 'sniss-fragrances-products',
    displayName: 'Sniss Fragrances',
    tagline: 'Signature eaux de parfum and fine body deodorants.',
    heroImage: '/assets/products/p10_c15.jpg',
  },
  'JEEVEDA SPICES': {
    rawName: 'JEEVEDA SPICES',
    slug: 'jeeveda-spices',
    displayName: 'Jeeveda Spices',
    tagline: 'Single-origin whole spices, stone-ground powders, and aromatic masalas.',
    heroImage: '/assets/products/p07_c01.jpg',
  },
  'HOME CARE PRODUCTS': {
    rawName: 'HOME CARE PRODUCTS',
    slug: 'home-care-products',
    displayName: 'Home & Bath Care',
    tagline: 'Botanical bath bars, room mists, and pure surface care.',
    heroImage: '/assets/products/p06_c15.jpg',
  },
  'AGRICULTURE PRODUCTS': {
    rawName: 'AGRICULTURE PRODUCTS',
    slug: 'agriculture-products',
    displayName: 'Vedik Agriculture',
    tagline: 'Bio-soil conditioners, plant growth promoters, and eco-crop care.',
    heroImage: '/assets/products/p06_c16.jpg',
  },
  'VETRINARY PRODUCTS': {
    rawName: 'VETRINARY PRODUCTS',
    slug: 'veterinary-products',
    displayName: 'Veterinary Care',
    tagline: 'Mineral calcium suspensions and nutritional boosters for livestock.',
    heroImage: '/assets/products/p05_c15.jpg',
  },
  'APPARELS PRODUCTS': {
    rawName: 'APPARELS PRODUCTS',
    slug: 'apparels-products',
    displayName: 'Signature Apparels',
    tagline: 'Tailored ethnic and classic wardrobe essentials.',
    heroImage: '/assets/products/p05_c18.jpg',
  },
  'OTHER PRODUCTS': {
    rawName: 'OTHER PRODUCTS',
    slug: 'other-products',
    displayName: 'Lifestyle & Essentials',
    tagline: 'Travel backpacks and executive stationery.',
    heroImage: '/assets/products/p04_c20.jpg',
  },
};

export const FEATURED_IDS = [
  'AWPL-P02-07', // Chyawanprash
  'AWPL-P02-08', // Shilajit Extract Capsule
  'AWPL-P02-13', // Exe Panch Tulsi Oil
  'AWPL-P04-02', // Seabuckdoc Juice
  'AWPL-P04-12', // Shorts More
  'AWPL-P05-06', // Eco Arogyam Honey
  'AWPL-P08-08', // 24K Gold Moisturizer
  'AWPL-P08-13', // 24K Gold Face Serum
];

export const NEW_ARRIVAL_IDS = [
  'AWPL-P11-06', // Skin Tint Luminous Veil
  'AWPL-P11-07', // Strobe Cream Dewy Glow
  'AWPL-P11-09', // Ultra Smooth Foundation
  'AWPL-P11-15', // Luxe Matte Liquid Lipstick
  'AWPL-P10-15', // Sniss Fragrances (Orella / Nebel)
  'AWPL-P08-07', // Hyaluronic Acid Gel Moisturizer
  'AWPL-P08-21', // Lavender Sunscreen Stick SPF 50
  'AWPL-P07-12', // Jeeveda Shahi Paneer Masala
];
