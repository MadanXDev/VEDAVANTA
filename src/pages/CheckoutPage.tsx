import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  AlertCircle,
  ShoppingBag,
  ArrowLeft,
  Plus,
  Minus,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CustomerDetails, PaymentMethod } from '../types/ecommerce';
import { formatINR, INDIAN_STATES } from '../utils/catalog';
import { isLiveGatewayConfigured, PAYMENT_GATEWAY_CONFIG } from '../config/payment';
import { SeoHead } from '../components/SeoHead';

type FormErrors = Partial<Record<keyof CustomerDetails, string>>;

function validateCustomer(c: CustomerDetails): FormErrors {
  const errors: FormErrors = {};
  if (c.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  const cleanedMobile = c.mobile.replace(/[\s\-()+]/g, '').replace(/^91(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (c.address.trim().length < 8) {
    errors.address = 'Please enter your complete delivery address (house/flat, street, landmark).';
  }
  if (c.city.trim().length < 2) {
    errors.city = 'Enter a valid city or town.';
  }
  if (!c.state.trim()) {
    errors.state = 'Please select your state.';
  }
  if (!/^[1-9][0-9]{5}$/.test(c.pinCode.trim())) {
    errors.pinCode = 'Enter a valid 6-digit PIN code.';
  }
  return errors;
}

export const CheckoutPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const isBuyNowMode = searchParams.get('mode') === 'buy-now';
  const navigate = useNavigate();

  const {
    cartItems,
    buyNowItem,
    updateCartQty,
    updateBuyNowQty,
    placeOrder,
  } = useStore();

  const activeItems = useMemo(() => {
    if (isBuyNowMode && buyNowItem) return [buyNowItem];
    return cartItems;
  }, [isBuyNowMode, buyNowItem, cartItems]);

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  const [gatewayNotice, setGatewayNotice] = useState<string | null>(null);

  const subtotal = activeItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const totalQty = activeItems.reduce((sum, item) => sum + item.qty, 0);
  const gatewayReady = isLiveGatewayConfigured();

  // Never allow checkout with an empty cart
  if (activeItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-24">
        <SeoHead title="Checkout — Cart Empty" description="Add items to your cart before proceeding to checkout." />
        <div className="max-w-lg w-full text-center p-10 rounded-3xl bg-[#FDFBF7] border border-[#E4D7C1] luxury-card-shadow space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#F1E9DA] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8 text-[#C68B2C]" />
          </div>
          <h1 className="font-serif text-4xl font-semibold text-[#0E2419]">Cannot Checkout with an Empty Cart</h1>
          <p className="text-sm text-[#214B36]/80">
            Your shopping bag currently has no items. Explore our 218 Ayurvedic wellness, beauty, and spice products to place an order.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold hover:bg-[#163626]"
            >
              <ArrowLeft className="w-4 h-4" /> Browse All Products
            </Link>
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F1E9DA] text-[#0E2419] text-sm font-semibold border border-[#E4D7C1]"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const updateField = (field: keyof CustomerDetails, value: string) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGatewayNotice(null);

    const validationErrors = validateCustomer(customer);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (paymentMethod === 'ONLINE_TEST_GATEWAY') {
      if (!gatewayReady) {
        setGatewayNotice(
          `${PAYMENT_GATEWAY_CONFIG.gatewayName} is currently in Test Mode and awaiting live merchant credentials (VITE_PAYMENT_KEY_ID). Online payments are not simulated as successful—please select Cash on Delivery to place your order.`
        );
        return;
      }
      setGatewayNotice(
        'Merchant credentials detected, but browser payment checkout SDK requires live server-side order signature integration before confirming payment. Please use Cash on Delivery.'
      );
      return;
    }

    const normalizedCustomer: CustomerDetails = {
      ...customer,
      fullName: customer.fullName.trim(),
      mobile: customer.mobile.replace(/[\s\-()+]/g, '').replace(/^91(?=\d{10}$)/, ''),
      email: customer.email.trim(),
      address: customer.address.trim(),
      city: customer.city.trim(),
      pinCode: customer.pinCode.trim(),
    };

    const order = placeOrder({
      customer: normalizedCustomer,
      paymentMethod: 'COD',
      items: activeItems,
      isBuyNow: isBuyNowMode && Boolean(buyNowItem),
    });

    navigate(`/order-confirmation/${order.orderId}`);
  };

  return (
    <div className="min-h-screen">
      <SeoHead
        title="Secure Checkout"
        description="Complete your VEDAVANTA order with delivery details and Cash on Delivery or configurable payment gateway."
      />

      <section className="bg-[#0E2419] text-[#FAF6EE] py-10 border-b border-[#C68B2C]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#DFB563] font-semibold">
              {isBuyNowMode && buyNowItem ? 'Direct Express Checkout (Buy Now)' : 'Cart Checkout'}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-1">Checkout</h1>
          </div>
          <Link
            to={isBuyNowMode ? '/shop' : '/cart'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFB563] hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            {isBuyNowMode ? 'Continue Shopping' : 'Back to Cart'}
          </Link>
        </div>
      </section>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Customer Form & Payment */}
        <div className="lg:col-span-7 space-y-6">
          {/* Customer Details */}
          <div className="bg-[#FDFBF7] rounded-3xl border border-[#E4D7C1] p-6 sm:p-8 luxury-card-shadow space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#F1E9DA]">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0E2419]">
                1. Delivery Information
              </h2>
              <span className="text-xs text-[#214B36]/75">* All fields required</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#214B36] mb-1.5">
                  Customer Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={customer.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#0E2419] focus:outline-none ${
                    errors.fullName ? 'border-[#C25818]' : 'border-[#E4D7C1] focus:border-[#C68B2C]'
                  }`}
                />
                {errors.fullName && <p className="text-xs text-[#C25818] mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="mobile" className="block text-xs font-semibold uppercase tracking-wider text-[#214B36] mb-1.5">
                  Mobile Number *
                </label>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  value={customer.mobile}
                  onChange={(e) => updateField('mobile', e.target.value)}
                  placeholder="10-digit mobile (e.g. 9876543210)"
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#0E2419] focus:outline-none ${
                    errors.mobile ? 'border-[#C25818]' : 'border-[#E4D7C1] focus:border-[#C68B2C]'
                  }`}
                />
                {errors.mobile && <p className="text-xs text-[#C25818] mt-1">{errors.mobile}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#214B36] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={customer.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#0E2419] focus:outline-none ${
                    errors.email ? 'border-[#C25818]' : 'border-[#E4D7C1] focus:border-[#C68B2C]'
                  }`}
                />
                {errors.email && <p className="text-xs text-[#C25818] mt-1">{errors.email}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="address" className="block text-xs font-semibold uppercase tracking-wider text-[#214B36] mb-1.5">
                  Complete Delivery Address *
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  value={customer.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="House / Flat No., Building, Street, Area, Landmark"
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#0E2419] focus:outline-none ${
                    errors.address ? 'border-[#C25818]' : 'border-[#E4D7C1] focus:border-[#C68B2C]'
                  }`}
                />
                {errors.address && <p className="text-xs text-[#C25818] mt-1">{errors.address}</p>}
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-semibold uppercase tracking-wider text-[#214B36] mb-1.5">
                  City *
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  value={customer.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="e.g. Jaipur"
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#0E2419] focus:outline-none ${
                    errors.city ? 'border-[#C25818]' : 'border-[#E4D7C1] focus:border-[#C68B2C]'
                  }`}
                />
                {errors.city && <p className="text-xs text-[#C25818] mt-1">{errors.city}</p>}
              </div>

              <div>
                <label htmlFor="state" className="block text-xs font-semibold uppercase tracking-wider text-[#214B36] mb-1.5">
                  State *
                </label>
                <select
                  id="state"
                  name="state"
                  value={customer.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#0E2419] focus:outline-none ${
                    errors.state ? 'border-[#C25818]' : 'border-[#E4D7C1] focus:border-[#C68B2C]'
                  }`}
                >
                  <option value="">Select State / UT</option>
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                {errors.state && <p className="text-xs text-[#C25818] mt-1">{errors.state}</p>}
              </div>

              <div>
                <label htmlFor="pinCode" className="block text-xs font-semibold uppercase tracking-wider text-[#214B36] mb-1.5">
                  PIN Code *
                </label>
                <input
                  id="pinCode"
                  name="pinCode"
                  type="text"
                  maxLength={6}
                  value={customer.pinCode}
                  onChange={(e) => updateField('pinCode', e.target.value)}
                  placeholder="6-digit PIN (e.g. 302001)"
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#0E2419] focus:outline-none ${
                    errors.pinCode ? 'border-[#C25818]' : 'border-[#E4D7C1] focus:border-[#C68B2C]'
                  }`}
                />
                {errors.pinCode && <p className="text-xs text-[#C25818] mt-1">{errors.pinCode}</p>}
              </div>
            </div>
          </div>

          {/* Payment Options */}
          <div className="bg-[#FDFBF7] rounded-3xl border border-[#E4D7C1] p-6 sm:p-8 luxury-card-shadow space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#F1E9DA]">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0E2419]">
                2. Payment Method
              </h2>
              <span className="inline-flex items-center gap-1 text-xs text-[#214B36]/80">
                <Lock className="w-3.5 h-3.5 text-[#C68B2C]" /> No card details stored
              </span>
            </div>

            <div className="space-y-3">
              {/* COD Option */}
              <label
                className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'COD'
                    ? 'bg-[#0E2419]/5 border-[#0E2419] ring-1 ring-[#0E2419]'
                    : 'bg-white border-[#E4D7C1] hover:border-[#C68B2C]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={() => {
                    setPaymentMethod('COD');
                    setGatewayNotice(null);
                  }}
                  className="mt-1 text-[#D96B27] focus:ring-[#D96B27]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#D96B27]" />
                    <span className="font-semibold text-sm text-[#0E2419]">Cash on Delivery (COD)</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#0E2419] text-[#DFB563]">
                      Active
                    </span>
                  </div>
                  <p className="text-xs text-[#214B36]/80 mt-1">
                    Pay in cash or UPI upon delivery at your doorstep. Instant order confirmation generated.
                  </p>
                </div>
              </label>

              {/* Online Payment Gateway (Test Mode) */}
              <label
                className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'ONLINE_TEST_GATEWAY'
                    ? 'bg-[#C68B2C]/10 border-[#C68B2C] ring-1 ring-[#C68B2C]'
                    : 'bg-white border-[#E4D7C1] hover:border-[#C68B2C]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="ONLINE_TEST_GATEWAY"
                  checked={paymentMethod === 'ONLINE_TEST_GATEWAY'}
                  onChange={() => setPaymentMethod('ONLINE_TEST_GATEWAY')}
                  className="mt-1 text-[#D96B27] focus:ring-[#D96B27]"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#C68B2C]" />
                    <span className="font-semibold text-sm text-[#0E2419]">
                      Online Payment ({PAYMENT_GATEWAY_CONFIG.gatewayName})
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D96B27]/15 text-[#C25818] border border-[#D96B27]/30">
                      Test Mode
                    </span>
                  </div>
                  <p className="text-xs text-[#214B36]/80 mt-1">
                    Gateway is configured in <strong>Test Mode</strong> until live merchant credentials (<code>VITE_PAYMENT_KEY_ID</code>) are supplied. Card details are never collected on this site and simulated payments are disabled.
                  </p>
                </div>
              </label>
            </div>

            {gatewayNotice && (
              <div
                role="alert"
                className="p-4 rounded-2xl bg-[#D96B27]/10 border border-[#D96B27]/40 flex items-start gap-3 text-xs sm:text-sm text-[#0E2419]"
              >
                <AlertCircle className="w-5 h-5 text-[#C25818] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#C25818]">Payment Gateway in Test Mode</p>
                  <p className="text-[#214B36] mt-0.5">{gatewayNotice}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 bg-[#FDFBF7] rounded-3xl border border-[#E4D7C1] p-6 sm:p-8 luxury-card-shadow space-y-5 sticky top-28">
          <div className="flex items-center justify-between pb-3 border-b border-[#F1E9DA]">
            <h2 className="font-serif text-2xl font-semibold text-[#0E2419]">Order Summary</h2>
            <span className="text-xs font-semibold text-[#C68B2C]">{totalQty} item(s)</span>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {activeItems.map((item) => (
              <div key={item.cartKey} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[#F1E9DA]">
                <div className="w-14 h-14 rounded-lg border border-[#F1E9DA] p-1.5 flex items-center justify-center shrink-0">
                  <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-base font-semibold text-[#0E2419] truncate">{item.name}</p>
                  <p className="text-[11px] text-[#214B36]/80 truncate">
                    {item.packQuantity ?? 'Standard'}
                    {item.selectedOption ? ` • ${item.selectedOption}` : ''}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="inline-flex items-center rounded-lg border border-[#E4D7C1] bg-[#FAF6EE]">
                      <button
                        type="button"
                        onClick={() =>
                          isBuyNowMode && buyNowItem
                            ? updateBuyNowQty(Math.max(1, item.qty - 1))
                            : updateCartQty(item.cartKey, item.qty - 1)
                        }
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="p-1 text-[#0E2419] hover:bg-[#F1E9DA]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() =>
                          isBuyNowMode && buyNowItem
                            ? updateBuyNowQty(item.qty + 1)
                            : updateCartQty(item.cartKey, item.qty + 1)
                        }
                        aria-label={`Increase quantity of ${item.name}`}
                        className="p-1 text-[#0E2419] hover:bg-[#F1E9DA]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
                <span className="text-sm font-bold text-[#0E2419] shrink-0">
                  {formatINR(item.unitPrice * item.qty)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-3 border-t border-[#F1E9DA] text-sm">
            <div className="flex justify-between text-[#214B36]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#0E2419]">{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-[#0E2419] pt-2 border-t border-[#E4D7C1]">
              <span>Total Payable</span>
              <span>{formatINR(subtotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#D96B27] hover:bg-[#C25818] text-white font-semibold text-sm tracking-wide shadow-lg transition-colors"
          >
            <CheckCircle2 className="w-5 h-5" />
            {paymentMethod === 'COD' ? 'Place Order (Cash on Delivery)' : 'Check Gateway Status'}
          </button>

          <div className="flex items-center gap-2 text-xs text-[#214B36] pt-1">
            <ShieldCheck className="w-4 h-4 text-[#C68B2C] shrink-0" />
            <span>Your order will generate a unique Order ID & summary immediately.</span>
          </div>
        </aside>
      </form>
    </div>
  );
};
