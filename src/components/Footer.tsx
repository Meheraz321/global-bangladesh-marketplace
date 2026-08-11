import React from 'react';
import { ShieldCheck, Truck, Phone, Globe, Award, Heart, HelpCircle, Mail } from 'lucide-react';
import { ViewMode } from '../types';

interface FooterProps {
  onNavigate: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 text-xs border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        
        {/* Top Trust Features Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-10 border-b border-slate-800 text-center">
          <div className="space-y-2">
            <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
            <h4 className="font-bold text-white text-sm">100% Certified GI Goods</h4>
            <p className="text-[11px] text-slate-400">UNESCO intangible heritage authentication</p>
          </div>

          <div className="space-y-2">
            <Truck className="w-8 h-8 text-rose-500 mx-auto" />
            <h4 className="font-bold text-white text-sm">Pathao Express 24h Delivery</h4>
            <p className="text-[11px] text-slate-400">Doorstep delivery across 64 districts</p>
          </div>

          <div className="space-y-2">
            <Award className="w-8 h-8 text-amber-400 mx-auto" />
            <h4 className="font-bold text-white text-sm">bKash & Nagad Verified</h4>
            <p className="text-[11px] text-slate-400">Instant MFS mobile payment authorization</p>
          </div>

          <div className="space-y-2">
            <Globe className="w-8 h-8 text-indigo-400 mx-auto" />
            <h4 className="font-bold text-white text-sm">Global Diaspora Shipping</h4>
            <p className="text-[11px] text-slate-400">Express air shipment to 120+ countries</p>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-600 to-rose-600 flex items-center justify-center font-serif font-black text-white text-base">
                SB
              </div>
              <span className="font-serif font-black text-xl text-white">
                Sonar<span className="text-rose-600">Bangla</span> Marketplace
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Connecting heritage artisans from Sonargaon, Demra, Rajshahi & Sylhet with global lovers of authentic Bangladeshi craft and innovation.
            </p>
            <div className="flex items-center gap-3 pt-2 text-slate-400">
              <span className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-[10px] font-bold">
                Dhaka Hub: House 42, Road 11, Banani
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-amber-300">Heritage Categories</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white cursor-pointer">Dhakai Jamdani Saree</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white cursor-pointer">Rajshahi Mulberry Silk</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white cursor-pointer">Sreemangal Golden Tea</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white cursor-pointer">Sonargaon Nakshi Kantha</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white cursor-pointer">Rangpur Shataranji Rugs</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-amber-300">Marketplace Navigation</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><button onClick={() => onNavigate('home')} className="hover:text-white cursor-pointer">Marketplace Home</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white cursor-pointer">Collections Catalog</button></li>
              <li><button onClick={() => onNavigate('checkout')} className="hover:text-white cursor-pointer">Express Checkout</button></li>
              <li><button onClick={() => onNavigate('order-tracking')} className="hover:text-white cursor-pointer">Live Order Journey</button></li>
              <li><button onClick={() => onNavigate('login')} className="hover:text-white cursor-pointer">Seller Portal Sign In</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-amber-300">Customer Support</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><span>24/7 Helpline: +880 9612-888999</span></li>
              <li><span>Email: support@sonarbanglamarket.com</span></li>
              <li><span>Pathao Express Delivery Desk</span></li>
              <li><span>bKash & Nagad Refund Policy</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & MFS Logos */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© 2026 Global Bangladesh Marketplace (SonarBangla Market). All Rights Reserved.</p>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Certified Payment Gateway Partner: SSLCommerz • bKash • Nagad</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
