import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Phone, 
  MessageSquare, 
  ShieldCheck, 
  User, 
  Award, 
  HelpCircle, 
  PackageCheck, 
  Sparkles,
  ChevronRight,
  Send,
  X
} from 'lucide-react';
import { ViewMode, UserOrder } from '../types';
import { INITIAL_ORDER } from '../data/mockData';

interface OrderTrackingViewProps {
  order?: UserOrder;
  onNavigate: (view: ViewMode) => void;
}

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({
  order = INITIAL_ORDER,
  onNavigate
}) => {
  const [showChatDrawer, setShowChatDrawer] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'rider', text: 'Salam Sir! I am Kamal Hossain from Pathao Express. I am near Banani Road 11.', time: '12:32 PM' },
    { sender: 'user', text: 'Salam Kamal bhai! Please drop it at House 42, 3rd floor.', time: '12:33 PM' }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    setChatMessages(prev => [
      ...prev,
      { sender: 'user', text: inputMessage, time: '12:35 PM' }
    ]);
    setInputMessage('');

    // Simulated Rider Response
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        { sender: 'rider', text: 'InshaAllah, reaching your gate in 5 minutes!', time: '12:36 PM' }
      ]);
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-slate-50">
      
      {/* Active Order Header Card */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                ACTIVE EXPRESS DELIVERY
              </span>
              <span className="text-xs text-slate-400 font-mono">Order #{order.id}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-black text-white">
              Estimated Arrival: <span className="text-amber-300 font-sans">12:45 PM (14 mins)</span>
            </h1>

            <p className="text-xs text-slate-300 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>Delivering to: <strong>{order.shippingAddress.addressDetails}</strong></span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowChatDrawer(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-amber-300" />
              <span>Chat with Rider ({order.courierRider?.name})</span>
            </button>

            <a
              href={`tel:${order.courierRider?.phone}`}
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Call Rider</span>
            </a>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Map & Timeline (Col 8) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* INTERACTIVE ROUTE MAP VISUALIZER */}
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs relative">
            
            {/* Map Header Overlay */}
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold">
                <Truck className="w-4 h-4 text-emerald-400 animate-bounce" />
                <span>Live Route Tracking • Tejgaon Hub → Banani Block C</span>
              </div>
              <span className="text-[10px] bg-emerald-800 text-white px-2 py-0.5 rounded-full font-bold">
                GPS Active
              </span>
            </div>

            {/* Simulated Live Interactive Map Canvas */}
            <div className="relative h-80 sm:h-96 bg-slate-900 overflow-hidden flex items-center justify-center">
              
              {/* Map Graphic SVG Background */}
              <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#334155" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>

              {/* Animated Delivery Route Polyline */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Route Path line */}
                <path 
                  d="M 80 280 C 180 260, 240 180, 360 140 C 440 110, 520 120, 680 80" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="6" 
                  strokeDasharray="8 6" 
                  className="animate-pulse"
                />

                {/* Origin Pin (Tejgaon Hub) */}
                <g transform="translate(80, 280)">
                  <circle r="12" fill="#0284c7" opacity="0.4" className="animate-ping" />
                  <circle r="8" fill="#0284c7" />
                  <text x="15" y="5" fill="#ffffff" fontSize="11" fontWeight="bold">Tejgaon Hub</text>
                </g>

                {/* Live Rider Marker (Kamal Hossain) */}
                <g transform="translate(360, 140)">
                  <circle r="20" fill="#e11d48" opacity="0.3" className="animate-ping" />
                  <circle r="14" fill="#e11d48" stroke="#ffffff" strokeWidth="3" />
                  <text x="-8" y="5" fill="#ffffff" fontSize="12">🚴</text>
                  <text x="-40" y="-20" fill="#facc15" fontSize="11" fontWeight="extrabold">Rider Kamal (14m away)</text>
                </g>

                {/* Destination Pin (Banani House) */}
                <g transform="translate(680, 80)">
                  <circle r="12" fill="#10b981" opacity="0.4" className="animate-ping" />
                  <circle r="8" fill="#10b981" />
                  <text x="-80" y="25" fill="#ffffff" fontSize="11" fontWeight="bold">Banani - House 42</text>
                </g>
              </svg>

              {/* Map Floating Status Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md text-white p-3 rounded-2xl border border-slate-700 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img 
                    src={order.courierRider?.photo} 
                    alt="Rider"
                    className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500"
                  />
                  <div>
                    <p className="font-bold text-white">{order.courierRider?.name}</p>
                    <p className="text-[11px] text-amber-300">★ {order.courierRider?.rating} ({order.courierRider?.deliveriesCount} Deliveries) • Pathao Rider</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                    Speed: 38 km/h
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">{order.courierRider?.vehicleNumber}</p>
                </div>
              </div>

            </div>
          </div>

          {/* TIMELINE PROGRESS STEPS */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="font-serif font-black text-lg text-slate-900">Order Delivery Journey</h2>

            <div className="space-y-6 relative pl-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-emerald-600">
              
              {/* Step 1 */}
              <div className="relative space-y-0.5">
                <div className="absolute -left-6 top-0 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">✓</div>
                <p className="font-bold text-xs text-slate-900">Order Placed & Confirmed</p>
                <p className="text-[11px] text-slate-500">Feb 25, 2026, 09:15 AM • Payment Verified via bKash</p>
              </div>

              {/* Step 2 */}
              <div className="relative space-y-0.5">
                <div className="absolute -left-6 top-0 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">✓</div>
                <p className="font-bold text-xs text-slate-900">Quality Checked & Packed</p>
                <p className="text-[11px] text-slate-500">Feb 25, 2026, 10:30 AM • Sealed with UNESCO GI Authenticity Seal</p>
              </div>

              {/* Step 3 */}
              <div className="relative space-y-0.5">
                <div className="absolute -left-6 top-0 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">✓</div>
                <p className="font-bold text-xs text-slate-900">Dispatched from Tejgaon Hub</p>
                <p className="text-[11px] text-slate-500">Feb 25, 2026, 11:45 AM • Handed over to Pathao Express</p>
              </div>

              {/* Step 4 */}
              <div className="relative space-y-0.5">
                <div className="absolute -left-6 top-0 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] font-bold animate-pulse">🚴</div>
                <p className="font-bold text-xs text-rose-600">Out for Delivery (In Transit)</p>
                <p className="text-[11px] text-slate-500">Feb 25, 2026, 12:15 PM • Rider Kamal Hossain is 14 minutes away</p>
              </div>

              {/* Step 5 */}
              <div className="relative space-y-0.5">
                <div className="absolute -left-6 top-0 w-5 h-5 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center text-[10px] font-bold">5</div>
                <p className="font-bold text-xs text-slate-400">Delivered</p>
                <p className="text-[11px] text-slate-400">Estimated Today, 12:45 PM</p>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Order Items & Concierge Info (Col 4) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Order Summary Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="font-serif font-black text-lg text-slate-900 border-b border-slate-100 pb-3">
              Order Items ({order.items.length})
            </h2>

            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.product.id} className="flex gap-3 items-center">
                  <img src={item.product.images[0]} alt="product" className="w-14 h-14 object-cover rounded-xl border border-slate-200 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-xs text-slate-900 truncate">{item.product.name}</p>
                    <p className="text-[11px] text-slate-500">Qty: {item.quantity}</p>
                    <span className="font-black text-xs text-emerald-800 font-serif">৳{(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-1 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Payment Method</span>
                <span className="font-bold text-slate-900 uppercase">{order.paymentMethod} Merchant Pay</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping Fee</span>
                <span className="font-bold text-emerald-700">৳{order.shippingCost}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200 font-serif">
                <span>Total Paid</span>
                <span className="text-emerald-800">৳{order.total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Need Assistance Card */}
          <div className="bg-emerald-900 text-white p-6 rounded-3xl shadow-md space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-xs">
              <HelpCircle className="w-4 h-4" />
              <span>Global Bangladesh Concierge</span>
            </div>
            <h3 className="font-serif font-black text-lg">Need help with your parcel?</h3>
            <p className="text-xs text-slate-300">
              Our 24/7 Dhaka support center is standing by to resolve any questions regarding your delivery or GI certification document.
            </p>
            <button
              onClick={() => setShowChatDrawer(true)}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 rounded-xl text-xs cursor-pointer"
            >
              Open Live Concierge Chat
            </button>
          </div>

        </div>

      </div>

      {/* RIDER LIVE CHAT DRAWER */}
      {showChatDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right">
            
            {/* Header */}
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={order.courierRider?.photo} alt="rider" className="w-9 h-9 rounded-full object-cover border-2 border-emerald-500" />
                <div>
                  <h3 className="font-bold text-sm text-white">{order.courierRider?.name}</h3>
                  <p className="text-[10px] text-emerald-400 font-bold">Pathao Express Rider • Active</p>
                </div>
              </div>
              <button onClick={() => setShowChatDrawer(false)} className="p-1 text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message History */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`p-3 rounded-2xl max-w-[80%] text-xs font-medium shadow-xs ${
                    msg.sender === 'user' ? 'bg-emerald-800 text-white rounded-br-none' : 'bg-white border border-slate-200 text-slate-900 rounded-bl-none'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-slate-400 mt-0.5">{msg.time}</span>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-200 flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type a message to Kamal bhai..."
                className="flex-1 bg-slate-100 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-hidden focus:border-emerald-700"
              />
              <button
                type="submit"
                className="bg-emerald-800 hover:bg-emerald-900 text-white p-2.5 rounded-xl cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
