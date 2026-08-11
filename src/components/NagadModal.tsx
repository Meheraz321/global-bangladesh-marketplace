import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, ArrowRight, Smartphone } from 'lucide-react';

interface NagadModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  invoiceNumber: string;
  onPaymentSuccess: () => void;
}

export const NagadModal: React.FC<NagadModalProps> = ({
  isOpen,
  onClose,
  amount,
  invoiceNumber,
  onPaymentSuccess
}) => {
  const [step, setStep] = useState<'account' | 'otp' | 'pin' | 'success'>('account');
  const [accountNumber, setAccountNumber] = useState('01819987654');
  const [otpCode, setOtpCode] = useState('654321');
  const [pinCode, setPinCode] = useState('54321');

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
      <div className="bg-white rounded-3xl overflow-hidden max-w-sm w-full shadow-2xl border border-orange-200 animate-in zoom-in-95">
        
        {/* Nagad Header Banner (Orange to Red Gradient) */}
        <div className="bg-gradient-to-r from-[#f7931e] to-[#ec1c24] text-white p-5 space-y-3 relative">
          <button 
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 bg-black/20 hover:bg-black/30 text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center text-[#f7931e] font-black text-lg shadow-xs">
              NG
            </div>
            <div>
              <h3 className="font-bold text-sm leading-none text-white">Nagad Payment</h3>
              <p className="text-[10px] text-orange-100 font-medium mt-0.5">Postal Department MFS</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 flex justify-between items-center text-xs">
            <div>
              <p className="text-[10px] text-orange-100 uppercase">Merchant</p>
              <p className="font-bold text-white">Global Bangladesh Marketplace</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-orange-100 uppercase">Invoice</p>
              <p className="font-mono font-bold text-amber-300">{invoiceNumber}</p>
            </div>
          </div>

          <div className="text-center pt-1">
            <span className="text-[10px] text-orange-100 uppercase tracking-widest block">Amount to Pay</span>
            <span className="text-2xl font-black text-amber-300 font-serif">৳{amount.toLocaleString()}.00</span>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5 bg-orange-50/30">
          {step === 'account' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-[#f7931e]" />
                  <span>Your Nagad Account Number</span>
                </label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full bg-white border border-orange-300 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#f7931e]"
                />
              </div>

              <button
                onClick={handleProceed}
                className="w-full bg-gradient-to-r from-[#f7931e] to-[#ec1c24] text-white font-black py-3.5 rounded-xl shadow-lg transition-all cursor-pointer text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Proceed to Nagad OTP</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 'otp' && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <p className="text-xs font-bold text-slate-800">Verify Nagad Verification Code</p>
                <p className="text-[11px] text-slate-500">Sent to {accountNumber}</p>
              </div>

              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                maxLength={6}
                className="w-full bg-white border border-orange-300 rounded-xl px-4 py-3 text-center text-lg font-mono font-bold tracking-widest text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#f7931e]"
              />

              <button
                onClick={handleProceed}
                className="w-full bg-gradient-to-r from-[#f7931e] to-[#ec1c24] text-white font-black py-3.5 rounded-xl shadow-lg cursor-pointer text-xs uppercase"
              >
                Submit Code
              </button>
            </div>
          )}

          {step === 'pin' && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <p className="text-xs font-bold text-slate-800">Enter Nagad PIN</p>
                <p className="text-[11px] text-slate-500">Authorized 4-digit or 5-digit PIN</p>
              </div>

              <input
                type="password"
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value)}
                maxLength={5}
                className="w-full bg-white border border-orange-300 rounded-xl px-4 py-3 text-center text-lg font-mono font-bold text-slate-900 focus:outline-hidden"
              />

              <button
                onClick={handleProceed}
                className="w-full bg-gradient-to-r from-[#f7931e] to-[#ec1c24] text-white font-black py-3.5 rounded-xl shadow-lg cursor-pointer text-xs uppercase"
              >
                Confirm Payment
              </button>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-6 space-y-3">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif font-black text-lg text-slate-900">Nagad Payment Successful!</h4>
              <p className="text-xs text-slate-600">TrxID: <span className="font-mono font-bold text-slate-900">NG7720194</span></p>
              <p className="text-[11px] text-emerald-700 font-bold">Redirecting to Order Journey...</p>
            </div>
          )}
        </div>

        <div className="p-3 bg-orange-100/50 border-t border-orange-200 text-center text-[10px] text-slate-500">
          <span>Protected by Bangladesh Postal Department Gateway Protocol</span>
        </div>

      </div>
    </div>
  );
};
