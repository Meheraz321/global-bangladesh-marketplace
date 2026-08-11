import React, { useState } from 'react';
import { 
  CreditCard, 
  Smartphone, 
  ShieldCheck, 
  CheckCircle2, 
  Lock, 
  ArrowRight, 
  Sparkles,
  HelpCircle,
  Truck
} from 'lucide-react';
import { ViewMode, PaymentType, CartItem } from '../types';
import { BkashModal } from './BkashModal';
import { NagadModal } from './NagadModal';

interface PaymentViewProps {
  cartItems: CartItem[];
  onNavigate: (view: ViewMode) => void;
  onPaymentComplete: () => void;
}

export const PaymentView: React.FC<PaymentViewProps> = ({
  cartItems,
  onNavigate,
  onPaymentComplete
}) => {
  const [paymentType, setPaymentType] = useState<PaymentType>('bkash');
  const [showBkashModal, setShowBkashModal] = useState(false);
  const [showNagadModal, setShowNagadModal] = useState(false);

  // Card details state
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardHolder, setCardHolder] = useState('TANVIR HOSSAIN');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('888');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = subtotal >= 2000 ? 0 : 60;
  const totalAmount = subtotal + shippingCost;

  const handlePayButtonClick = () => {
    if (paymentType === 'bkash') {
      setShowBkashModal(true);
    } else if (paymentType === 'nagad') {
      setShowNagadModal(true);
    } else {
      // For Card or COD
      onPaymentComplete();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-slate-50">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">Step 3 of 3</span>
          <h1 className="text-2xl font-serif font-black text-slate-900">
            Select Payment Method
          </h1>
          <p className="text-xs text-slate-500">Fast, instant & encrypted MFS mobile payments or credit/debit card.</p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-2 rounded-2xl text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>SSLCommerz 256-Bit Encrypted</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Payment Options (Col 8) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* MFS MOBILE WALLETS GRID */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="font-serif font-black text-lg text-slate-900 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-rose-600" />
              <span>Mobile Financial Services (MFS)</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              
              {/* bKash Button */}
              <div
                onClick={() => setPaymentType('bkash')}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                  paymentType === 'bkash'
                    ? 'border-[#e2136e] bg-pink-50/60 shadow-md ring-2 ring-pink-100'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 bg-[#e2136e] text-white font-black text-lg rounded-xl flex items-center justify-center shadow-xs">
                    bK
                  </div>
                  {paymentType === 'bkash' && (
                    <CheckCircle2 className="w-5 h-5 text-[#e2136e]" />
                  )}
                </div>
                <p className="font-bold text-sm text-slate-900">bKash Mobile Wallet</p>
                <p className="text-[11px] text-slate-500">Fastest 1-tap PIN authorization</p>
                <span className="mt-2 inline-block text-[10px] bg-pink-100 text-[#e2136e] font-extrabold px-2 py-0.5 rounded-md">
                  Recommended MFS
                </span>
              </div>

              {/* Nagad Button */}
              <div
                onClick={() => setPaymentType('nagad')}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                  paymentType === 'nagad'
                    ? 'border-[#f7931e] bg-orange-50/60 shadow-md ring-2 ring-orange-100'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#f7931e] to-[#ec1c24] text-white font-black text-lg rounded-xl flex items-center justify-center shadow-xs">
                    NG
                  </div>
                  {paymentType === 'nagad' && (
                    <CheckCircle2 className="w-5 h-5 text-[#f7931e]" />
                  )}
                </div>
                <p className="font-bold text-sm text-slate-900">Nagad Payment</p>
                <p className="text-[11px] text-slate-500">Postal Department Gateway</p>
              </div>

              {/* Rocket */}
              <div
                onClick={() => setPaymentType('rocket')}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                  paymentType === 'rocket'
                    ? 'border-indigo-600 bg-indigo-50/60 shadow-md'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 bg-indigo-800 text-white font-black text-base rounded-xl flex items-center justify-center shadow-xs">
                    DBBL
                  </div>
                  {paymentType === 'rocket' && (
                    <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                  )}
                </div>
                <p className="font-bold text-sm text-slate-900">Dutch-Bangla Rocket</p>
                <p className="text-[11px] text-slate-500">DBBL Mobile Banking</p>
              </div>

              {/* Upay */}
              <div
                onClick={() => setPaymentType('upay')}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                  paymentType === 'upay'
                    ? 'border-emerald-600 bg-emerald-50/60 shadow-md'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 bg-emerald-700 text-white font-black text-base rounded-xl flex items-center justify-center shadow-xs">
                    UCB
                  </div>
                  {paymentType === 'upay' && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  )}
                </div>
                <p className="font-bold text-sm text-slate-900">Upay Digital Wallet</p>
                <p className="text-[11px] text-slate-500">UCB Mobile Payment</p>
              </div>

            </div>
          </div>

          {/* DEBIT / CREDIT CARD FORM */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif font-black text-lg text-slate-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-slate-800" />
                <span>Debit or Credit Card</span>
              </h2>

              <div className="flex gap-1.5 opacity-80 text-[10px] font-bold">
                <span className="bg-slate-100 px-2 py-1 rounded-md text-slate-700 border border-slate-200">VISA</span>
                <span className="bg-slate-100 px-2 py-1 rounded-md text-slate-700 border border-slate-200">Mastercard</span>
                <span className="bg-slate-100 px-2 py-1 rounded-md text-slate-700 border border-slate-200">AMEX</span>
              </div>
            </div>

            <div 
              onClick={() => setPaymentType('card')}
              className={`p-4 rounded-2xl border-2 transition-all space-y-3 ${
                paymentType === 'card' ? 'border-slate-900 bg-slate-50/50' : 'border-slate-200 opacity-80'
              }`}
            >
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="sm:col-span-2">
                  <label className="font-bold text-slate-700 block mb-1">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-hidden"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-bold text-slate-700 block mb-1">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-slate-900 font-mono focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Expiration MM/YY</label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-slate-900 font-mono focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Security Code (CVV)</label>
                  <input
                    type="text"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-slate-900 font-mono focus:outline-hidden"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* CASH ON DELIVERY (COD) */}
          <div 
            onClick={() => setPaymentType('cod')}
            className={`bg-white p-6 rounded-3xl border-2 transition-all cursor-pointer flex items-center justify-between ${
              paymentType === 'cod' ? 'border-emerald-700 bg-emerald-50/40 shadow-xs' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <Truck className="w-6 h-6 text-emerald-800" />
              <div>
                <p className="font-bold text-sm text-slate-900">Cash on Delivery (COD)</p>
                <p className="text-xs text-slate-500">Pay cash upon Pathao Express home delivery verification</p>
              </div>
            </div>

            {paymentType === 'cod' && (
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: Summary & Payment Trigger (Col 4) */}
        <div className="lg:col-span-4 space-y-4">
          
          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl space-y-5 border border-slate-800">
            <h2 className="font-serif font-black text-lg text-white border-b border-slate-800 pb-3">
              Payment Summary
            </h2>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-white">৳{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Pathao Delivery</span>
                <span className="font-bold text-white">{shippingCost === 0 ? 'FREE' : `৳${shippingCost}`}</span>
              </div>
              <div className="flex justify-between text-base font-black text-amber-300 font-serif pt-3 border-t border-slate-800">
                <span>Total Amount</span>
                <span>৳{totalAmount.toLocaleString()}</span>
              </div>
            </div>

            {/* ACTION BUTTON */}
            <button
              onClick={handlePayButtonClick}
              className={`w-full font-black py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer text-sm uppercase tracking-wider ${
                paymentType === 'bkash' 
                  ? 'bg-[#e2136e] hover:bg-pink-700 text-white' 
                  : paymentType === 'nagad'
                  ? 'bg-gradient-to-r from-[#f7931e] to-[#ec1c24] text-white'
                  : 'bg-emerald-700 hover:bg-emerald-800 text-white'
              }`}
            >
              <span>Pay ৳{totalAmount.toLocaleString()} via {paymentType.toUpperCase()}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* TRUST BADGES */}
            <div className="space-y-2 pt-2 border-t border-slate-800 text-[10px] text-slate-400">
              <div className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>SSLCommerz 256-bit PCI-DSS Level 1 Encryption</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>100% Money-Back Buyer Protection Guarantee</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* MODALS */}
      <BkashModal 
        isOpen={showBkashModal} 
        onClose={() => setShowBkashModal(false)}
        amount={totalAmount}
        invoiceNumber="SB-88291"
        onPaymentSuccess={() => {
          setShowBkashModal(false);
          onPaymentComplete();
        }}
      />

      <NagadModal 
        isOpen={showNagadModal}
        onClose={() => setShowNagadModal(false)}
        amount={totalAmount}
        invoiceNumber="SB-88291"
        onPaymentSuccess={() => {
          setShowNagadModal(false);
          onPaymentComplete();
        }}
      />

    </div>
  );
};
