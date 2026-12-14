import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Package,
  ClipboardList,
  Search,
  RotateCcw,
  Eye,
  EyeOff,
  Star,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types/ecommerce';
import { ALL_PRODUCTS, formatINR, getCategoryMeta, matchesSearch } from '../utils/catalog';
import { FEATURED_IDS, NEW_ARRIVAL_IDS } from '../config/brand';
import { SeoHead } from '../components/SeoHead';

const ORDER_STATUSES: OrderStatus[] = [
  'Placed',
  'Confirmed',
  'Packed',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const AdminPage: React.FC = () => {
  const {
    orders,
    updateOrderStatus,
    effectiveProducts,
    adminOverrides,
    updateProductOverride,
    resetProductOverride,
  } = useStore();

  const [tab, setTab] = useState<'orders' | 'products'>('orders');
  const [orderSearch, setOrderSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [draftMrp, setDraftMrp] = useState('');
  const [draftDp, setDraftDp] = useState('');

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.orderId.toLowerCase().includes(q) ||
        o.customer.fullName.toLowerCase().includes(q) ||
        o.customer.mobile.includes(q) ||
        o.status.toLowerCase().includes(q)
    );
  }, [orders, orderSearch]);

  const filteredProducts = useMemo(() => {
    return effectiveProducts.filter((p) => matchesSearch(p, productSearch));
  }, [effectiveProducts, productSearch]);

  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const openPriceEdit = (id: string, mrp: number | null, dp: number | null) => {
    setEditingPriceId(id);
    setDraftMrp(mrp !== null ? String(mrp) : '');
    setDraftDp(dp !== null ? String(dp) : '');
  };

  const savePriceEdit = (id: string) => {
    const parsedMrp = draftMrp.trim() === '' ? null : Number(draftMrp);
    const parsedDp = draftDp.trim() === '' ? null : Number(draftDp);
    updateProductOverride(id, {
      mrp: parsedMrp !== null && !Number.isNaN(parsedMrp) ? parsedMrp : null,
      dp: parsedDp !== null && !Number.isNaN(parsedDp) ? parsedDp : null,
    });
    setEditingPriceId(null);
  };

  return (
    <div className="min-h-screen">
      <SeoHead
        title="Admin Dashboard"
        description="Manage VEDAVANTA customer orders, order statuses, and product catalogue visibility and pricing."
      />

      {/* Admin Header */}
      <section className="bg-[#0E2419] text-[#FAF6EE] py-10 border-b border-[#C68B2C]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#DFB563] font-semibold flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                VEDAVANTA Operations
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-1">Admin Dashboard</h1>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTab('orders')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors ${
                  tab === 'orders'
                    ? 'bg-[#D96B27] text-white'
                    : 'bg-[#163626] text-[#FAF6EE] border border-[#C68B2C]/40'
                }`}
              >
                <ClipboardList className="w-4 h-4" />
                Orders ({orders.length})
              </button>
              <button
                type="button"
                onClick={() => setTab('products')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors ${
                  tab === 'products'
                    ? 'bg-[#D96B27] text-white'
                    : 'bg-[#163626] text-[#FAF6EE] border border-[#C68B2C]/40'
                }`}
              >
                <Package className="w-4 h-4" />
                Products ({ALL_PRODUCTS.length})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#163626]/90 border border-[#C68B2C]/30">
              <span className="text-xs text-[#DFB563]">Total Orders</span>
              <p className="font-serif text-3xl font-semibold mt-1">{orders.length}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#163626]/90 border border-[#C68B2C]/30">
              <span className="text-xs text-[#DFB563]">Order Value (Active)</span>
              <p className="font-serif text-3xl font-semibold mt-1">{formatINR(totalRevenue)}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#163626]/90 border border-[#C68B2C]/30">
              <span className="text-xs text-[#DFB563]">Catalogue Products</span>
              <p className="font-serif text-3xl font-semibold mt-1">{ALL_PRODUCTS.length}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#163626]/90 border border-[#C68B2C]/30">
              <span className="text-xs text-[#DFB563]">Admin Overrides</span>
              <p className="font-serif text-3xl font-semibold mt-1">
                {Object.keys(adminOverrides).length}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {tab === 'orders' ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-serif text-3xl font-semibold text-[#0E2419]">Customer Orders</h2>
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#C68B2C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search Order ID, customer, mobile..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E4D7C1] text-sm"
                />
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="text-center py-16 bg-[#FDFBF7] rounded-3xl border border-[#E4D7C1]">
                <h3 className="font-serif text-2xl font-semibold text-[#0E2419]">No Orders Placed Yet</h3>
                <p className="text-sm text-[#214B36]/80 mt-2">
                  Orders placed via Cart Checkout or Buy Now will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <div
                    key={order.orderId}
                    className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#E4D7C1] luxury-card-shadow space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#F1E9DA]">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Link
                            to={`/order-confirmation/${order.orderId}`}
                            className="font-mono text-sm font-bold text-[#0E2419] hover:text-[#D96B27] underline"
                          >
                            {order.orderId}
                          </Link>
                          <span className="text-xs text-[#214B36]/75">
                            {new Date(order.createdAt).toLocaleString('en-IN')}
                          </span>
                        </div>
                        <p className="text-xs text-[#214B36] mt-1">
                          {order.customer.fullName} • {order.customer.mobile} • {order.customer.city},{' '}
                          {order.customer.state} ({order.customer.pinCode})
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-base font-bold text-[#0E2419]">
                          {formatINR(order.total)}
                        </span>
                        <select
                          aria-label={`Order status for ${order.orderId}`}
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.orderId, e.target.value as OrderStatus)}
                          className="px-3 py-2 rounded-xl bg-white border border-[#C68B2C]/50 text-xs font-semibold text-[#0E2419]"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#214B36]">
                      <div>
                        <p className="font-semibold text-[#0E2419] mb-1">Delivery Address</p>
                        <p>{order.customer.address}</p>
                        <p>Email: {order.customer.email}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#0E2419] mb-1">
                          Items ({order.items.reduce((a, b) => a + b.qty, 0)}) • {order.paymentMethod}
                        </p>
                        <ul className="space-y-1">
                          {order.items.map((item) => (
                            <li key={item.cartKey}>
                              {item.name} × {item.qty} ({formatINR(item.unitPrice * item.qty)})
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-[#0E2419]">
                  Product Catalogue Manager
                </h2>
                <p className="text-xs text-[#214B36]/80 mt-0.5">
                  Manage storefront visibility, Featured/New Arrival placement, and pricing overrides without altering original PDF records.
                </p>
              </div>
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#C68B2C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search 218 products..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E4D7C1] text-sm"
                />
              </div>
            </div>

            <div className="bg-[#FDFBF7] rounded-2xl border border-[#E4D7C1] overflow-x-auto luxury-card-shadow">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#0E2419] text-[#FAF6EE]">
                    <th className="p-3.5 font-semibold">Product</th>
                    <th className="p-3.5 font-semibold">Category</th>
                    <th className="p-3.5 font-semibold">Qty</th>
                    <th className="p-3.5 font-semibold">MRP / DP / SP</th>
                    <th className="p-3.5 font-semibold">Merchandising</th>
                    <th className="p-3.5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1E9DA]">
                  {filteredProducts.slice(0, 60).map((prod) => {
                    const ov = adminOverrides[prod.id];
                    const isHidden = Boolean(ov?.hidden);
                    const isFeat = ov?.featured !== undefined ? ov.featured : FEATURED_IDS.includes(prod.id);
                    const isNew = ov?.newArrival !== undefined ? ov.newArrival : NEW_ARRIVAL_IDS.includes(prod.id);
                    const isEditing = editingPriceId === prod.id;

                    return (
                      <tr key={prod.id} className={isHidden ? 'bg-[#F1E9DA]/50 opacity-70' : 'hover:bg-white'}>
                        <td className="p-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={prod.image}
                              alt=""
                              className="w-10 h-10 object-contain rounded bg-white border border-[#E4D7C1] p-0.5 shrink-0"
                            />
                            <div>
                              <Link
                                to={`/product/${prod.id}`}
                                className="font-semibold text-[#0E2419] hover:text-[#D96B27] block"
                              >
                                {prod.name}
                              </Link>
                              <span className="font-mono text-[10px] text-[#214B36]/70">{prod.id}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-3.5 text-[#214B36]">{getCategoryMeta(prod.category).displayName}</td>
                        <td className="p-3.5 text-[#214B36]">{prod.quantity ?? '—'}</td>
                        <td className="p-3.5">
                          {isEditing ? (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="number"
                                value={draftMrp}
                                onChange={(e) => setDraftMrp(e.target.value)}
                                placeholder="MRP"
                                className="w-16 px-2 py-1 rounded border border-[#C68B2C] bg-white"
                              />
                              <input
                                type="number"
                                value={draftDp}
                                onChange={(e) => setDraftDp(e.target.value)}
                                placeholder="DP"
                                className="w-16 px-2 py-1 rounded border border-[#C68B2C] bg-white"
                              />
                              <button
                                type="button"
                                onClick={() => savePriceEdit(prod.id)}
                                className="px-2 py-1 rounded bg-[#0E2419] text-white font-semibold"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <span className="font-semibold text-[#0E2419]">
                              MRP {formatINR(prod.mrp)} · DP {formatINR(prod.dp)} · SP {prod.sp ?? '—'}
                            </span>
                          )}
                        </td>
                        <td className="p-3.5">
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateProductOverride(prod.id, { featured: !isFeat })}
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold border ${
                                isFeat
                                  ? 'bg-[#0E2419] text-[#DFB563] border-[#0E2419]'
                                  : 'bg-white text-[#214B36] border-[#E4D7C1]'
                              }`}
                            >
                              <Star className="w-3 h-3" /> Featured
                            </button>
                            <button
                              type="button"
                              onClick={() => updateProductOverride(prod.id, { newArrival: !isNew })}
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold border ${
                                isNew
                                  ? 'bg-[#D96B27] text-white border-[#D96B27]'
                                  : 'bg-white text-[#214B36] border-[#E4D7C1]'
                              }`}
                            >
                              <Sparkles className="w-3 h-3" /> New
                            </button>
                          </div>
                        </td>
                        <td className="p-3.5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openPriceEdit(prod.id, prod.mrp, prod.dp)}
                              className="px-2.5 py-1 rounded-lg bg-[#F1E9DA] text-[#0E2419] font-semibold hover:bg-[#E4D7C1]"
                            >
                              Edit Price
                            </button>
                            <button
                              type="button"
                              onClick={() => updateProductOverride(prod.id, { hidden: !isHidden })}
                              title={isHidden ? 'Show on Storefront' : 'Hide from Storefront'}
                              className="p-1.5 rounded-lg border border-[#E4D7C1] bg-white hover:border-[#D96B27]"
                            >
                              {isHidden ? <EyeOff className="w-3.5 h-3.5 text-[#C25818]" /> : <Eye className="w-3.5 h-3.5 text-[#163626]" />}
                            </button>
                            {ov && (
                              <button
                                type="button"
                                onClick={() => resetProductOverride(prod.id)}
                                title="Restore original PDF record"
                                className="p-1.5 rounded-lg border border-[#E4D7C1] bg-white hover:border-[#D96B27]"
                              >
                                <RotateCcw className="w-3.5 h-3.5 text-[#D96B27]" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filteredProducts.length > 60 && (
                <p className="p-3 text-center text-xs text-[#214B36]/80 bg-[#FAF6EE] border-t border-[#F1E9DA]">
                  Showing first 60 of {filteredProducts.length} matching products. Use the search bar above to filter specific items.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
