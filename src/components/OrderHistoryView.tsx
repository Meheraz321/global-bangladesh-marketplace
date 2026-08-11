import React, { useState } from 'react';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  RotateCcw, 
  Search, 
  ArrowRight, 
  Download, 
  Star, 
  ShieldCheck, 
  ChevronRight, 
  MapPin, 
  CreditCard, 
  ExternalLink,
  Award,
  Sparkles,
  ShoppingBag,
  User as UserIcon,
  X,
  Printer,
  Check
} from 'lucide-react';
import { UserOrder, CartItem, ViewMode } from '../types';
import { User } from '../lib/firebase';

interface OrderHistoryViewProps {
  orders: UserOrder[];
  onTrackOrder: (order: UserOrder) => void;
  onReorder: (items: CartItem[]) => void;
  onNavigate: (view: ViewMode) => void;
  currentUser?: User | null;
  onOpenAuth?: () => void;
}

export const OrderHistoryView: React.FC<OrderHistoryViewProps> = ({
  orders,
  onTrackOrder,
  onReorder,
  onNavigate,
  currentUser,
  onOpenAuth
}) => {
  const [filterTab, setFilterTab] = useState<'all' | 'active' | 'delivered'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [reorderedOrderId, setReorderedOrderId] = useState<string | null>(null);
  
  // Modals
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<UserOrder | null>(null);
  const [reviewOrder, setReviewOrder] = useState<UserOrder | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Filter logic
  const filteredOrders = orders.filter(order => {
    // Tab filter
    if (filterTab === 'active' && order.status === 'delivered') return false;
    if (filterTab === 'delivered' && order.status !== 'delivered') return false;

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesId = order.id.toLowerCase().includes(q);
      const matchesProduct = order.items.some(item => 
        item.product.name.toLowerCase().includes(q) || 
        item.product.district.toLowerCase().includes(q)
      );
      return matchesId || matchesProduct;
    }

    return true;
  });

  // Calculate metrics
  const totalOrdersCount = orders.length;
  const totalSpent = orders.reduce((acc, order) => acc + order.total, 0);
  const totalRewardPoints = orders.reduce((acc, order) => acc + (order.rewardPointsEarned || 0), 0);

  const handleReorderClick = (order: UserOrder) => {
    onReorder(order.items);
    setReorderedOrderId(order.id);
    setTimeout(() => {
      setReorderedOrderId(null);
    }, 3000);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
      setReviewOrder(null);
      setReviewComment('');
    }, 2000);
  };

  const getStatusBadge = (status: UserOrder['status']) => {
    switch (status) {
      case 'delivered':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Delivered</span>
          </span>
        );
      case 'out_for_delivery':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 animate-pulse">
            <Truck className="w-3.5 h-3.5 text-amber-600" />
            <span>Out for Delivery</span>
          </span>
        );
      case 'dispatched':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-300">
            <Package className="w-3.5 h-3.5 text-blue-600" />
            <span>In Courier Transit</span>
          </span>
        );
      case 'packed':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-300">
            <Clock className="w-3.5 h-3.5 text-purple-600" />
            <span>Packed & Verified</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 border border-slate-300">
            <Clock className="w-3.5 h-3.5 text-slate-600" />
            <span>Order Confirmed</span>
          </span>
        );
    }
  };

  const getPaymentBadge = (method: string) => {
    switch (method) {
      case 'bkash':
        return <span className="bg-[#e2136e]/10 text-[#e2136e] border border-[#e2136e]/30 px-2 py-0.5 rounded-md font-bold text-[11px]">bKash Verified</span>;
      case 'nagad':
        return <span className="bg-orange-100 text-orange-800 border border-orange-300 px-2 py-0.5 rounded-md font-bold text-[11px]">Nagad Wallet</span>;
      case 'card':
        return <span className="bg-blue-100 text-blue-800 border border-blue-300 px-2 py-0.5 rounded-md font-bold text-[11px]">Visa / Mastercard</span>;
      case 'cod':
        return <span className="bg-amber-100 text-amber-800 border border-amber-300 px-2 py-0.5 rounded-md font-bold text-[11px]">Cash on Delivery</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-bold text-[11px]">{method.toUpperCase()}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate('home')} className="hover:text-emerald-700 transition-colors">Home</button>
            <span>/</span>
            <span className="font-bold text-slate-800">User Account & Order History</span>
          </div>
          <button 
            onClick={() => onNavigate('shop')}
            className="flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-bold"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Explore Artisanal Catalog</span>
          </button>
        </div>

        {/* User Profile Header Banner */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-rose-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {currentUser?.photoURL ? (
                <img 
                  src={currentUser.photoURL} 
                  alt={currentUser.displayName || 'User'} 
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-amber-400 shadow-md shrink-0"
                />
              ) : (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-white flex items-center justify-center font-black text-2xl shadow-md border-2 border-emerald-400 shrink-0">
                  {(currentUser?.displayName || currentUser?.email || 'Guest').charAt(0).toUpperCase()}
                </div>
              )}

              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight">
                    {currentUser?.displayName || (currentUser?.email ? currentUser.email.split('@')[0] : 'Valued Patron')}
                  </h1>
                  <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Award className="w-3 h-3 text-amber-300" />
                    <span>Heritage VIP Collector</span>
                  </span>
                </div>
                <p className="text-xs text-slate-300 flex items-center gap-1.5">
                  <UserIcon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{currentUser?.email || 'Logged in via Verified Firebase Profile'}</span>
                </p>
                <div className="flex items-center gap-2 pt-1 text-[11px] text-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>UNESCO GI Authenticity Guaranteed Buyer</span>
                </div>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-center">
              <div>
                <p className="text-[10px] text-slate-300 uppercase tracking-wider font-bold">Total Orders</p>
                <p className="text-xl font-black text-amber-300">{totalOrdersCount}</p>
              </div>
              <div className="border-x border-white/10 px-3">
                <p className="text-[10px] text-slate-300 uppercase tracking-wider font-bold">Spent (BDT)</p>
                <p className="text-xl font-black text-emerald-300">৳{totalSpent.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-300 uppercase tracking-wider font-bold">Reward Points</p>
                <p className="text-xl font-black text-rose-300">{totalRewardPoints} pts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Controls & Search */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-xl w-full sm:w-auto font-bold text-xs">
            <button
              onClick={() => setFilterTab('all')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg transition-all cursor-pointer ${
                filterTab === 'all' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Orders ({orders.length})
            </button>
            <button
              onClick={() => setFilterTab('active')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                filterTab === 'active' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>In Transit</span>
              {orders.filter(o => o.status !== 'delivered').length > 0 && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              )}
            </button>
            <button
              onClick={() => setFilterTab('delivered')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg transition-all cursor-pointer ${
                filterTab === 'delivered' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Delivered
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search order ID, product or district..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-emerald-600 font-medium"
            />
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
              <Package className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-900">No matching orders found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {searchQuery ? `No purchases matched "${searchQuery}". Try searching with a different term or clear the filter.` : "You haven't placed any orders in this category yet."}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilterTab('all');
                onNavigate('shop');
              }}
              className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              <span>Explore Authentic Heritage Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => (
              <div 
                key={order.id} 
                className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                {/* Order Top Bar */}
                <div className="bg-slate-50 border-b border-slate-200 p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-extrabold block">Order Reference</span>
                      <span className="font-mono font-black text-slate-900 text-sm">#{order.id}</span>
                    </div>
                    <div className="h-6 w-px bg-slate-300 hidden sm:block" />
                    <div className="hidden sm:block">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-extrabold block">Date Placed</span>
                      <span className="font-medium text-slate-700">{order.orderDate}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {getPaymentBadge(order.paymentMethod)}
                    {getStatusBadge(order.status)}
                  </div>
                </div>

                {/* Reorder Notification Alert */}
                {reorderedOrderId === order.id && (
                  <div className="bg-emerald-500 text-white px-6 py-2 text-xs font-bold flex items-center justify-between animate-in slide-in-from-top-2">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span>{order.items.length} item(s) from Order #{order.id} added back to your cart!</span>
                    </div>
                    <button 
                      onClick={() => onNavigate('checkout')} 
                      className="underline hover:text-emerald-100 cursor-pointer"
                    >
                      View Cart & Checkout
                    </button>
                  </div>
                )}

                {/* Items List */}
                <div className="p-4 sm:p-6 divide-y divide-slate-100">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src={item.product.images[0]} 
                          alt={item.product.name} 
                          className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shrink-0"
                        />
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-bold">
                              {item.product.district} Craft
                            </span>
                            {item.product.isGiCertified && (
                              <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md font-bold flex items-center gap-1">
                                <Award className="w-3 h-3 text-amber-600" />
                                <span>GI Certified</span>
                              </span>
                            )}
                          </div>
                          <h4 className="font-bold text-slate-900 text-xs sm:text-sm hover:text-emerald-800 cursor-pointer transition-colors"
                              onClick={() => onNavigate('product-detail')}>
                            {item.product.name}
                          </h4>
                          <div className="text-[11px] text-slate-500 flex items-center gap-3">
                            <span>Qty: <strong className="text-slate-800">{item.quantity}</strong></span>
                            {item.selectedColor && <span>Color: <strong className="text-slate-800">{item.selectedColor}</strong></span>}
                            {item.selectedSize && <span>Size: <strong className="text-slate-800">{item.selectedSize}</strong></span>}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="text-sm font-black text-slate-900">৳{(item.product.price * item.quantity).toLocaleString()}</p>
                        <p className="text-[10px] text-slate-400">৳{item.product.price.toLocaleString()} each</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Footer & Actions */}
                <div className="bg-slate-50/60 border-t border-slate-200 p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-4 text-slate-600">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Grand Total</span>
                      <span className="font-black text-base text-emerald-900">৳{order.total.toLocaleString()}</span>
                    </div>
                    <div className="h-6 w-px bg-slate-300" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Reward Earned</span>
                      <span className="font-bold text-amber-600">+{order.rewardPointsEarned} Points</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Invoice Button */}
                    <button
                      onClick={() => setSelectedInvoiceOrder(order)}
                      className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-bold transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-slate-600" />
                      <span>GI Receipt</span>
                    </button>

                    {/* Review Button */}
                    {order.status === 'delivered' && (
                      <button
                        onClick={() => setReviewOrder(order)}
                        className="px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                        <span>Rate Artisan</span>
                      </button>
                    )}

                    {/* Track Active Order */}
                    {order.status !== 'delivered' && (
                      <button
                        onClick={() => onTrackOrder(order)}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>Live Route Map</span>
                      </button>
                    )}

                    {/* Reorder Button */}
                    <button
                      onClick={() => handleReorderClick(order)}
                      className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reorder Items</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 text-slate-900 max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl relative">
            <button 
              onClick={() => setSelectedInvoiceOrder(null)}
              className="absolute right-4 top-4 p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Printable Header */}
            <div className="border-b border-slate-200 pb-4 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-800 text-white flex items-center justify-center font-black text-sm">
                    G
                  </div>
                  <h2 className="text-lg font-black tracking-tight text-emerald-950">GLOBAL BANGLADESH</h2>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Official UNESCO GI Certified Authenticity Receipt</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono font-bold bg-slate-100 px-2.5 py-1 rounded-lg block">INVOICE #{selectedInvoiceOrder.id}</span>
                <span className="text-[10px] text-slate-400 mt-1 block">{selectedInvoiceOrder.orderDate}</span>
              </div>
            </div>

            {/* Customer & Shipping Info */}
            <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-400">Customer Details</p>
                <p className="font-bold text-slate-900 mt-0.5">{selectedInvoiceOrder.shippingAddress.recipientName}</p>
                <p className="text-slate-600">{selectedInvoiceOrder.shippingAddress.phone}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-400">Delivery Address</p>
                <p className="text-slate-800 line-clamp-2">{selectedInvoiceOrder.shippingAddress.addressDetails}, {selectedInvoiceOrder.shippingAddress.district}</p>
              </div>
            </div>

            {/* Items Table */}
            <div className="space-y-2 text-xs">
              <p className="font-bold text-slate-900">Purchased Items</p>
              <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
                {selectedInvoiceOrder.items.map((item, i) => (
                  <div key={i} className="p-3 flex justify-between items-center bg-white">
                    <div>
                      <p className="font-bold text-slate-900">{item.product.name}</p>
                      <p className="text-[10px] text-slate-500">{item.product.district} • Qty: {item.quantity}</p>
                    </div>
                    <p className="font-black text-slate-900">৳{(item.product.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-200">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>৳{selectedInvoiceOrder.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping ({selectedInvoiceOrder.shippingMethod.name})</span>
                <span>৳{selectedInvoiceOrder.shippingCost}</span>
              </div>
              {selectedInvoiceOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Special Heritage Discount</span>
                  <span>-৳{selectedInvoiceOrder.discount}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>Total Paid ({selectedInvoiceOrder.paymentMethod.toUpperCase()})</span>
                <span className="text-emerald-800">৳{selectedInvoiceOrder.total.toLocaleString()}</span>
              </div>
            </div>

            {/* GI Seal */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center gap-3 text-xs text-emerald-900">
              <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0" />
              <p className="text-[11px] leading-snug">
                Certified Authentic: This receipt guarantees that all GI heritage items in this order were directly sourced from registered craft villages in Bangladesh.
              </p>
            </div>

            {/* Print action */}
            <div className="flex gap-2">
              <button
                onClick={() => window.print()}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print or Save PDF Receipt</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Artisan Review Modal */}
      {reviewOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 text-slate-900 relative">
            <button 
              onClick={() => setReviewOrder(null)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-black text-base text-slate-900">Rate Your Artisan Experience</h3>
            <p className="text-xs text-slate-500">
              Your feedback directly supports local weavers, tea growers, and craftsmen across Bangladesh!
            </p>

            {reviewSubmitted ? (
              <div className="bg-emerald-100 text-emerald-900 p-4 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
                <p className="font-bold text-sm">Thank You for Supporting Artisans!</p>
                <p className="text-xs">Your 5-star review has been published on the artisan's guild page.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Star Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="p-1 cursor-pointer"
                      >
                        <Star className={`w-6 h-6 ${star <= reviewRating ? 'text-amber-500 fill-amber-400' : 'text-slate-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Your Review</label>
                  <textarea
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Write about the craftsmanship, fabric texture, or delivery quality..."
                    className="w-full border border-slate-300 rounded-xl p-3 text-xs text-slate-800 focus:outline-hidden focus:border-emerald-700"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 rounded-xl text-xs cursor-pointer"
                >
                  Submit Review to Artisan Guild
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
