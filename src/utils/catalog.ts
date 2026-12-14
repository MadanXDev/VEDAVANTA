import rawDb from '../data/products_database.json';
import { BRAND, CATEGORY_META, CategoryMeta } from '../config/brand';
import { Product, ProductDatabase, ProductVariant } from '../types/product';
import { CartItem } from '../types/ecommerce';

const db = rawDb as ProductDatabase;

export const ALL_PRODUCTS: Product[] = db.products.map((item) => ({
  ...item,
  image: item.image.startsWith('/') ? item.image : `/${item.image}`,
  additional_images: item.additional_images.map((img) => (img.startsWith('/') ? img : `/${img}`)),
  variants: item.variants.map((v) => ({
    ...v,
    image: v.image ? (v.image.startsWith('/') ? v.image : `/${v.image}`) : undefined,
  })),
}));

export const CATALOGUE_METADATA = db.catalogue_metadata;

export const CATEGORIES: Array<CategoryMeta & { count: number }> = db.categories.map((cat) => {
  const meta = CATEGORY_META[cat.name] ?? {
    rawName: cat.name,
    slug: cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    displayName: cat.name,
    tagline: '',
    heroImage: ALL_PRODUCTS.find((p) => p.category === cat.name)?.image ?? '/assets/products/p02_c01.jpg',
  };
  return { ...meta, count: cat.product_count };
});

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCategoryMeta(rawName: string) {
  return CATEGORY_META[rawName] ?? {
    rawName,
    slug: rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    displayName: rawName,
    tagline: '',
    heroImage: '/assets/products/p02_c01.jpg',
  };
}

export function getProductById(id: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id.toLowerCase() === id.toLowerCase());
}

/**
 * Lightweight Devanagari -> Latin phonetic transliteration so English/Hinglish
 * search terms (e.g. "tulsi", "shilajit", "haldi", "brahmi", "kajal", "face wash")
 * match Hindi product names & descriptions seamlessly without inventing data.
 */
const DEVANAGARI_MAP: Record<string, string> = {
  'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo', 'ऋ': 'ri',
  'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'अं': 'an', 'अः': 'ah',
  'ा': 'a', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'ृ': 'ri',
  'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ं': 'n', 'ँ': 'n', 'ः': 'h', '्': '',
  'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'n',
  'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'n',
  'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
  'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
  'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
  'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v', 'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h',
  'क्ष': 'ksh', 'त्र': 'tr', 'ज्ञ': 'gy', 'ड़': 'd', 'ढ़': 'dh', 'ज़': 'z', 'फ़': 'f',
  'ॉ': 'o', 'ऑ': 'o', 'ॅ': 'e', 'ऍ': 'e',
};

// Common botanical / cosmetic keyword aliases for Devanagari terms in the catalogue
const PHONETIC_ALIASES: Array<[RegExp, string]> = [
  [/तुलसी|तुल्सी/g, 'tulsi'],
  [/शिलाजीत/g, 'shilajit'],
  [/हल्दी/g, 'haldi turmeric'],
  [/धनिया/g, 'dhaniya coriander'],
  [/मिर्च/g, 'mirch chilli'],
  [/च्यवनप्राश/g, 'chyawanprash'],
  [/आयुष/g, 'ayush'],
  [/क्वाथ/g, 'kwath'],
  [/अश्वगंधा/g, 'ashwagandha'],
  [/गिलॉय/g, 'giloy'],
  [/ब्राह्मी/g, 'brahmi'],
  [/आंवला/g, 'amla'],
  [/नीम/g, 'neem'],
  [/ऐलोवेरा|एलोवेरा/g, 'aloe vera aloevera'],
  [/विटामिन/g, 'vitamin'],
  [/कैल्शियम/g, 'calcium'],
  [/प्रोटीन|प्रोटिन/g, 'protein'],
  [/फेस वॉश|फ्रेश वॉश/g, 'face wash facewash'],
  [/सीरम|सिरम/g, 'serum'],
  [/सनस्क्रीन/g, 'sunscreen spf'],
  [/शैंपू/g, 'shampoo'],
  [/ऑयल/g, 'oil'],
  [/क्रीम|क्रिम/g, 'cream'],
  [/कैप्सूल/g, 'capsule'],
  [/टैबलेट/g, 'tablet'],
  [/पाउडर/g, 'powder'],
  [/मसाला/g, 'masala'],
  [/चाय|टी/g, 'tea'],
  [/हनी/g, 'honey'],
  [/कॉफी/g, 'coffee'],
  [/जीरा/g, 'jeera cumin'],
  [/इलायची/g, 'ilaichi cardamom'],
  [/दालचीनी/g, 'dalchini cinnamon'],
  [/लौंग/g, 'laung clove'],
  [/काली मिर्च/g, 'kali mirch black pepper'],
  [/बेबी/g, 'baby'],
  [/सूट/g, 'suit'],
  [/साड़ी/g, 'saree'],
  [/टाई/g, 'tie'],
  [/टी-शर्ट/g, 'tshirt t-shirt'],
];

export function transliterateDevanagari(input: string): string {
  let out = '';
  for (const ch of input) {
    out += DEVANAGARI_MAP[ch] ?? ch;
  }
  return out;
}

const SEARCH_INDEX = new Map<string, string>();
for (const p of ALL_PRODUCTS) {
  const catMeta = getCategoryMeta(p.category);
  const rawBlob = [
    p.id,
    p.name,
    p.subtitle ?? '',
    p.description ?? '',
    p.category,
    catMeta.displayName,
    p.quantity ?? '',
    ...p.shades_or_options,
  ].join(' ');
  let aliases = '';
  for (const [re, words] of PHONETIC_ALIASES) {
    if (re.test(rawBlob)) aliases += ' ' + words;
  }
  const translit = transliterateDevanagari(rawBlob);
  SEARCH_INDEX.set(p.id, `${rawBlob} ${translit} ${aliases}`.toLowerCase());
}

export function matchesSearch(product: Product, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const hay = SEARCH_INDEX.get(product.id) ?? '';
  const tokens = q.split(/\s+/).filter(Boolean);
  return tokens.every((tok) => hay.includes(tok));
}

export function getDisplayMrp(product: Product): number | null {
  if (product.mrp !== null) return product.mrp;
  const nums = product.variants.map((v) => v.mrp).filter((n): n is number => n !== null);
  return nums.length > 0 ? Math.min(...nums) : null;
}

export function getDisplayDp(product: Product): number | null {
  if (product.dp !== null) return product.dp;
  const nums = product.variants.map((v) => v.dp).filter((n): n is number => n !== null);
  return nums.length > 0 ? Math.min(...nums) : null;
}

export function formatINR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return 'Enquire';
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getUnitBucket(quantity: string | null): 'weight' | 'liquid' | 'count' | 'other' {
  if (!quantity) return 'other';
  const q = quantity.toUpperCase();
  if (q.includes('GM') || q.includes('KG')) return 'weight';
  if (q.includes('ML')) return 'liquid';
  if (q.includes('TAB') || q.includes('CAP') || q.includes('PC')) return 'count';
  return 'other';
}

export function buildWhatsAppEnquiryUrl(
  product: Product,
  selectedVariant?: ProductVariant | null,
  selectedOption?: string | null
): string {
  const mrp = selectedVariant ? selectedVariant.mrp : product.mrp;
  const qty = selectedVariant ? (selectedVariant.quantity ?? selectedVariant.option_or_quantity) : product.quantity;

  const lines = [
    `Namaste ${BRAND.name} Concierge,`,
    `I would like to enquire about:`,
    `• Product: ${product.name}`,
    `• Product ID: ${product.id}`,
    `• Category: ${getCategoryMeta(product.category).displayName} (${product.category})`,
  ];
  if (qty) lines.push(`• Pack / Quantity: ${qty}`);
  if (selectedOption) lines.push(`• Selected Option / Shade: ${selectedOption}`);
  if (mrp !== null) lines.push(`• MRP: ₹${mrp}`);
  lines.push(`Please share availability and order details.`);

  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWishlistWhatsAppUrl(items: Product[]): string {
  const lines = [
    `Namaste ${BRAND.name} Concierge,`,
    `I would like to enquire about the following ${items.length} wishlist item(s):`,
    ...items.map((p, idx) => {
      const mrp = getDisplayMrp(p);
      return `${idx + 1}. ${p.name} (${p.id}) — ${p.quantity ?? 'Standard'} | MRP: ${mrp !== null ? `₹${mrp}` : 'Price on Enquiry'}`;
    }),
    `Please share availability and order guidance.`,
  ];
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildCartItem(
  product: Product,
  qty = 1,
  variant?: ProductVariant | null,
  selectedOption?: string | null
): CartItem {
  const activeVariant = variant ?? (product.variants.length > 0 ? product.variants[0] : null);
  const resolvedOption =
    selectedOption ?? (product.shades_or_options.length > 0 ? product.shades_or_options[0] : null);

  const mrp = activeVariant ? activeVariant.mrp : product.mrp;
  const dp = activeVariant ? activeVariant.dp : product.dp;
  const sp = activeVariant ? activeVariant.sp : product.sp;
  const variantLabel = activeVariant
    ? (activeVariant.quantity ?? activeVariant.option_or_quantity ?? null)
    : null;
  const packQuantity = variantLabel ?? product.quantity;
  const priceSource: 'MRP' | 'DP' = 'MRP';
  const unitPrice = mrp ?? 0;
  const image = activeVariant?.image ?? product.image;

  const cartKey = `${product.id}__${variantLabel ?? ''}__${resolvedOption ?? ''}`;

  return {
    cartKey,
    productId: product.id,
    name: product.name,
    category: product.category,
    image,
    packQuantity,
    variantLabel,
    selectedOption: resolvedOption,
    mrp,
    dp,
    sp,
    unitPrice,
    priceSource,
    qty: Math.max(1, Math.floor(qty)),
  };
}

export function generateOrderId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `VED-${y}${m}${d}-${rand}`;
}

export function getPublicVerificationNotes(notes: string[]): string[] {
  return notes.map((note) => {
    if (/only DP:/i.test(note)) {
      return 'MRP is missing/not printed on this card in the PDF.';
    }
    return note
      .replace(/,?\s*\b(DP|SP)\s*:\s*[0-9.]+/gi, '')
      .replace(/,\s*\)/g, ')')
      .replace(/\s{2,}/g, ' ')
      .trim();
  });
}

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];
