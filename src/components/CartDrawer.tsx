import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, getCategoryMeta } from '../utils/catalog';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setCartOpen,
    cartItems,
    cartItemCount,
    cartSubtotal,
    cartTotal,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useStore();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#091811]/60 backdrop-blur-xs transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      <aside
        aria-label="Shopping cart drawer"
        className="relative z-10 w-full max-w-md bg-[#FAF6EE] h-full shadow-2xl border-l border-[#E4D7C1] flex flex-col"
      >
        <div className="px-6 py-5 bg-[#0E2419] text-[#FAF6EE] flex items-center justify-between border-b border-[#C68B2C]/30">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#DFB563]" />
            <div>
              <h2 className="font-serif text-2xl font-semibold leading-none">Shopping Cart</h2>
              <p className="text-xs text-[#DFB563] mt-1">{cartItemCount} item(s) in bag</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close shopping cart"
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12">
              <div className="w-16 h-16 rounded-full bg-[#F1E9DA] flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-[#C68B2C]" />
              </div>
              <h3 className="font-serif text-2xl text-[#0E2419] font-semibold">Your Cart is Empty</h3>
              <p className="text-sm text-[#214B36]/80 mt-2 max-w-xs">
                Add Ayurvedic elixirs, botanical skincare, or spices from our collection to get started.
              </p>
              <Link
                to="/shop"
                onClick={() => setCartOpen(false)}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold hover:bg-[#163626]"
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-3.5 p-3 rounded-xl bg-[#FDFBF7] border border-[#E4D7C1] shadow-xs"
              >
                <Link
                  to={`/product/${item.productId}`}
                  onClick={() => setCartOpen(false)}
                  className="w-20 h-20 rounded-lg bg-white border border-[#F1E9DA] p-2 flex items-center justify-center shrink-0"
                >
                  <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                </Link>

                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C68B2C]">
                    {getCategoryMeta(item.category).displayName}
                  </p>
                  <Link
                    to={`/product/${item.productId}`}
                    onClick={() => setCartOpen(false)}
                    className="font-serif text-lg font-semibold text-[#0E2419] hover:text-[#D96B27] block truncate"
                  >
                    {item.name}
                  </Link>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#214B36]/80 mt-0.5">
                    {item.packQuantity && <span>{item.packQuantity}</span>}
                    {item.selectedOption && <span>• {item.selectedOption}</span>}
                  </div>
                  <p className="text-xs font-bold text-[#0E2419] mt-1">
                    MRP: {formatINR(item.unitPrice)}
                  </p>

                  <div className="flex items-center justify-between gap-2 mt-2.5">
                    <div className="inline-flex items-center rounded-lg border border-[#E4D7C1] bg-white">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartKey, item.qty - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="p-1.5 text-[#0E2419] hover:bg-[#F1E9DA] rounded-l-lg"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-[#0E2419]">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartKey, item.qty + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="p-1.5 text-[#0E2419] hover:bg-[#F1E9DA] rounded-r-lg"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-[#0E2419]">
                      {formatINR(item.unitPrice * item.qty)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.cartKey)}
                  aria-label={`Remove ${item.name} from cart`}
                  className="self-start p-1.5 text-[#214B36]/60 hover:text-[#D96B27] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-5 bg-[#FDFBF7] border-t border-[#E4D7C1] space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between text-[#214B36]">
                <span>Subtotal ({cartItemCount} items)</span>
                <span className="font-semibold text-[#0E2419]">{formatINR(cartSubtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-base font-bold text-[#0E2419] pt-1 border-t border-[#F1E9DA]">
                <span>Total</span>
                <span>{formatINR(cartTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D96B27] text-white font-semibold text-sm hover:bg-[#C25818] transition-colors shadow-md"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-between pt-1">
              <Link
                to="/cart"
                onClick={() => setCartOpen(false)}
                className="text-xs font-semibold text-[#0E2419] underline hover:text-[#D96B27]"
              >
                View Full Cart Page
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-[#214B36]/70 hover:text-[#D96B27]"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
