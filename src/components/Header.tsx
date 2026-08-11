import React, { useState } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Truck, 
  User, 
  Menu, 
  X, 
  Sparkles, 
  Phone, 
  Globe, 
  ChevronDown, 
  ShieldCheck, 
  Mic,
  Zap,
  Award,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { ViewMode, CartItem, Category } from '../types';

interface HeaderProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenAiAssistant: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: Category;
  onCategorySelect: (cat: Category) => void;
  isLoggedIn: boolean;
  currentUser?: any;
  onSignOut?: () => void;
  onOpenAuth: () => void;
  isAdminActive?: boolean;
  onOpenAdminPasscode?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  cartItems,
  onOpenCart,
  onOpenAiAssistant,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
  isLoggedIn,
  currentUser,
  onSignOut,
  onOpenAuth,
  isAdminActive = false,
  onOpenAdminPasscode
}) => {
  const [currency, setCurrency] = useState<'BDT' | 'USD' | 'EUR'>('BDT');
  const [language, setLanguage] = useState<'EN' | 'BN'>('EN');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const categories: Category[] = [
    'All',
    'Heritage GI',
    'Fashion & Muslin',
    'Electronics & Gadgets',
    'Organic Groceries & Tea',
    'Handicrafts & Brass',
    'Leather & Jute',
    'Home & Living'
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs border-b border-slate-100">
      {/* Ekushey Promo Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-rose-700 text-white text-xs font-medium py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
            <span className="bg-rose-600 text-white text-[10px] uppercase font-extrabold px-1.5 py-0.5 rounded-xs tracking-wider animate-pulse">
              EKUSHEY SALE
            </span>
            <p className="truncate">
              ⚡ Up to 50% Off on Heritage Jamdani & Nakshi Kantha | Free Express Delivery over ৳2,000 across Bangladesh!
            </p>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] opacity-90 shrink-0">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              100% Certified Authentic GI Goods
            </span>
            <span>|</span>
            <button 
              onClick={onOpenAiAssistant}
              className="flex items-center gap-1 hover:text-amber-300 font-semibold transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Ask AI Shopping Assistant
            </button>
          </div>
        </div>
      </div>

      {/* Top Utility Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <Phone className="w-3 h-3 text-emerald-400" />
              24/7 Concierge: <strong className="text-white">+880 9612-888999</strong>
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:flex items-center gap-1 text-emerald-400 font-medium">
              <Truck className="w-3.5 h-3.5" />
              Pathao Express 24h Delivery Active
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Currency Selector */}
            <div className="flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer">
              <span className="font-semibold">{currency === 'BDT' ? '৳ BDT' : currency === 'USD' ? '$ USD' : '€ EUR'}</span>
              <select 
                value={currency} 
                onChange={(e) => setCurrency(e.target.value as any)}
                aria-label="Select Currency"
                className="bg-transparent text-slate-300 text-xs font-semibold focus:outline-hidden cursor-pointer"
              >
                <option value="BDT" className="bg-slate-900 text-white">৳ BDT</option>
                <option value="USD" className="bg-slate-900 text-white">$ USD</option>
                <option value="EUR" className="bg-slate-900 text-white">€ EUR</option>
              </select>
            </div>

            <span className="text-slate-700">|</span>

            {/* Language Switch */}
            <button 
              onClick={() => setLanguage(l => l === 'EN' ? 'BN' : 'EN')}
              className="flex items-center gap-1 hover:text-white font-medium cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>{language === 'EN' ? 'English (EN)' : 'বাংলা (BN)'}</span>
            </button>

            <span className="text-slate-700">|</span>

            {/* Verified Seller Link */}
            <button 
              onClick={() => onNavigate('login')}
              className="hover:text-amber-300 font-medium hidden sm:inline cursor-pointer"
            >
              Become a Seller
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 via-emerald-800 to-rose-700 p-0.5 shadow-md group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center relative overflow-hidden">
              <span className="text-lg font-black tracking-tighter text-white font-serif">SB</span>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-rose-600 rounded-full border-2 border-slate-950 flex items-center justify-center text-[8px] text-amber-300 font-bold">
                ★
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 font-serif">
                Sonar<span className="text-rose-600">Bangla</span>
              </span>
              <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider border border-emerald-200">
                GLOBAL
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium tracking-wide">
              Authentic Bangladeshi Heritage & Commerce
            </p>
          </div>
        </div>

        {/* Central Search Bar */}
        <div className="hidden lg:flex flex-1 max-w-2xl relative">
          <div className="w-full flex items-center rounded-xl border border-slate-300 bg-slate-50 focus-within:bg-white focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-100 transition-all shadow-2xs">
            {/* Category Dropdown */}
            <div className="relative border-r border-slate-200">
              <button
                type="button"
                onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                className="px-3.5 py-2.5 text-xs font-semibold text-slate-700 flex items-center gap-1.5 hover:bg-slate-100 rounded-l-xl transition-colors cursor-pointer"
              >
                <span className="max-w-[100px] truncate">{selectedCategory}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showCategoryDropdown && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowCategoryDropdown(false)} 
                  />
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          onCategorySelect(cat);
                          onNavigate('shop');
                          setShowCategoryDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs font-medium transition-colors cursor-pointer flex items-center justify-between ${
                          selectedCategory === cat 
                            ? 'bg-emerald-50 text-emerald-800 font-bold' 
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{cat}</span>
                        {selectedCategory === cat && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Search Input */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Jamdani Saree, Rajshahi Silk, Walton Smart TV, Sylhet Tea..."
              className="flex-1 bg-transparent px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden"
              onKeyDown={(e) => {
                if (e.key === 'Enter') onNavigate('shop');
              }}
            />

            {/* AI Search & Voice Buttons */}
            <div className="flex items-center gap-1 pr-1.5">
              <button 
                onClick={onOpenAiAssistant}
                title="Ask AI Shopping Assistant"
                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-bold"
              >
                <Sparkles className="w-4 h-4 text-rose-600 animate-spin-slow" />
                <span className="hidden xl:inline text-rose-700">AI Concierge</span>
              </button>

              <button 
                title="Voice Search"
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors cursor-pointer"
              >
                <Mic className="w-4 h-4" />
              </button>

              <button 
                onClick={() => onNavigate('shop')}
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons Right */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Live Order Tracker Link */}
          <button
            onClick={() => onNavigate('order-tracking')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              currentView === 'order-tracking'
                ? 'bg-rose-100 text-rose-800 border border-rose-200 shadow-2xs'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="relative">
              <Truck className="w-4 h-4 text-rose-600" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full" />
            </div>
            <span className="hidden md:inline">Track Order</span>
          </button>

          {/* Wishlist Icon */}
          <button 
            onClick={() => onNavigate('shop')}
            className="p-2.5 text-slate-700 hover:text-rose-600 hover:bg-slate-100 rounded-xl transition-colors relative cursor-pointer"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              2
            </span>
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl transition-all shadow-sm cursor-pointer group"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 text-amber-300 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2.5 bg-rose-600 text-white text-[10px] font-black px-1.5 py-0.2 rounded-full border border-slate-900">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden sm:block text-left text-xs font-semibold">
              <p className="text-[10px] text-slate-400 leading-tight">My Bag</p>
              <p className="text-amber-300 font-bold leading-tight">৳{cartTotal.toLocaleString()}</p>
            </div>
          </button>

          {/* User Account / Auth */}
          {isLoggedIn && currentUser ? (
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => onNavigate('orders')}
                title="View My Profile & Order History"
                className="flex items-center gap-2 pl-1 pr-2 hover:bg-slate-200 py-1 rounded-xl transition-colors cursor-pointer text-left"
              >
                {currentUser.photoURL ? (
                  <img 
                    src={currentUser.photoURL} 
                    alt={currentUser.displayName || 'User'} 
                    className="w-7 h-7 rounded-full object-cover border border-emerald-500 shrink-0" 
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center font-black text-xs shrink-0">
                    {(currentUser.displayName || currentUser.email || 'U').charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="hidden sm:block text-left text-xs leading-tight">
                  <p className="font-bold text-slate-900 max-w-[100px] truncate">
                    {currentUser.displayName || currentUser.email?.split('@')[0]}
                  </p>
                  <p className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                    <span>Order History</span>
                    <ChevronRight className="w-2.5 h-2.5" />
                  </p>
                </div>
              </button>

              {onSignOut && (
                <button
                  type="button"
                  onClick={onSignOut}
                  title="Sign Out"
                  className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-white rounded-xl transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={() => onNavigate('login')}
              className="flex items-center gap-2 border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-800 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                <User className="w-3.5 h-3.5" />
              </div>
              <span className="hidden sm:inline">Sign In / Register</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Quick Search Bar (Visible on Mobile / Tablet < lg) */}
      <div className="lg:hidden px-4 pb-3">
        <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50 focus-within:bg-white focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-100 transition-all shadow-2xs">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Jamdani, Walton, Sylhet Tea..."
            className="flex-1 bg-transparent px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden"
            onKeyDown={(e) => {
              if (e.key === 'Enter') onNavigate('shop');
            }}
          />
          <button 
            onClick={onOpenAiAssistant}
            title="Ask AI Shopping Assistant"
            className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
          >
            <Sparkles className="w-4 h-4 text-rose-600 animate-spin-slow" />
          </button>
          <button 
            onClick={() => onNavigate('shop')}
            className="bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 rounded-r-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* View Switcher Navigation Tabs Bar */}
      <div className="bg-slate-900 text-slate-200 border-t border-slate-800 px-4 py-1">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto no-scrollbar gap-2">
          <nav className="flex items-center gap-1 text-xs font-semibold">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'home'
                  ? 'bg-rose-600 text-white font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>🏠 Marketplace</span>
            </button>

            <button
              onClick={() => onNavigate('shop')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'shop'
                  ? 'bg-rose-600 text-white font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>🛍️ Collections & Catalog</span>
            </button>

            <button
              onClick={() => onNavigate('product-detail')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'product-detail'
                  ? 'bg-rose-600 text-white font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>📦 Product Showcase</span>
            </button>

            <button
              onClick={() => onNavigate('checkout')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'checkout'
                  ? 'bg-rose-600 text-white font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>🛒 Express Checkout</span>
            </button>

            <button
              onClick={() => onNavigate('payment')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'payment'
                  ? 'bg-rose-600 text-white font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>💳 bKash / MFS Gateway</span>
            </button>

            <button
              onClick={() => onNavigate('order-tracking')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'order-tracking'
                  ? 'bg-rose-600 text-white font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>📍 Live Delivery Map</span>
            </button>

            <button
              onClick={() => onNavigate('orders')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'orders'
                  ? 'bg-rose-600 text-white font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>📜 Order History</span>
            </button>

            <button
              onClick={() => onNavigate('login')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'login'
                  ? 'bg-rose-600 text-white font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>🔐 Account & Seller Portal</span>
            </button>

            <button
              onClick={() => {
                if (isAdminActive) {
                  onNavigate('admin');
                } else if (onOpenAdminPasscode) {
                  onOpenAdminPasscode();
                } else {
                  onNavigate('admin');
                }
              }}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'admin'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                  : isAdminActive
                  ? 'bg-emerald-800 text-amber-300 border border-amber-400/40 font-bold'
                  : 'bg-slate-800 text-amber-400 hover:bg-slate-700 font-semibold'
              }`}
            >
              <span>{isAdminActive ? '🔑 Admin Active (অ্যাডমিন মোড)' : '🔐 Admin Panel (অ্যাডমিন প্যানেল)'}</span>
            </button>
          </nav>

          <div className="hidden xl:flex items-center gap-2 shrink-0">
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1">
              <Award className="w-3 h-3 text-amber-400" />
              Sovereign Loyalty: 1,420 Points
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Search & Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 text-white p-4 border-t border-slate-800 space-y-4 animate-in slide-in-from-top-2">
          <div className="flex items-center bg-slate-800 rounded-xl px-3 py-2 border border-slate-700">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products..."
              className="bg-transparent text-xs text-white w-full focus:outline-hidden"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onNavigate('shop');
                  setMobileMenuOpen(false);
                }
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-semibold pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onCategorySelect(cat);
                  onNavigate('shop');
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 rounded-lg text-left transition-colors ${
                  selectedCategory === cat ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Floating Bottom Navigation Bar for Mobile Devices */}
      <nav 
        aria-label="Mobile Navigation Bar"
        className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 text-slate-300 lg:hidden shadow-2xl px-2 py-1.5 flex items-center justify-around"
      >
        {/* Home */}
        <button
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer ${
            currentView === 'home' ? 'text-amber-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <span className="text-base">🏠</span>
          <span className="text-[10px] font-medium leading-tight mt-0.5">Home</span>
        </button>

        {/* Shop */}
        <button
          onClick={() => onNavigate('shop')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer ${
            currentView === 'shop' ? 'text-amber-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="text-[10px] font-medium leading-tight mt-0.5">Shop</span>
        </button>

        {/* AI Assistant */}
        <button
          onClick={onOpenAiAssistant}
          className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-rose-400 hover:text-rose-300 transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
          <span className="text-[10px] font-medium leading-tight mt-0.5">AI Help</span>
        </button>

        {/* Cart */}
        <button
          onClick={onOpenCart}
          className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-slate-400 hover:text-white transition-all cursor-pointer relative"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4 text-amber-300" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-rose-600 text-white text-[9px] font-extrabold px-1 rounded-full border border-slate-900">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium leading-tight mt-0.5">Cart</span>
        </button>

        {/* Track */}
        <button
          onClick={() => onNavigate('order-tracking')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer ${
            currentView === 'order-tracking' ? 'text-amber-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Truck className="w-4 h-4 text-rose-500" />
          <span className="text-[10px] font-medium leading-tight mt-0.5">Track</span>
        </button>

        {/* Admin / Account */}
        <button
          onClick={() => {
            if (isAdminActive) {
              onNavigate('admin');
            } else if (onOpenAdminPasscode) {
              onOpenAdminPasscode();
            } else {
              onNavigate('admin');
            }
          }}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer ${
            currentView === 'admin' ? 'text-amber-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <User className="w-4 h-4" />
          <span className="text-[10px] font-medium leading-tight mt-0.5">Admin</span>
        </button>
      </nav>
    </header>
  );
};
