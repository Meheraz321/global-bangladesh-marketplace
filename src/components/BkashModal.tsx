import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock, Smartphone, Key, ArrowRight } from 'lucide-react';
import { ViewMode } from '../types';

interface BkashModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  invoiceNumber: string;
  onPaymentSuccess: () => void;
}

export const BkashModal: React.FC<BkashModalProps> = ({
  isOpen,
  onClose,
  amount,
  invoiceNumber,
  onPaymentSuccess
}) => {
  const [step, setStep] = useState<'account' | 'otp' | 'pin' | 'success'>('account');
  const [accountNumber, setAccountNumber] = useState('01712345678');
  const [otpCode, setOtpCode] = useState('123456');
  const [pinCode, setPinCode] = useState('12345');
  const [agreeTerms, setAgreeTerms] = useState(true);

  if (!isOpen) return null;

  const handleProceed = () => {
    if (step === 'account') setStep('otp');
    else if (step === 'otp') setStep('pin');
    else if (step === 'pin') {
      setStep('success');
      setTimeout(() => {
        onPaymentSuccess();
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl overflow-hidden max-w-sm w-full shadow-2xl border border-pink-200 animate-in zoom-in-95">
        
        {/* bKash Header Banner */}
        <div className="bg-[#e2136e] text-white p-5 space-y-3 relative">
          <button 
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 bg-black/20 hover:bg-black/30 text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center text-[#e2136e] font-black text-lg shadow-xs">
                bK
              </div>
              <div>
                <h3 className="font-bold text-sm leading-none text-white">bKash Payment</h3>
                <p className="text-[10px] text-pink-100 font-medium mt-0.5">Merchant Pay Gateway</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 flex justify-between items-center text-xs">
            <div>
              <p className="text-[10px] text-pink-100 uppercase">Merchant Name</p>
              <p className="font-bold text-white">Global Bangladesh Marketplace</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-pink-100 uppercase">Invoice #</p>
              <p className="font-mono font-bold text-amber-300">{invoiceNumber}</p>
            </div>
          </div>

          <div className="text-center pt-1">
            <span className="text-[10px] text-pink-100 uppercase tracking-widest block">Total Amount</span>
            <span className="text-2xl font-black text-amber-300 font-serif">৳{amount.toLocaleString()}.00</span>
          </div>
        </div>

        {/* Form Body Steps */}
        <div className="p-6 space-y-5 bg-pink-50/30">
          
          {step === 'account' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-[#e2136e]" />
                  <span>Your bKash Account Number</span>
                </label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="e.g. 01712345678"
                  className="w-full bg-white border border-pink-300 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#e2136e]"
                />
              </div>

              <label className="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 accent-[#e2136e]"
                />
                <span>By clicking Proceed, you agree to the Terms & Conditions of bKash merchant integration.</span>
              </label>

              <button
                disabled={!agreeTerms || !accountNumber}
                onClick={handleProceed}
                className="w-full bg-[#e2136e] hover:bg-pink-700 text-white font-black py-3.5 rounded-xl shadow-lg transition-all cursor-pointer text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Proceed</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 'otp' && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <p className="text-xs font-bold text-slate-800">Verify OTP Code</p>
                <p className="text-[11px] text-slate-500">Enter the 6-digit verification code sent to {accountNumber}</p>
              </div>

              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                maxLength={6}
                className="w-full bg-white border border-pink-300 rounded-xl px-4 py-3 text-center text-lg font-mono font-bold tracking-widest text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#e2136e]"
              />

              <button
                onClick={handleProceed}
                className="w-full bg-[#e2136e] hover:bg-pink-700 text-white font-black py-3.5 rounded-xl shadow-lg transition-all cursor-pointer text-xs uppercase tracking-wider"
              >
                Confirm OTP
              </button>
            </div>
          )}

          {step === 'pin' && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <p className="text-xs font-bold text-slate-800">Enter bKash PIN</p>
                <p className="text-[11px] text-slate-500">Enter your 5-digit bKash PIN to authorize payment</p>
              </div>

              <input
                type="password"
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value)}
                maxLength={5}
                className="w-full bg-white border border-pink-300 rounded-xl px-4 py-3 text-center text-lg font-mono font-bold tracking-widest text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#e2136e]"
              />

              <button
                onClick={handleProceed}
                className="w-full bg-[#e2136e] hover:bg-pink-700 text-white font-black py-3.5 rounded-xl shadow-lg transition-all cursor-pointer text-xs uppercase tracking-wider"
              >
                Confirm Payment
              </button>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-6 space-y-3 animate-in zoom-in-95">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif font-black text-lg text-slate-900">Payment Successful!</h4>
              <p className="text-xs text-slate-600">TrxID: <span className="font-mono font-bold text-slate-900">BK9X281042</span></p>
              <p className="text-[11px] text-emerald-700 font-bold">Redirecting to Live Order Tracking...</p>
            </div>
          )}

        </div>

        {/* Gateway Footer */}
        <div className="p-3 bg-pink-100/50 border-t border-pink-200 text-center text-[10px] text-slate-500 flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#e2136e]" />
          <span>Secured by bKash Direct Merchant Protocol • 256-bit SSL</span>
        </div>

      </div>
    </div>
  );
};
