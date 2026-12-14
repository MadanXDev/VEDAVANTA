import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Product, ProductVariant } from '../types/product';
import {
  AdminProductOverride,
  CartItem,
  CustomerDetails,
  Order,
  OrderStatus,
  PaymentMethod,
} from '../types/ecommerce';
import {
  ALL_PRODUCTS,
  buildCartItem,
  generateOrderId,
  getProductById,
} from '../utils/catalog';

const WISHLIST_KEY = 'vedavanta_wishlist_v1';
const RECENT_KEY = 'vedavanta_recently_viewed_v1';
const CART_KEY = 'vedavanta_cart_v1';
const BUY_NOW_KEY = 'vedavanta_buy_now_v1';
const ORDERS_KEY = 'vedavanta_orders_v1';
const ADMIN_OVERRIDES_KEY = 'vedavanta_admin_overrides_v1';

interface StoreContextValue {
  // Wishlist
  wishlistIds: string[];
  wishlistProducts: Product[];
  isWishlisted: (id: string) => boolean;
  toggleWishlist: (id: string) => void;
  clearWishlist: () => void;
  isWishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;

  // Recently Viewed
  recentlyViewedIds: string[];
  recentlyViewedProducts: Product[];
  recordProductView: (id: string) => void;
  clearRecentlyViewed: () => void;

  // Shopping Cart
  cartItems: CartItem[];
  cartItemCount: number;
  cartSubtotal: number;
  cartTotal: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    qty?: number,
    variant?: ProductVariant | null,
    selectedOption?: string | null
  ) => void;
  updateCartQty: (cartKey: string, nextQty: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;

  // Buy Now direct checkout item
  buyNowItem: CartItem | null;
  startBuyNow: (
    product: Product,
    qty?: number,
    variant?: ProductVariant | null,
    selectedOption?: string | null
  ) => void;
  updateBuyNowQty: (nextQty: number) => void;
  clearBuyNow: () => void;

  // Orders & Checkout
  orders: Order[];
  placeOrder: (args: {
    customer: CustomerDetails;
    paymentMethod: PaymentMethod;
    items: CartItem[];
    isBuyNow: boolean;
  }) => Order;
  getOrderById: (orderId: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Admin Product Overrides
  adminOverrides: Record<string, AdminProductOverride>;
  updateProductOverride: (productId: string, patch: AdminProductOverride) => void;
  resetProductOverride: (productId: string) => void;
  effectiveProducts: Product[];
  getEffectiveProductById: (id: string) => Product | undefined;

  toastMessage: string | null;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const data = readJson<unknown>(WISHLIST_KEY, []);
    return Array.isArray(data) ? data.filter((x): x is string => typeof x === 'string') : [];
  });
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    const data = readJson<unknown>(RECENT_KEY, []);
    return Array.isArray(data) ? data.filter((x): x is string => typeof x === 'string') : [];
  });
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const data = readJson<unknown>(CART_KEY, []);
    return Array.isArray(data) ? (data as CartItem[]) : [];
  });
  const [buyNowItem, setBuyNowItem] = useState<CartItem | null>(() =>
    readJson<CartItem | null>(BUY_NOW_KEY, null)
  );
  const [orders, setOrders] = useState<Order[]>(() => {
    const data = readJson<unknown>(ORDERS_KEY, []);
    return Array.isArray(data) ? (data as Order[]) : [];
  });
  const [adminOverrides, setAdminOverrides] = useState<Record<string, AdminProductOverride>>(() =>
    readJson<Record<string, AdminProductOverride>>(ADMIN_OVERRIDES_KEY, {})
  );

  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [isCartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentlyViewedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (buyNowItem) localStorage.setItem(BUY_NOW_KEY, JSON.stringify(buyNowItem));
      else localStorage.removeItem(BUY_NOW_KEY);
    } catch {
      // Ignore storage quota errors
    }
  }, [buyNowItem]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(ADMIN_OVERRIDES_KEY, JSON.stringify(adminOverrides));
    } catch {
      // Ignore storage quota errors
    }
  }, [adminOverrides]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // Effective products applying admin overrides cleanly
  const effectiveProducts = useMemo(() => {
    return ALL_PRODUCTS.map((p) => {
      const ov = adminOverrides[p.id];
      if (!ov) return p;
      return {
        ...p,
        mrp: ov.mrp !== undefined ? ov.mrp : p.mrp,
        dp: ov.dp !== undefined ? ov.dp : p.dp,
      };
    });
  }, [adminOverrides]);

  const getEffectiveProductById = useCallback(
    (id: string) => effectiveProducts.find((p) => p.id.toLowerCase() === id.toLowerCase()),
    [effectiveProducts]
  );

  // Wishlist handlers
  const isWishlisted = useCallback((id: string) => wishlistIds.includes(id), [wishlistIds]);

  const toggleWishlist = useCallback(
    (id: string) => {
      const prod = getProductById(id);
      setWishlistIds((prev) => {
        const exists = prev.includes(id);
        if (exists) {
          showToast(prod ? `Removed "${prod.name}" from Wishlist` : 'Removed from Wishlist');
          return prev.filter((item) => item !== id);
        }
        showToast(prod ? `Saved "${prod.name}" to Wishlist` : 'Saved to Wishlist');
        return [id, ...prev];
      });
    },
    [showToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
    showToast('Wishlist cleared');
  }, [showToast]);

  const recordProductView = useCallback((id: string) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((x) => x !== id);
      return [id, ...filtered].slice(0, 12);
    });
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewedIds([]);
  }, []);

  const wishlistProducts = useMemo(
    () => wishlistIds.map((id) => getEffectiveProductById(id)).filter((p): p is Product => Boolean(p)),
    [wishlistIds, getEffectiveProductById]
  );

  const recentlyViewedProducts = useMemo(
    () => recentlyViewedIds.map((id) => getEffectiveProductById(id)).filter((p): p is Product => Boolean(p)),
    [recentlyViewedIds, getEffectiveProductById]
  );

  // Cart handlers
  const addToCart = useCallback(
    (
      product: Product,
      qty = 1,
      variant?: ProductVariant | null,
      selectedOption?: string | null
    ) => {
      const item = buildCartItem(product, qty, variant, selectedOption);
      setCartItems((prev) => {
        const idx = prev.findIndex((x) => x.cartKey === item.cartKey);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], qty: updated[idx].qty + item.qty };
          return updated;
        }
        return [item, ...prev];
      });
      showToast(`Added "${product.name}" to Cart`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((cartKey: string, nextQty: number) => {
    setCartItems((prev) => {
      if (nextQty <= 0) return prev.filter((x) => x.cartKey !== cartKey);
      return prev.map((x) => (x.cartKey === cartKey ? { ...x, qty: nextQty } : x));
    });
  }, []);

  const removeFromCart = useCallback(
    (cartKey: string) => {
      setCartItems((prev) => prev.filter((x) => x.cartKey !== cartKey));
      showToast('Removed item from Cart');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartItemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [cartItems]
  );

  const cartTotal = cartSubtotal;

  // Buy Now handlers
  const startBuyNow = useCallback(
    (
      product: Product,
      qty = 1,
      variant?: ProductVariant | null,
      selectedOption?: string | null
    ) => {
      const item = buildCartItem(product, qty, variant, selectedOption);
      setBuyNowItem(item);
    },
    []
  );

  const updateBuyNowQty = useCallback((nextQty: number) => {
    setBuyNowItem((prev) => {
      if (!prev) return null;
      if (nextQty <= 0) return null;
      return { ...prev, qty: nextQty };
    });
  }, []);

  const clearBuyNow = useCallback(() => {
    setBuyNowItem(null);
  }, []);

  // Orders & Checkout
  const placeOrder = useCallback(
    ({
      customer,
      paymentMethod,
      items,
      isBuyNow,
    }: {
      customer: CustomerDetails;
      paymentMethod: PaymentMethod;
      items: CartItem[];
      isBuyNow: boolean;
    }): Order => {
      const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
      const totalSp = items.reduce((sum, item) => sum + (item.sp ?? 0) * item.qty, 0);
      const order: Order = {
        orderId: generateOrderId(),
        createdAt: new Date().toISOString(),
        status: 'Confirmed',
        paymentMethod,
        paymentStatus:
          paymentMethod === 'COD'
            ? 'Pending (Pay on Delivery)'
            : 'Gateway Test Mode (Not Charged)',
        customer,
        items,
        subtotal,
        total: subtotal,
        totalSp: Number(totalSp.toFixed(2)),
      };
      setOrders((prev) => [order, ...prev]);
      if (isBuyNow) {
        setBuyNowItem(null);
      } else {
        setCartItems([]);
      }
      showToast(`Order ${order.orderId} confirmed!`);
      return order;
    },
    [showToast]
  );

  const getOrderById = useCallback(
    (orderId: string) => orders.find((o) => o.orderId === orderId),
    [orders]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setOrders((prev) =>
        prev.map((o) => (o.orderId === orderId ? { ...o, status } : o))
      );
      showToast(`Order ${orderId} updated to ${status}`);
    },
    [showToast]
  );

  // Admin overrides
  const updateProductOverride = useCallback(
    (productId: string, patch: AdminProductOverride) => {
      setAdminOverrides((prev) => ({
        ...prev,
        [productId]: { ...prev[productId], ...patch },
      }));
      showToast(`Updated ${productId}`);
    },
    [showToast]
  );

  const resetProductOverride = useCallback(
    (productId: string) => {
      setAdminOverrides((prev) => {
        const next = { ...prev };
        delete next[productId];
        return next;
      });
      showToast(`Restored original PDF pricing for ${productId}`);
    },
    [showToast]
  );

  return (
    <StoreContext.Provider
      value={{
        wishlistIds,
        wishlistProducts,
        isWishlisted,
        toggleWishlist,
        clearWishlist,
        isWishlistOpen,
        setWishlistOpen,
        recentlyViewedIds,
        recentlyViewedProducts,
        recordProductView,
        clearRecentlyViewed,
        cartItems,
        cartItemCount,
        cartSubtotal,
        cartTotal,
        isCartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        buyNowItem,
        startBuyNow,
        updateBuyNowQty,
        clearBuyNow,
        orders,
        placeOrder,
        getOrderById,
        updateOrderStatus,
        adminOverrides,
        updateProductOverride,
        resetProductOverride,
        effectiveProducts,
        getEffectiveProductById,
        toastMessage,
      }}
    >
      {children}
      {toastMessage && !isWishlistOpen && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#0E2419] text-[#FAF6EE] border border-[#C68B2C]/50 shadow-xl text-sm font-medium flex items-center gap-2 animate-fade-up pointer-events-none"
        >
          <span className="w-2 h-2 rounded-full bg-[#D96B27]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
