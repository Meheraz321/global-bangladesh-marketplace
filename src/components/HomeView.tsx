import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  Award, 
  MapPin, 
  Star, 
  Truck, 
  Zap, 
  ChevronRight, 
  Heart, 
  ShoppingBag, 
  CheckCircle, 
  QrCode, 
  Flame,
  Globe
} from 'lucide-react';
import { Product, ViewMode, CartItem, Category } from '../types';
import { MOCK_PRODUCTS } from '../data/mockData';

interface HomeViewProps {
  products: Product[];
  onNavigate: (view: ViewMode) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenAiAssistant: () => void;
  onCategorySelect?: (cat: Category) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  products,
  onNavigate,
  onSelectProduct,
  onAddToCart,
  onOpenAiAssistant,
  onCategorySelect
}) => {
  // Flash sale countdown state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 28, seconds: 45 });
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const heroSlides = [
    {
      title: 'Dhakai Jamdani & Rajshahi Silk',
      subtitle: 'UNESCO Intangible Cultural Heritage Certified Artisans',
      description: 'Handwoven by master weavers in Demra & Sonargaon using 100-count cotton and fine metallic zari.',
      bgImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1600',
      badge: 'Heritage GI Collection',
      primaryBtn: 'Explore Jamdani Sarees',
      category: 'Heritage GI'
    },
    {
      title: 'Walton Smart Electronics',
      subtitle: 'Made in Bangladesh • High-Tech Innovation',
      description: 'Discover 4K Google Smart TVs, Laptops & Home Appliances with 5-year replacement warranty.',
      bgImage: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=1600',
      badge: 'National Flagship Series',
      primaryBtn: 'Shop Electronics',
      category: 'Electronics & Gadgets'
    },
    {
      title: 'Fresh Sylhet Tea & Padma Hilsa',
      subtitle: 'Single-Estate Orthodox Teas & Fresh Cold-Chain Seafood',
      description: 'Sourced directly from Sreemangal tea estates and Chandpur estuaries delivered within 24 hours.',
      bgImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=1600',
      badge: 'Organic & Farm Fresh',
      primaryBtn: 'Discover Organic Food',
      category: 'Organic Groceries & Tea'
    }
  ];

  const flashSaleProducts = products.filter(p => p.isFlashSale);
  const giCertifiedProducts = products.filter(p => p.isGiCertified);

  return (
    <div className="space-y-10 pb-16 bg-slate-50">
      
      {/* 1. HERO CAMPAIGN SLIDER */}
      <section className="relative overflow-hidden bg-slate-950 text-white rounded-b-3xl shadow-lg">
        <div className="relative min-h-[480px] lg:min-h-[520px] flex items-center">
          {/* Background Image Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src={heroSlides[activeHeroSlide].bgImage} 
              alt={heroSlides[activeHeroSlide].title}
              className="w-full h-full object-cover object-center opacity-35 filter brightness-75 transition-all duration-700 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 bg-rose-600/90 text-white border border-rose-500/40 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{heroSlides[activeHeroSlide].badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-white leading-tight">
                {heroSlides[activeHeroSlide].title}
              </h1>

              <p className="text-amber-300 font-medium text-sm sm:text-base">
                {heroSlides[activeHeroSlide].subtitle}
              </p>

              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
                {heroSlides[activeHeroSlide].description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('shop')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg flex items-center gap-2 transition-all cursor-pointer hover:scale-105"
                >
                  <span>{heroSlides[activeHeroSlide].primaryBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onOpenAiAssistant}
                  className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>AI Shopping Concierge</span>
                </button>
              </div>

              {/* Trust Callouts */}
              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-800/80 max-w-xl text-slate-300 text-[11px]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Authentic GI Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>24h Pathao Express Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Global Shipping (120+ Countries)</span>
                </div>
              </div>
            </div>

            {/* Slide Navigation Dots */}
            <div className="lg:col-span-4 flex lg:flex-col justify-center gap-3">
              {heroSlides.map((slide, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveHeroSlide(idx)}
                  className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                    activeHeroSlide === idx
                      ? 'bg-white/15 backdrop-blur-md border-emerald-400 text-white'
                      : 'bg-black/30 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <p className="text-[10px] font-bold uppercase text-amber-400">{slide.badge}</p>
                  <p className="text-xs font-bold line-clamp-1">{slide.title}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLASH SALE WITH COUNTDOWN TIMER */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-slate-900 rounded-2xl p-6 text-white shadow-xl border border-rose-700/30">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-600 flex items-center justify-center text-white shadow-md animate-pulse">
                <Flame className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-serif font-black tracking-tight text-white">FLASH SALE</h2>
                  <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                    UP TO 50% OFF
                  </span>
                </div>
                <p className="text-xs text-rose-200">Limited quantities left at mega promotional pricing</p>
              </div>
            </div>

            {/* Countdown Clock */}
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2.5 rounded-xl border border-rose-500/30">
              <Clock className="w-4 h-4 text-amber-300 animate-spin-slow" />
              <span className="text-xs font-bold text-rose-200 uppercase mr-1">Ends In:</span>
              <div className="flex items-center gap-1 font-mono font-bold text-sm text-white">
                <span className="bg-rose-600 px-2 py-1 rounded-md text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span>:</span>
                <span className="bg-rose-600 px-2 py-1 rounded-md text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span>:</span>
                <span className="bg-rose-600 px-2 py-1 rounded-md text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          {/* Flash Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {flashSaleProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-white rounded-xl text-slate-900 overflow-hidden shadow-md border border-slate-200 hover:shadow-xl transition-all group flex flex-col justify-between"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.discountPercentage && (
                    <span className="absolute top-2.5 left-2.5 bg-rose-600 text-white text-[11px] font-black px-2 py-0.5 rounded-md shadow-xs">
                      -{product.discountPercentage}% OFF
                    </span>
                  )}
                  {product.isGiCertified && (
                    <span className="absolute top-2.5 right-2.5 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                      <ShieldCheck className="w-3 h-3 text-amber-300" />
                      GI Certified
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-600">
                      {product.district} • {product.category}
                    </span>
                    <h3 
                      onClick={() => {
                        onSelectProduct(product);
                        onNavigate('product-detail');
                      }}
                      className="font-bold text-xs text-slate-900 line-clamp-2 hover:text-emerald-700 cursor-pointer mt-0.5"
                    >
                      {product.name}
                    </h3>
                  </div>

                  {/* Stock progress */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500">
                      <span>78% Claimed</span>
                      <span className="text-rose-600 font-black">Only {product.stockCount} Left</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-rose-500 h-full rounded-full" style={{ width: '78%' }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div>
                      <span className="text-sm font-black text-emerald-800 font-serif">
                        ৳{product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[11px] text-slate-400 line-through ml-1.5">
                          ৳{product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => onAddToCart(product)}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-all shadow-xs flex items-center gap-1 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Buy</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HERITAGE GI & ARTISAN CRAFTS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-1">
              <Award className="w-4 h-4 text-amber-500" />
              <span>UNESCO Intangible Cultural Heritage</span>
            </div>
            <h2 className="text-2xl font-serif font-black text-slate-900">
              Best of Bangladesh: GI Heritage Products
            </h2>
            <p className="text-xs text-slate-500">Authentic Geographical Indication items woven, harvested & crafted by indigenous artisans.</p>
          </div>

          <button
            onClick={() => onNavigate('shop')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 mt-2 md:mt-0 cursor-pointer"
          >
            <span>View All Heritage GI Items ({giCertifiedProducts.length})</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {giCertifiedProducts.map((product) => (
            <div 
              key={product.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all group flex flex-col"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-emerald-800 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                  GI Certified Origin: {product.district}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 
                    onClick={() => {
                      onSelectProduct(product);
                      onNavigate('product-detail');
                    }}
                    className="font-serif font-bold text-sm text-slate-900 hover:text-emerald-700 cursor-pointer line-clamp-2"
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                    {product.description}
                  </p>
                </div>

                {/* Artisan Profile snippet */}
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center gap-2.5">
                  <img 
                    src={product.artisan.avatar} 
                    alt={product.artisan.name}
                    className="w-8 h-8 rounded-full object-cover border border-slate-300"
                  />
                  <div className="text-[11px] min-w-0">
                    <p className="font-bold text-slate-800 truncate">{product.artisan.name}</p>
                    <p className="text-slate-500 text-[10px]">{product.artisan.experienceYears} Years Master Craftsperson</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <div>
                    <span className="text-base font-black text-emerald-800 font-serif">
                      ৳{product.price.toLocaleString()}
                    </span>
                    {product.emiAvailable && (
                      <p className="text-[10px] text-slate-500">
                        0% EMI: ৳{product.emiStartsFrom}/mo
                      </p>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        onSelectProduct(product);
                        onNavigate('product-detail');
                      }}
                      className="border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold px-3 py-2 rounded-xl transition-all cursor-pointer"
                    >
                      View Specs
                    </button>
                    <button
                      onClick={() => onAddToCart(product)}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xs transition-all cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CATEGORY BENTO & TRENDING SECTIONS */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-serif font-black text-slate-900 mb-6">
          Featured Marketplace Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              title: 'Fashion & Muslin',
              desc: 'Handloom Jamdani, Rajshahi Silk & Panjabi',
              image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600',
              badge: 'Popular',
              cat: 'Fashion & Muslin' as Category
            },
            {
              title: 'Walton Electronics',
              desc: '4K Smart TVs, Laptops & Home Appliances',
              image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=600',
              badge: 'National Tech',
              cat: 'Electronics & Gadgets' as Category
            },
            {
              title: 'Organic Tea & Food',
              desc: 'Sreemangal Tea, Padma Hilsa & Raw Honey',
              image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600',
              badge: 'Pure & Organic',
              cat: 'Organic Groceries & Tea' as Category
            },
            {
              title: 'Leather & Jute Crafts',
              desc: 'Eco-Luxe Golden Jute Bags & Footwear',
              image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600',
              badge: 'Export Quality',
              cat: 'Leather & Jute' as Category
            }
          ].map((cat, idx) => (
            <div 
              key={idx}
              onClick={() => {
                if (onCategorySelect) onCategorySelect(cat.cat);
                onNavigate('shop');
              }}
              className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer shadow-md border border-slate-200"
            >
              <img 
                src={cat.image} 
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <span className="bg-rose-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                  {cat.badge}
                </span>
                <h3 className="font-bold text-sm leading-tight text-white">{cat.title}</h3>
                <p className="text-[11px] text-slate-300 line-clamp-1">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TRUSTED LOGISTICS & PAYMENT PARTNER LOGOS */}
      <section className="max-w-7xl mx-auto px-4 pt-4">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs text-center space-y-4">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Trusted Courier & Mobile Financial Partners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-80">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
              <span className="w-8 h-8 bg-rose-600 rounded-lg text-white font-black flex items-center justify-center text-xs">bK</span>
              <span>bKash Payment</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
              <span className="w-8 h-8 bg-amber-500 rounded-lg text-white font-black flex items-center justify-center text-xs">NG</span>
              <span>Nagad Gateway</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
              <span className="w-8 h-8 bg-emerald-600 rounded-lg text-white font-black flex items-center justify-center text-xs">P</span>
              <span>Pathao Express</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
              <span className="w-8 h-8 bg-red-600 rounded-lg text-white font-black flex items-center justify-center text-xs">RX</span>
              <span>RedX Logistics</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
              <span className="w-8 h-8 bg-indigo-600 rounded-lg text-white font-black flex items-center justify-center text-xs">SSL</span>
              <span>SSLCommerz 256-bit</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. APP DOWNLOAD & NEWSLETTER CTA */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-rose-950 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Voucher Reward
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-black">
                Shop Authentic Bangladesh on Mobile
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
                Download the Global Bangladesh Marketplace App or subscribe to our cultural newsletter to receive an instant ৳500 voucher on your first Jamdani or Silk purchase!
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <input 
                  type="email" 
                  placeholder="Enter your email address..."
                  className="bg-white/10 border border-white/20 text-white placeholder-slate-400 text-xs px-4 py-3 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-400 flex-1"
                />
                <button className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-lg transition-all cursor-pointer">
                  Get ৳500 Voucher
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 text-center space-y-3">
              <QrCode className="w-20 h-20 mx-auto text-amber-300" />
              <p className="text-xs font-bold text-white">Scan to Install iOS & Android App</p>
              <div className="flex justify-center gap-2">
                <span className="bg-black/60 px-3 py-1.5 rounded-lg text-[10px] font-bold text-slate-300">App Store</span>
                <span className="bg-black/60 px-3 py-1.5 rounded-lg text-[10px] font-bold text-slate-300">Google Play</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
