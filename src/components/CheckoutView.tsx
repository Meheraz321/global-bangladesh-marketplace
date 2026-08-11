import React, { useState } from 'react';
import { 
  CheckCircle, 
  MapPin, 
  Truck, 
  Plus, 
  Tag, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  X, 
  Building2, 
  Phone, 
  User,
  ShoppingBag
} from 'lucide-react';
import { CartItem, ViewMode, Address, ShippingMethod } from '../types';
import { MOCK_ADDRESSES, SHIPPING_METHODS } from '../data/mockData';

interface CheckoutViewProps {
  cartItems: CartItem[];
  onNavigate: (view: ViewMode) => void;
  onUpdateCartQuantity: (productId: string, qty: number) => void;
  onRemoveCartItem: (productId: string) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cartItems,
  onNavigate,
  onUpdateCartQuantity,
  onRemoveCartItem
}) => {
  const [addresses, setAddresses] = useState<Address[]>(MOCK_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(MOCK_ADDRESSES[0].id);
  const [selectedShippingId, setSelectedShippingId] = useState<string>(SHIPPING_METHODS[0].id);
  const [promoCode, setPromoCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  // Add Address Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('Home');
  const [newName, setNewName] = useState('Tanvir Hossain');
  const [newPhone, setNewPhone] = useState('+880 1712-345678');
  const [newDistrict, setNewDistrict] = useState('Dhaka');
  const [newDetails, setNewDetails] = useState('');

  const selectedShipping = SHIPPING_METHODS.find(s => s.id === selectedShippingId) || SHIPPING_METHODS[0];

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = selectedShipping.cost;
  const grandTotal = Math.max(0, subtotal + shippingCost - discountAmount);
  const rewardPoints = Math.floor(grandTotal / 100);

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'EKUSHEY500' || promoCode.toUpperCase() === 'SB500') {
      setDiscountAmount(500);
      setPromoMessage('✓ EKUSHEY500 applied! Saved ৳500');
    } else if (promoCode.trim() !== '') {
      setDiscountAmount(200);
      setPromoMessage('✓ Promo code applied! Saved ৳200');
    }
  };

  const handleAddNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    const newAddr: Address = {
      id: `addr-${Date.now()}`,
      title: newTitle,
      recipientName: newName,
      phone: newPhone,
      district: newDistrict,
      upazila: 'Sadar',
      addressDetails: newDetails || 'House 12, Road 4, Sector 7',
      isDefault: false
    };
    setAddresses([...addresses, newAddr]);
    setSelectedAddressId(newAddr.id);
    setShowAddModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-slate-50">
      
      {/* 1. Checkout Progress Steps Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div className="max-w-3xl mx-auto flex items-center justify-between relative">
          
          <div className="flex flex-col items-center gap-1 z-10">
            <div className="w-9 h-9 rounded-full bg-emerald-800 text-white font-bold flex items-center justify-center text-xs shadow-md">
              <CheckCircle className="w-5 h-5 text-amber-300" />
            </div>
            <span className="text-xs font-bold text-slate-900">1. Shipping</span>
          </div>

          <div className="flex-1 h-0.5 bg-emerald-700 mx-2" />

          <div className="flex flex-col items-center gap-1 z-10">
            <div className="w-9 h-9 rounded-full bg-emerald-800 text-white font-bold flex items-center justify-center text-xs shadow-md">
              2
            </div>
            <span className="text-xs font-bold text-slate-900">2. Delivery Method</span>
          </div>

          <div className="flex-1 h-0.5 bg-slate-200 mx-2" />

          <div className="flex flex-col items-center gap-1 z-10">
            <div className="w-9 h-9 rounded-full bg-slate-200 text-slate-600 font-bold flex items-center justify-center text-xs">
              3
            </div>
            <span className="text-xs font-bold text-slate-400">3. bKash / Payment</span>
          </div>

        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Shipping & Delivery Selection (Col 8) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* STEP 1: Saved Shipping Addresses */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-800" />
                <h2 className="font-serif font-black text-lg text-slate-900">Select Shipping Address</h2>
              </div>

              <button
                onClick={() => setShowAddModal(true)}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold px-3.5 py-2 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Address</span>
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  onClick={() => setSelectedAddressId(addr.id)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-2 relative ${
                    selectedAddressId === addr.id 
                      ? 'border-emerald-700 bg-emerald-50/50 shadow-xs' 
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-500" />
                      {addr.title}
                    </span>
                    {selectedAddressId === addr.id && (
                      <CheckCircle className="w-4 h-4 text-emerald-700" />
                    )}
                  </div>

                  <p className="text-xs font-bold text-slate-800">{addr.recipientName}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{addr.addressDetails}</p>
                  <p className="text-[11px] text-slate-500 font-mono font-medium">{addr.phone}</p>
                </div>
              ))}
            </div>
          </div>

          {/* STEP 2: Delivery Courier Method */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-rose-600" />
              <h2 className="font-serif font-black text-lg text-slate-900">Courier Delivery Speed</h2>
            </div>

            <div className="space-y-3">
              {SHIPPING_METHODS.map((method) => (
                <div
                  key={method.id}
                  onClick={() => setSelectedShippingId(method.id)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                    selectedShippingId === method.id 
                      ? 'border-emerald-700 bg-emerald-50/50 shadow-xs' 
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{method.logo}</span>
                    <div>
                      <p className="font-bold text-xs text-slate-900">{method.name}</p>
                      <p className="text-xs text-slate-500">{method.deliveryTime}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-black text-sm text-emerald-800 font-serif">
                      {method.cost === 0 ? 'FREE' : `৳${method.cost}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* STEP 3: Order Items Review List */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="font-serif font-black text-lg text-slate-900">Review Items in Order ({cartItems.length})</h2>

            <div className="divide-y divide-slate-100">
              {cartItems.map((item) => (
                <div key={item.product.id} className="py-3 flex items-center gap-4">
                  <img 
                    src={item.product.images[0]} 
                    alt={item.product.name} 
                    className="w-16 h-16 object-cover rounded-xl border border-slate-200"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-xs text-slate-900 truncate">{item.product.name}</p>
                    <p className="text-[11px] text-slate-500">
                      Qty: {item.quantity} {item.selectedColor ? `• ${item.selectedColor}` : ''}
                    </p>
                  </div>
                  <span className="font-black text-xs text-emerald-800 font-serif">
                    ৳{(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Order Summary Card (Col 4) */}
        <div className="lg:col-span-4 space-y-4 sticky top-24">
          
          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl space-y-5 border border-slate-800">
            <h2 className="font-serif font-black text-lg text-white border-b border-slate-800 pb-3">
              Order Summary
            </h2>

            {/* Voucher Code */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-300">Voucher / Promo Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="e.g. EKUSHEY500"
                  className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white uppercase focus:outline-hidden focus:border-amber-400 flex-1"
                />
                <button
                  onClick={handleApplyPromo}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoMessage && (
                <p className="text-[11px] text-amber-300 font-bold">{promoMessage}</p>
              )}
            </div>

            {/* Subtotal Calculations */}
            <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <div className="flex justify-between">
                <span>Subtotal ({cartItems.reduce((a, c) => a + c.quantity, 0)} Items)</span>
                <span className="font-bold text-white">৳{subtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between">
                <span>Courier Delivery ({selectedShipping.name})</span>
                <span className="font-bold text-white">
                  {shippingCost === 0 ? 'FREE' : `৳${shippingCost}`}
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-amber-300 font-bold">
                  <span>Promo Discount</span>
                  <span>-৳{discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-base font-black text-white pt-3 border-t border-slate-800 text-amber-300 font-serif">
                <span>Total Payable</span>
                <span>৳{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Sovereign Points */}
            <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700/60 flex items-center gap-2 text-xs text-amber-300">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>You earn <strong>+{rewardPoints} Sovereign Points</strong> with this order!</span>
            </div>

            {/* Continue to Payment CTA */}
            <button
              onClick={() => onNavigate('payment')}
              className="w-full bg-gradient-to-r from-emerald-600 via-emerald-700 to-rose-600 hover:opacity-95 text-white font-black py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
            >
              <span>Proceed to bKash / Payment</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Encrypted & Verified Merchant Gateway</span>
            </div>
          </div>

        </div>

      </div>

      {/* Add New Address Modal Dialog */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl border border-slate-200 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-serif font-black text-lg text-slate-900">Add Delivery Address</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-800 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddNewAddress} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700">Label (e.g., Home / Office)</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full mt-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-emerald-700"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700">Recipient Full Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full mt-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-emerald-700"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700">Mobile Phone (+880)</label>
                <input
                  type="text"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full mt-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-emerald-700"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700">District / Division</label>
                <select
                  value={newDistrict}
                  onChange={(e) => setNewDistrict(e.target.value)}
                  className="w-full mt-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-emerald-700 font-bold"
                >
                  <option value="Dhaka">Dhaka</option>
                  <option value="Chattogram">Chattogram</option>
                  <option value="Sylhet">Sylhet</option>
                  <option value="Rajshahi">Rajshahi</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700">Full House / Road / Area Details</label>
                <textarea
                  value={newDetails}
                  onChange={(e) => setNewDetails(e.target.value)}
                  placeholder="House #, Road #, Block/Sector..."
                  className="w-full mt-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-emerald-700"
                  rows={3}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 rounded-xl cursor-pointer"
              >
                Save & Select Address
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
