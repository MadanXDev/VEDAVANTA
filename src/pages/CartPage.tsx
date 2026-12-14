import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, getCategoryMeta } from '../utils/catalog';
import { SeoHead } from '../components/SeoHead';

export const CartPage: React.FC = () => {
  const {
    cartItems,
    cartItemCount,
    cartSubtotal,
    cartTotal,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <SeoHead
        title="Shopping Cart"
        description="Review your VEDAVANTA shopping cart, adjust quantities, and proceed to secure checkout."
      />

      <section className="bg-[#0E2419] text-[#FAF6EE] py-12 border-b border-[#C68B2C]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#DFB563] font-semibold flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-[#DFB563]" />
              Your Bag
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-1">
              Shopping Cart ({cartItemCount})
            </h1>
          </div>

          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#163626] border border-[#C68B2C]/40 text-xs font-semibold text-[#FAF6EE] hover:border-[#D96B27]"
            >
              <Trash2 className="w-4 h-4" /> Clear Cart
            </button>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-[#FDFBF7] rounded-3xl border border-[#E4D7C1] max-w-2xl mx-auto px-6">
            <div className="w-16 h-16 rounded-full bg-[#F1E9DA] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-7 h-7 text-[#C68B2C]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#0E2419]">Your Shopping Cart is Empty</h2>
            <p className="text-sm text-[#214B36]/80 mt-2">
              Browse our 218 Ayurvedic wellness, nutrition, beauty, and spice essentials and add items to your cart.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold hover:bg-[#163626]"
            >
              Continue Shopping <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.cartKey}
                  className="p-4 sm:p-5 rounded-2xl bg-[#FDFBF7] border border-[#E4D7C1] luxury-card-shadow flex flex-col sm:flex-row gap-4 items-start sm:items-center"
                >
                  <Link
                    to={`/product/${item.productId}`}
                    className="w-24 h-24 rounded-xl bg-white border border-[#F1E9DA] p-2.5 flex items-center justify-center shrink-0"
                  >
                    <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C68B2C]">
                      {getCategoryMeta(item.category).displayName} • {item.productId}
                    </p>
                    <Link
                      to={`/product/${item.productId}`}
                      className="font-serif text-2xl font-semibold text-[#0E2419] hover:text-[#D96B27] block"
                    >
                      {item.name}
                    </Link>
                    <div className="flex flex-wrap gap-2 text-xs text-[#214B36] mt-1">
                      {item.packQuantity && (
                        <span className="px-2 py-0.5 rounded bg-[#F1E9DA] font-medium">{item.packQuantity}</span>
                      )}
                      {item.selectedOption && (
                        <span className="px-2 py-0.5 rounded bg-white border border-[#E4D7C1] font-medium">
                          {item.selectedOption}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#214B36] mt-2">
                      Unit MRP: <span className="font-bold text-[#0E2419]">{formatINR(item.unitPrice)}</span>
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F1E9DA]">
                    <div className="inline-flex items-center rounded-xl border border-[#E4D7C1] bg-white">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartKey, item.qty - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="p-2 text-[#0E2419] hover:bg-[#F1E9DA] rounded-l-xl"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 text-sm font-bold text-[#0E2419]">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartKey, item.qty + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="p-2 text-[#0E2419] hover:bg-[#F1E9DA] rounded-r-xl"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-[#0E2419]">
                        {formatINR(item.unitPrice * item.qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-[#214B36]/60 hover:text-[#D96B27]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 bg-[#FDFBF7] rounded-3xl border border-[#E4D7C1] p-6 luxury-card-shadow space-y-5 sticky top-28">
              <h2 className="font-serif text-2xl font-semibold text-[#0E2419] pb-3 border-b border-[#F1E9DA]">
                Order Summary
              </h2>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-[#214B36]">
                  <span>Subtotal ({cartItemCount} items)</span>
                  <span className="font-semibold text-[#0E2419]">{formatINR(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#214B36]">
                  <span>Shipping</span>
                  <span className="text-xs font-medium text-[#214B36]">Calculated at checkout / COD</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-[#0E2419] pt-3 border-t border-[#E4D7C1]">
                  <span>Total</span>
                  <span>{formatINR(cartTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#D96B27] hover:bg-[#C25818] text-white font-semibold text-sm shadow-lg transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/shop"
                className="block text-center text-xs font-semibold text-[#0E2419] hover:text-[#D96B27] underline"
              >
                Continue Shopping
              </Link>

              <div className="pt-3 border-t border-[#F1E9DA] flex items-center gap-2 text-xs text-[#214B36]">
                <ShieldCheck className="w-4 h-4 text-[#C68B2C] shrink-0" />
                <span>Original catalogue prices preserved. Cash on Delivery supported.</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
