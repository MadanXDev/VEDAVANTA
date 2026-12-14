export interface ProductVariant {
  quantity?: string;
  option_or_quantity?: string;
  mrp: number | null;
  dp: number | null;
  sp: number | null;
  image?: string;
}

export interface Product {
  id: string;
  pdf_page: number;
  printed_page: number;
  card_index_on_page: number;
  category: string;
  name: string;
  subtitle: string | null;
  description: string | null;
  mrp: number | null;
  dp: number | null;
  sp: number | null;
  quantity: string | null;
  variants: ProductVariant[];
  shades_or_options: string[];
  image: string;
  additional_images: string[];
  needs_verification: boolean;
  verification_notes: string[];
}

export interface CategorySummary {
  name: string;
  product_count: number;
}

export interface ProductDatabase {
  catalogue_metadata: {
    source_pdf_filename: string;
    requested_pdf_filename_note: string;
    company: string;
    total_pdf_pages: number;
    product_pages_range: string;
    total_products: number;
    total_flagged_for_verification: number;
    currency: string;
  };
  categories: CategorySummary[];
  products: Product[];
  manual_verification_flags: Array<{
    id: string;
    name: string;
    pdf_page: number;
    printed_page: number;
    notes: string[];
  }>;
}
