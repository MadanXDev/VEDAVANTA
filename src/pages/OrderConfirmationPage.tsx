import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Printer,
  MessageCircle,
  ArrowRight,
  MapPin,
  Package,
  CreditCard,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../config/brand';
import { formatINR } from '../utils/catalog';
import { SeoHead } from '../components/SeoHead';

export const OrderConfirmationPage: React.FC = () => {
  const { orderId = '' } = useParams();
  const { getOrderById } = useStore();
  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-4">
        <SeoHead title="Order Not Found" description="Order details could not be found." />
        <h1 className="font-serif text-4xl font-semibold text-[#0E2419]">Order Not Found</h1>
        <p className="text-sm text-[#214B36]">
          We could not find an order matching ID <strong>{orderId}</strong> in this browser’s order history.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold"
        >
          Return to Shop <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const whatsappSummary = encodeURIComponent(
    [
      `Namaste ${BRAND.name} Concierge,`,
      `I have placed an order:`,
      `• Order ID: ${order.orderId}`,
      `• Customer: ${order.customer.fullName} (${order.customer.mobile})`,
      `• Delivery: ${order.customer.address}, ${order.customer.city}, ${order.customer.state} - ${order.customer.pinCode}`,
      `• Payment: ${order.paymentMethod === 'COD' ? 'Cash on Delivery' : order.paymentMethod}`,
      `• Items:`,
      ...order.items.map(
        (i, idx) =>
          `  ${idx + 1}. ${i.name} (${i.productId}) x${i.qty} — ${formatINR(i.unitPrice * i.qty)}`
      ),
      `• Total Amount: ${formatINR(order.total)}`,
    ].join('\n')
  );

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <SeoHead
        title={`Order Confirmed — ${order.orderId}`}
        description={`Order ${order.orderId} confirmation details for ${order.customer.fullName}.`}
      />

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Confirmation Hero */}
        <div className="rounded-3xl bg-[#0E2419] text-[#FAF6EE] p-8 sm:p-10 border border-[#C68B2C]/40 shadow-2xl text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#D96B27] text-white flex items-center justify-center mx-auto shadow-lg">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#DFB563] font-semibold">
            Thank You For Choosing {BRAND.name}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold">Order Confirmed</h1>
          <p className="text-sm text-[#FAF6EE]/80">
            Your unique Order ID is{' '}
            <span className="font-mono font-bold text-[#DFB563] px-2.5 py-1 rounded bg-[#163626] border border-[#C68B2C]/40">
              {order.orderId}
            </span>
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${whatsappSummary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D96B27] hover:bg-[#C25818] text-white text-xs font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Share Order on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#163626] border border-[#C68B2C]/45 text-[#FAF6EE] text-xs font-semibold hover:border-[#DFB563]"
            >
              <Printer className="w-4 h-4" />
              Print Receipt
            </button>
          </div>
        </div>

        {/* Order & Customer Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#E4D7C1] luxury-card-shadow space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0E2419] flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#C68B2C]" />
              Customer & Delivery Details
            </h2>
            <div className="text-sm text-[#214B36] space-y-1">
              <p className="font-bold text-[#0E2419]">{order.customer.fullName}</p>
              <p>Mobile: {order.customer.mobile}</p>
              <p>Email: {order.customer.email}</p>
              <p className="pt-1">{order.customer.address}</p>
              <p>
                {order.customer.city}, {order.customer.state} — {order.customer.pinCode}
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#E4D7C1] luxury-card-shadow space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0E2419] flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#C68B2C]" />
              Order & Payment Summary
            </h2>
            <div className="text-sm text-[#214B36] space-y-1.5">
              <p>
                Order ID: <span className="font-mono font-bold text-[#0E2419]">{order.orderId}</span>
              </p>
              <p>Placed On: {new Date(order.createdAt).toLocaleString('en-IN')}</p>
              <p>
                Order Status:{' '}
                <span className="px-2.5 py-0.5 rounded-full bg-[#0E2419] text-[#DFB563] text-xs font-semibold">
                  {order.status}
                </span>
              </p>
              <p>Payment Method: {order.paymentMethod === 'COD' ? 'Cash on Delivery (COD)' : order.paymentMethod}</p>
              <p>Payment Status: {order.paymentStatus}</p>
            </div>
          </div>
        </div>

        {/* Ordered Products */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FDFBF7] border border-[#E4D7C1] luxury-card-shadow space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0E2419] flex items-center gap-2">
            <Package className="w-5 h-5 text-[#C68B2C]" />
            Ordered Products ({order.items.reduce((a, b) => a + b.qty, 0)})
          </h2>

          <div className="divide-y divide-[#F1E9DA]">
            {order.items.map((item) => (
              <div key={item.cartKey} className="py-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-white border border-[#E4D7C1] p-2 flex items-center justify-center shrink-0">
                  <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-lg font-semibold text-[#0E2419]">{item.name}</p>
                  <p className="text-xs text-[#214B36]">
                    {item.productId}
                    {item.packQuantity ? ` • ${item.packQuantity}` : ''}
                    {item.selectedOption ? ` • ${item.selectedOption}` : ''}
                  </p>
                  <p className="text-xs text-[#214B36] mt-0.5">
                    Qty: <strong>{item.qty}</strong> × {formatINR(item.unitPrice)}
                  </p>
                </div>
                <div className="text-right font-bold text-[#0E2419]">
                  {formatINR(item.unitPrice * item.qty)}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E4D7C1] space-y-1.5 text-sm">
            <div className="flex justify-between text-[#214B36]">
              <span>Subtotal</span>
              <span>{formatINR(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-[#0E2419] pt-2 border-t border-[#F1E9DA]">
              <span>Total Amount</span>
              <span>{formatINR(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0E2419] text-[#FAF6EE] text-sm font-semibold hover:bg-[#163626]"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
