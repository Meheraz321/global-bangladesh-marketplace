import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Package, 
  ShoppingBag, 
  TrendingUp, 
  Lock, 
  CheckCircle, 
  AlertTriangle, 
  Eye, 
  Tag, 
  Award,
  RefreshCw,
  LogOut,
  KeyRound,
  Layers,
  Clock
} from 'lucide-react';
import { Product, UserOrder, Category } from '../types';

interface AdminViewProps {
  products: Product[];
  orders: UserOrder[];
  onAddProductClick: () => void;
  onEditProductClick: (p: Product) => void;
  onDeleteProduct: (pId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: UserOrder['status']) => void;
  onExitAdminMode: () => void;
  adminPasscode: string;
  onChangePasscode: (newPasscode: string) => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  products,
  orders,
  onAddProductClick,
  onEditProductClick,
  onDeleteProduct,
  onUpdateOrderStatus,
  onExitAdminMode,
  adminPasscode,
  onChangePasscode
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'security'>('products');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Security pass state
  const [currentPinInput, setCurrentPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [pinChangeMsg, setPinChangeMsg] = useState('');

  // Filtering products
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.banglaName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.district.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const totalInStock = products.filter(p => p.inStock).length;
  const totalGiCertified = products.filter(p => p.isGiCertified).length;
  const totalFlashSale = products.filter(p => p.isFlashSale).length;

  const handlePinChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPinInput !== adminPasscode) {
      setPinChangeMsg('❌ বর্তমান পিন ভুল!');
      return;
    }
    if (newPinInput.length < 4) {
      setPinChangeMsg('❌ নতুন পিন অন্তত ৪ ডিজিটের হতে হবে!');
      return;
    }
    onChangePasscode(newPinInput);
    setPinChangeMsg('✅ অ্যাডমিন পিন সফলভাবে পরিবর্তন করা হয়েছে!');
    setCurrentPinInput('');
    setNewPinInput('');
  };

  return (
    <div className="bg-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Banner & Title */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-2 z-10">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Sovereign Admin Mode Active | অ্যাডমিন ড্যাশবোর্ড</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-serif tracking-tight text-white">
              Sonar Bangla Store Management Portal
            </h1>
            <p className="text-xs text-slate-400 max-w-2xl">
              শুধুমাত্র অনুমোদিত অ্যাডমিন এখান থেকে সরাসরি প্রোডাক্ট যুক্ত করতে, পরিবর্তন করতে, স্টকিং পরিচালনা এবং কাস্টমার অর্ডার আপডেট করতে পারবেন।
            </p>
          </div>

          <div className="flex items-center gap-3 z-10 shrink-0">
            <button
              onClick={onAddProductClick}
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-5 py-3 rounded-2xl shadow-lg transition-all flex items-center gap-2 cursor-pointer hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              <span>+ নতুন প্রোডাক্ট যোগ করুন</span>
            </button>

            <button
              onClick={onExitAdminMode}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs px-4 py-3 rounded-2xl transition-colors flex items-center gap-2 cursor-pointer border border-slate-700"
              title="Exit Admin Mode"
            >
              <LogOut className="w-4 h-4 text-rose-400" />
              <span className="hidden sm:inline">লগআউট (Exit Admin)</span>
            </button>
          </div>
        </div>

        {/* Analytics Key Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500">মোট প্রোডাক্ট (Catalog)</p>
              <p className="text-2xl font-extrabold text-slate-900">{products.length} Items</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500">স্টকে আছে (In Stock)</p>
              <p className="text-2xl font-extrabold text-blue-900">{totalInStock} Items</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500">GI సర్টিফাইড (Heritage)</p>
              <p className="text-2xl font-extrabold text-amber-900">{totalGiCertified} Items</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500">কাস্টমার অর্ডার (Orders)</p>
              <p className="text-2xl font-extrabold text-rose-900">{orders.length} Active</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl border border-slate-200 p-2 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>প্রোডাক্ট ক্যাটালগ পরিচালনা ({products.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>কাস্টমার অর্ডার প্রসেসিং ({orders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'security'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>অ্যাডমিন নিরাপত্তা ও পিন পরিবর্তন</span>
            </button>
          </div>

          {activeTab === 'products' && (
            <button
              onClick={onAddProductClick}
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>+ যোগ করুন</span>
            </button>
          )}
        </div>

        {/* Tab 1: Product Inventory Table */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4 p-6">
            
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="প্রোডাক্ট বা জেলার নাম দিয়ে খুঁজুন..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-slate-900 bg-slate-50"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
                <span className="text-xs font-bold text-slate-500 shrink-0">ক্যাটাগরি:</span>
                {['All', 'Heritage GI', 'Fashion & Muslin', 'Organic Groceries & Tea', 'Electronics & Gadgets'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                      selectedCategory === cat 
                        ? 'bg-rose-100 text-rose-800 border border-rose-200' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-900 font-extrabold uppercase text-[11px] border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-4">প্রোডাক্ট</th>
                    <th className="py-3.5 px-4">ক্যাটাগরি ও জেলা</th>
                    <th className="py-3.5 px-4">মূল্য (Price)</th>
                    <th className="py-3.5 px-4">স্টক (Stock)</th>
                    <th className="py-3.5 px-4">ব্যাজ (Badges)</th>
                    <th className="py-3.5 px-4 text-right">অ্যাকশন (Actions)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={p.images[0]} 
                            alt={p.name} 
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0" 
                          />
                          <div>
                            <p className="font-bold text-slate-900 text-xs line-clamp-1">{p.name}</p>
                            {p.banglaName && (
                              <p className="text-[11px] text-slate-500 line-clamp-1">{p.banglaName}</p>
                            )}
                            <p className="text-[10px] text-slate-400 font-mono">ID: {p.id}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-bold text-slate-800">{p.category}</span>
                        <p className="text-[10px] text-emerald-700 font-semibold">📍 {p.district}</p>
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-bold text-emerald-800 text-sm">৳{p.price.toLocaleString()}</span>
                        {p.originalPrice && (
                          <span className="text-[11px] text-slate-400 line-through block">
                            ৳{p.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        {p.inStock ? (
                          <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                            In Stock ({p.stockCount})
                          </span>
                        ) : (
                          <span className="bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                            Out of Stock
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {p.isGiCertified && (
                            <span className="bg-amber-100 text-amber-900 border border-amber-300 font-extrabold text-[9px] px-1.5 py-0.5 rounded-md">
                              🏅 GI
                            </span>
                          )}
                          {p.isFlashSale && (
                            <span className="bg-rose-100 text-rose-800 border border-rose-300 font-extrabold text-[9px] px-1.5 py-0.5 rounded-md">
                              ⚡ Flash
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => onEditProductClick(p)}
                            className="p-2 text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                            title="Edit Product"
                          >
                            <Edit className="w-4 h-4" />
                          </button>

                          {confirmDeleteId === p.id ? (
                            <div className="flex items-center gap-1 bg-rose-50 border border-rose-200 p-1 rounded-lg">
                              <span className="text-[10px] text-rose-700 font-bold">মুছবেন?</span>
                              <button
                                onClick={() => {
                                  onDeleteProduct(p.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="bg-rose-600 text-white font-bold text-[10px] px-2 py-0.5 rounded cursor-pointer"
                              >
                                হ্যাঁ
                              </button>
                              <button
                                onClick={() => setConfirmDeleteId(null)}
                                className="bg-slate-200 text-slate-700 font-bold text-[10px] px-2 py-0.5 rounded cursor-pointer"
                              >
                                না
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmDeleteId(p.id)}
                              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              title="Delete Product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  <Package className="w-12 h-12 mx-auto text-slate-300 mb-2" />
                  <p className="font-bold">কোন প্রোডাক্ট পাওয়া যায়নি</p>
                  <p className="text-xs">অনুগ্রহ করে ভিন্ন সার্চ টার্ম ব্যবহার করুন বা নতুন প্রোডাক্ট যোগ করুন।</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Orders Processing */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-rose-600" />
              কাস্টমার অর্ডার স্ট্যাটাস ব্যবস্থাপনা (Manage Orders)
            </h3>

            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-slate-200 rounded-2xl p-5 bg-slate-50/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-extrabold text-slate-900 text-sm">
                        Order #{order.id}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                        order.status === 'out_for_delivery' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      তারিখ: {order.orderDate} | গ্রাহক: {order.shippingAddress.recipientName} ({order.shippingAddress.phone})
                    </p>
                    <p className="text-xs font-semibold text-slate-700">
                      আইটেম: {order.items.map(i => `${i.product.name} (x${i.quantity})`).join(', ')}
                    </p>
                    <p className="text-xs font-bold text-emerald-800">
                      মোট মূল্য: ৳{order.total.toLocaleString()} ({order.paymentMethod.toUpperCase()})
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-600">স্ট্যাটাস পরিবর্তন:</span>
                    <select
                      value={order.status}
                      onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as any)}
                      className="bg-white border border-slate-300 font-bold text-xs rounded-xl px-3 py-2 text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                    >
                      <option value="confirmed">Confirmed (কনফার্মড)</option>
                      <option value="packed">Packed (প্যাকেজিং)</option>
                      <option value="dispatched">Dispatched (কুরিয়ারে প্রেরিত)</option>
                      <option value="out_for_delivery">Out For Delivery (রাইডার ডেলিভারিতে)</option>
                      <option value="delivered">Delivered (সফলভাবে ডেলিভারড)</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Security & Passcode Change */}
        {activeTab === 'security' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm max-w-xl mx-auto space-y-5">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">অ্যাডমিন পাসকোড পরিবর্তন</h3>
                <p className="text-xs text-slate-500">নিরাপত্তার স্বার্থে অ্যাডমিন সিকিউরিটি পিন আপডেট করুন</p>
              </div>
            </div>

            <form onSubmit={handlePinChangeSubmit} className="space-y-4 text-xs font-bold text-slate-700">
              {pinChangeMsg && (
                <div className="p-3 rounded-xl bg-slate-100 font-bold text-xs text-slate-800">
                  {pinChangeMsg}
                </div>
              )}

              <div>
                <label className="block mb-1">বর্তমান পিন (Current Admin PIN)</label>
                <input
                  type="password"
                  required
                  value={currentPinInput}
                  onChange={(e) => setCurrentPinInput(e.target.value)}
                  placeholder="Enter current PIN"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 font-mono text-sm"
                />
              </div>

              <div>
                <label className="block mb-1">নতুন পিন (New Admin PIN)</label>
                <input
                  type="password"
                  required
                  value={newPinInput}
                  onChange={(e) => setNewPinInput(e.target.value)}
                  placeholder="Enter new 4+ digit PIN"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 font-mono text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-md transition-colors cursor-pointer text-xs"
              >
                পাসকোড আপডেট করুন (Save New Security PIN)
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
