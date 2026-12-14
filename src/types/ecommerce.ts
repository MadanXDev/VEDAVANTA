export type PaymentMethod = 'COD' | 'ONLINE_TEST_GATEWAY';

export type OrderStatus =
  | 'Placed'
  | 'Confirmed'
  | 'Packed'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  category: string;
  image: string;
  packQuantity: string | null;
  variantLabel: string | null;
  selectedOption: string | null;
  mrp: number | null;
  dp: number | null;
  sp: number | null;
  unitPrice: number;
  priceSource: 'MRP' | 'DP';
  qty: number;
}

export interface CustomerDetails {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface Order {
  orderId: string;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: 'Pending (Pay on Delivery)' | 'Gateway Test Mode (Not Charged)';
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
  total: number;
  totalSp: number;
}

export interface AdminProductOverride {
  hidden?: boolean;
  mrp?: number | null;
  dp?: number | null;
  featured?: boolean;
  newArrival?: boolean;
}
