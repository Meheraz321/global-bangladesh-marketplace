import React, { useState } from 'react';
import { 
  Star, 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Heart, 
  ShoppingBag, 
  ArrowRight, 
  Share2, 
  Check, 
  MapPin, 
  Clock, 
  Sparkles, 
  RotateCw,
  Award,
  ChevronRight,
  Plus,
  ThumbsUp,
  MessageCircle,
  HelpCircle,
  User,
  Send,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { Product, ViewMode, CartItem, Review } from '../types';

interface ProductDetailViewProps {
  product: Product;
  onNavigate: (view: ViewMode) => void;
  onAddToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  onOpenAiAssistant: () => void;
  onAddReview?: (productId: string, review: Review) => void;
}

const DEFAULT_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userName: 'Sharmin Akter',
    rating: 5,
    date: 'Feb 18, 2026',
    isVerifiedPurchase: true,
    comment: 'The weave quality of this Dhakai Jamdani is stunning! The golden zari motifs shine elegantly under ambient light. Shipped via Pathao Express within 24 hours to Banani.',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'rev-2',
    userName: 'Farhan Chowdhury',
    rating: 5,
    date: 'Feb 12, 2026',
    isVerifiedPurchase: true,
    comment: 'Gifted this to my wife for our anniversary. The GI certification document came in a royal wax-sealed envelope. Truly world class heritage packaging.',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  }
];

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onNavigate,
  onAddToCart,
  onOpenAiAssistant,
  onAddReview
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'artisan' | 'reviews'>('specs');
  const [is360Mode, setIs360Mode] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState('Dhaka - Banani');
  const [bundleAdded, setBundleAdded] = useState(false);

  // Review System States
  const [reviewsList, setReviewsList] = useState<Review[]>(() => {
    return product.reviews && product.reviews.length > 0 ? product.reviews : DEFAULT_REVIEWS;
  });
  
  const [newRating, setNewRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewerName, setReviewerName] = useState<string>('');
  const [reviewComment, setReviewComment] = useState<string>('');
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [starFilter, setStarFilter] = useState<number | 'all'>('all');
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, number>>({});

  const handleVoteHelpful = (reviewId: string) => {
    setHelpfulVotes(prev => ({
      ...prev,
      [reviewId]: (prev[reviewId] || 0) + 1
    }));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim()) {
      alert('দয়া করে আপনার নাম লিখুন (Please enter your name)');
      return;
    }
    if (!reviewComment.trim() || reviewComment.trim().length < 5) {
      alert('দয়া করে পণ্যের বিবরণ সংক্ষেপে লিখুন (Please write a review comment with at least 5 characters)');
      return;
    }

    const createdReview: Review = {
      id: `rev-${Date.now()}`,
      userName: reviewerName.trim(),
      rating: newRating,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      comment: reviewComment.trim(),
      isVerifiedPurchase: true,
      userAvatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(reviewerName.trim())}`
    };

    const updated = [createdReview, ...reviewsList];
    setReviewsList(updated);

    if (onAddReview) {
      onAddReview(product.id, createdReview);
    }

    // Reset Form & Show Success Message
    setReviewerName('');
    setReviewComment('');
    setNewRating(5);
    setSuccessMessage('ধন্যবাদ! আপনার রিভিউটি সফলভাবে প্রকাশিত হয়েছে। (Thank you! Your review has been published.)');
    setTimeout(() => {
      setSuccessMessage('');
    }, 5000);
  };

  // Filtered Reviews logic
  const filteredReviews = reviewsList.filter(r => {
    if (starFilter === 'all') return true;
    return r.rating === starFilter;
  });

  // Calculate average rating score
  const totalRatingSum = reviewsList.reduce((acc, r) => acc + r.rating, 0);
  const avgRating = reviewsList.length > 0 ? (totalRatingSum / reviewsList.length).toFixed(1) : product.rating;

  // Star breakdown percentages
  const getStarCount = (starNum: number) => reviewsList.filter(r => r.rating === starNum).length;

  const RATING_LABELS: Record<number, string> = {
    5: 'অসাধারণ! (5/5 Excellent)',
    4: 'খুব ভালো (4/5 Very Good)',
    3: 'মোটামুটি ভালো (3/5 Good)',
    2: 'মাঝারি (2/5 Fair)',
    1: 'সন্তোষজনক নয় (1/5 Poor)'
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-slate-50">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
        <button onClick={() => onNavigate('home')} className="hover:text-slate-900 cursor-pointer">Marketplace</button>
        <span>/</span>
        <button onClick={() => onNavigate('shop')} className="hover:text-slate-900 cursor-pointer">{product.category}</button>
        <span>/</span>
        <span className="text-emerald-800 font-bold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Showcase Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
        
        {/* LEFT GALLERY (Col 6) */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Main Display Frame */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm group">
            <img 
              src={product.images[selectedImageIndex]} 
              alt={product.name}
              className={`w-full h-full object-cover transition-all duration-500 ${is360Mode ? 'animate-spin-slow' : 'group-hover:scale-110'}`}
            />

            {/* Badges Overlay */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isGiCertified && (
                <span className="bg-emerald-800 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                  <ShieldCheck className="w-4 h-4 text-amber-300" />
                  GI Certified Origin
                </span>
              )}
              {product.discountPercentage && (
                <span className="bg-rose-600 text-white text-xs font-black px-2.5 py-1 rounded-md shadow-md">
                  -{product.discountPercentage}% OFF
                </span>
              )}
            </div>

            {/* 360 Rotation Toggle Button */}
            <button
              onClick={() => setIs360Mode(!is360Mode)}
              className={`absolute bottom-4 right-4 px-3.5 py-2 rounded-xl text-xs font-bold backdrop-blur-md shadow-md flex items-center gap-1.5 transition-all cursor-pointer ${
                is360Mode ? 'bg-amber-400 text-slate-950 font-black' : 'bg-slate-950/80 text-white hover:bg-slate-950'
              }`}
            >
              <RotateCw className={`w-4 h-4 ${is360Mode ? 'animate-spin' : ''}`} />
              <span>{is360Mode ? 'Stop 360° View' : '360° Rotation View'}</span>
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSelectedImageIndex(idx);
                  setIs360Mode(false);
                }}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                  selectedImageIndex === idx ? 'border-emerald-700 ring-2 ring-emerald-200 scale-105' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* AI Advisor Card */}
          <div className="bg-gradient-to-r from-emerald-50 to-amber-50 p-4 rounded-2xl border border-emerald-200/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-800 text-amber-300 flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Want custom sizing or drape styling advice?</p>
                <p className="text-[11px] text-slate-600">Ask our AI Heritage Concierge for expert tips.</p>
              </div>
            </div>
            <button
              onClick={onOpenAiAssistant}
              className="bg-emerald-800 text-white text-xs font-bold px-3 py-2 rounded-xl hover:bg-emerald-900 cursor-pointer shrink-0"
            >
              Ask AI
            </button>
          </div>
        </div>

        {/* RIGHT DETAILS (Col 6) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Header Title & Rating */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                {product.district} District • {product.category}
              </span>
              <button className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer">
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-black text-slate-900 leading-tight">
              {product.name}
            </h1>

            {product.banglaName && (
              <p className="text-sm font-semibold text-emerald-800">{product.banglaName}</p>
            )}

            {/* Seller & Rating Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
              <button 
                onClick={() => setActiveTab('reviews')}
                className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-md text-amber-900 border border-amber-200 hover:bg-amber-100 cursor-pointer transition-colors"
              >
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-extrabold">{avgRating}</span>
                <span className="text-slate-600 font-bold">({reviewsList.length} Customer Reviews)</span>
              </button>

              <span className="text-slate-300">|</span>

              <div className="flex items-center gap-1.5 text-slate-700">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span className="font-bold">{product.artisan.name}</span>
              </div>
            </div>
          </div>

          {/* Price & EMI Box */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-emerald-800 font-serif">
                ৳{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-base text-slate-400 line-through">
                  ৳{product.originalPrice.toLocaleString()}
                </span>
              )}
              <span className="text-xs text-slate-500 font-medium">
                (Inclusive of all taxes & VAT)
              </span>
            </div>

            {product.emiAvailable && (
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 pt-1">
                <CreditCard className="w-4 h-4 text-emerald-700" />
                <span>0% Interest EMI from <strong>৳{product.emiStartsFrom?.toLocaleString()}/mo</strong> for 6 Months</span>
              </div>
            )}
          </div>

          {/* Options Selectors (Color & Size) */}
          <div className="space-y-4">
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-900 block">
                  Color / Pattern: <span className="text-emerald-800">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(col => (
                    <button
                      key={col}
                      onClick={() => setSelectedColor(col)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        selectedColor === col 
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs' 
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-900 block">
                  Size / Length: <span className="text-emerald-800">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(sz => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        selectedSize === sz 
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs' 
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold text-slate-900">Quantity:</label>
              <div className="flex items-center border border-slate-300 bg-white rounded-xl p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2.5 py-1 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  -
                </button>
                <span className="px-4 text-xs font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-2.5 py-1 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  +
                </button>
              </div>
              <span className="text-xs font-bold text-rose-600">
                Only {product.stockCount} items remaining
              </span>
            </div>
          </div>

          {/* Delivery Estimator Card */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-rose-600" />
                Pathao Express Delivery Location
              </span>
              <select
                value={deliveryLocation}
                onChange={(e) => setDeliveryLocation(e.target.value)}
                aria-label="Select Delivery District"
                className="bg-white border border-slate-300 rounded-lg px-2 py-1 font-bold text-slate-800 focus:outline-hidden"
              >
                <option value="Dhaka - Banani">Dhaka - Banani (24h)</option>
                <option value="Dhaka - Gulshan">Dhaka - Gulshan (24h)</option>
                <option value="Chittagong Sadar">Chittagong Sadar (48h)</option>
                <option value="Sylhet Sadar">Sylhet Sadar (48h)</option>
              </select>
            </div>
            <p className="text-slate-600">
              Estimated Delivery: <strong>Tomorrow, by 2:00 PM</strong> • Shipping ৳60 (Free over ৳2,000) • Cash on Delivery (COD) Available
            </p>
          </div>

          {/* Action CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => {
                onAddToCart(product, quantity, selectedColor, selectedSize);
                onNavigate('checkout');
              }}
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs sm:text-sm py-4 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Buy Now (Express Checkout)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onAddToCart(product, quantity, selectedColor, selectedSize)}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm py-4 px-6 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span>Add to Shopping Bag</span>
            </button>
          </div>

        </div>

      </div>

      {/* FREQUENTLY BOUGHT TOGETHER BUNDLE BUILDER */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <h2 className="font-serif font-black text-xl text-slate-900">Frequently Bought Together</h2>
          <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-0.5 rounded-full">Save 10% Bundle Discount</span>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-6 pt-2">
          <div className="flex flex-wrap items-center gap-4">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border border-slate-200 relative">
              <img src={product.images[0]} alt="main" className="w-full h-full object-cover" />
              <span className="absolute bottom-1 right-1 bg-slate-900 text-white text-[9px] px-1 rounded-sm">This Item</span>
            </div>

            <Plus className="w-5 h-5 text-slate-400" />

            <div className="w-24 h-24 rounded-2xl overflow-hidden border border-slate-200 relative">
              <img src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=300" alt="accessory 1" className="w-full h-full object-cover" />
              <span className="absolute bottom-1 right-1 bg-slate-900 text-white text-[9px] px-1 rounded-sm">+ ৳1,200</span>
            </div>

            <Plus className="w-5 h-5 text-slate-400" />

            <div className="w-24 h-24 rounded-2xl overflow-hidden border border-slate-200 relative">
              <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=300" alt="accessory 2" className="w-full h-full object-cover" />
              <span className="absolute bottom-1 right-1 bg-slate-900 text-white text-[9px] px-1 rounded-sm">+ ৳2,500</span>
            </div>
          </div>

          <div className="lg:ml-auto text-left lg:text-right space-y-2 border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6 w-full lg:w-auto">
            <p className="text-xs text-slate-500 font-medium">Bundle Total (3 Items):</p>
            <p className="text-2xl font-black text-emerald-800 font-serif">৳{(product.price + 3700 - 450).toLocaleString()}</p>
            <button
              onClick={() => {
                onAddToCart(product, 1);
                setBundleAdded(true);
              }}
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              {bundleAdded ? '✓ Bundle Added to Bag!' : 'Add All 3 to Cart (Save ৳450)'}
            </button>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DETAIL TABS & CUSTOMER REVIEW SYSTEM */}
      <section className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="flex border-b border-slate-200 overflow-x-auto bg-slate-50">
          <button
            onClick={() => setActiveTab('specs')}
            className={`px-6 py-4 text-xs font-bold transition-all cursor-pointer border-b-2 whitespace-nowrap ${
              activeTab === 'specs' 
                ? 'border-emerald-800 text-emerald-900 bg-white' 
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Overview & Specifications
          </button>

          <button
            onClick={() => setActiveTab('artisan')}
            className={`px-6 py-4 text-xs font-bold transition-all cursor-pointer border-b-2 whitespace-nowrap ${
              activeTab === 'artisan' 
                ? 'border-emerald-800 text-emerald-900 bg-white' 
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Artisan & Cultural Origin
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-4 text-xs font-bold transition-all cursor-pointer border-b-2 whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'reviews' 
                ? 'border-emerald-800 text-emerald-900 bg-white' 
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Customer Reviews ({reviewsList.length})</span>
            <span className="bg-amber-100 text-amber-900 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              {avgRating}
            </span>
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {activeTab === 'specs' && (
            <div className="space-y-6">
              <p className="text-xs text-slate-700 leading-relaxed max-w-3xl">
                {product.description}
              </p>

              <div className="max-w-2xl border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-200 text-xs">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="grid grid-cols-12 p-3.5 bg-white hover:bg-slate-50">
                    <span className="col-span-5 font-bold text-slate-900">{key}</span>
                    <span className="col-span-7 text-slate-700">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'artisan' && (
            <div className="grid md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 aspect-square rounded-2xl overflow-hidden border border-slate-200">
                <img src={product.artisan.avatar} alt={product.artisan.name} className="w-full h-full object-cover" />
              </div>
              <div className="md:col-span-8 space-y-3">
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  Master Craftsman Profile
                </span>
                <h3 className="font-serif font-black text-2xl text-slate-900">{product.artisan.name}</h3>
                <p className="text-xs text-slate-500 font-bold">{product.artisan.location} • {product.artisan.experienceYears} Years Crafting</p>
                <p className="text-xs text-slate-700 leading-relaxed">{product.artisan.bio}</p>
              </div>
            </div>
          )}

          {/* FULL CUSTOMER REVIEW SYSTEM */}
          {activeTab === 'reviews' && (
            <div className="space-y-8">
              
              {/* SUCCESS TOAST ALERT */}
              {successMessage && (
                <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-2xl flex items-center gap-3 animate-fade-in shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <p className="text-xs font-bold">{successMessage}</p>
                </div>
              )}

              {/* RATING SUMMARY & WRITE REVIEW TRIGGER */}
              <div className="grid md:grid-cols-12 gap-6 bg-slate-50 p-6 rounded-3xl border border-slate-200 items-center">
                
                {/* Average Score Box */}
                <div className="md:col-span-4 text-center md:text-left space-y-2 md:border-r border-slate-200 md:pr-6">
                  <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">Customer Satisfaction</span>
                  <div className="flex items-baseline justify-center md:justify-start gap-2">
                    <span className="text-5xl font-black font-serif text-slate-900">{avgRating}</span>
                    <span className="text-sm font-bold text-slate-400">/ 5.0</span>
                  </div>
                  
                  <div className="flex items-center justify-center md:justify-start gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star 
                        key={s} 
                        className={`w-5 h-5 ${s <= Math.round(Number(avgRating)) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} 
                      />
                    ))}
                  </div>

                  <p className="text-xs font-bold text-emerald-800">
                    {reviewsList.length} Verified Customer Ratings
                  </p>
                </div>

                {/* Star Distribution Progress Bars */}
                <div className="md:col-span-5 space-y-1.5">
                  {[5, 4, 3, 2, 1].map((starNum) => {
                    const count = getStarCount(starNum);
                    const pct = reviewsList.length > 0 ? (count / reviewsList.length) * 100 : 0;
                    return (
                      <div key={starNum} className="flex items-center gap-2 text-xs">
                        <span className="w-12 font-bold text-slate-700 flex items-center gap-1">
                          {starNum} <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        </span>
                        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-amber-400 rounded-full transition-all duration-500" 
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-8 text-right font-mono text-[11px] font-bold text-slate-500">{count}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Write Review Action Callout */}
                <div className="md:col-span-3 flex flex-col items-center justify-center text-center space-y-3 md:pl-4">
                  <p className="text-xs font-bold text-slate-800">
                    পণ্যটি কিনেছেন? আপনার অভিজ্ঞতা শেয়ার করুন
                  </p>
                  <button
                    onClick={() => setIsFormOpen(!isFormOpen)}
                    className="w-full bg-emerald-800 hover:bg-emerald-900 active:scale-95 text-white font-extrabold text-xs py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                    <span>{isFormOpen ? 'রিভিউ ফর্ম বন্ধ করুন' : 'রিভিউ দিন (Write Review)'}</span>
                  </button>
                </div>

              </div>

              {/* CUSTOMER REVIEW SUBMISSION FORM AREA */}
              {isFormOpen && (
                <form 
                  onSubmit={handleReviewSubmit}
                  className="bg-gradient-to-br from-emerald-50/50 via-white to-amber-50/50 p-6 sm:p-8 rounded-3xl border-2 border-emerald-500/40 shadow-lg space-y-6 animate-fade-in"
                >
                  <div className="flex items-center justify-between border-b border-emerald-100 pb-4">
                    <div className="space-y-1">
                      <h3 className="font-serif font-black text-lg text-slate-900 flex items-center gap-2">
                        <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                        আপনার কাস্টমার রিভিউ ও রেটিং লিখুন
                      </h3>
                      <p className="text-xs text-slate-600">
                        আপনার মূল্যবান মতামত অন্যান্য ক্রেতাদের সঠিক পণ্য নির্বাচনে সাহায্য করবে।
                      </p>
                    </div>
                  </div>

                  {/* Interactive Star Rating Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-extrabold text-slate-900 block">
                      ১. আপনার রেটিং নির্বাচন করুন (Select Star Rating) <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-1.5 bg-white p-2.5 rounded-2xl border border-slate-300 shadow-2xs">
                        {[1, 2, 3, 4, 5].map((star) => {
                          const isFilled = star <= (hoverRating || newRating);
                          return (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewRating(star)}
                              onMouseEnter={() => setHoverRating(star)}
                              onMouseLeave={() => setHoverRating(0)}
                              className="p-1 focus:outline-hidden transform hover:scale-125 transition-transform cursor-pointer"
                              title={`${star} Star Rating`}
                            >
                              <Star 
                                className={`w-7 h-7 transition-colors ${
                                  isFilled 
                                    ? 'fill-amber-400 text-amber-400 drop-shadow-xs' 
                                    : 'text-slate-300 hover:text-amber-200'
                                }`} 
                              />
                            </button>
                          );
                        })}
                      </div>

                      <span className="text-xs font-bold text-emerald-900 bg-emerald-100/80 px-3 py-1.5 rounded-xl">
                        {RATING_LABELS[hoverRating || newRating]}
                      </span>
                    </div>
                  </div>

                  {/* Customer Name Field */}
                  <div className="space-y-2">
                    <label className="text-xs font-extrabold text-slate-900 block">
                      ২. আপনার নাম (Your Full Name) <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input 
                        type="text" 
                        required
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        placeholder="যেমন: শারমিন সুলতানা / Tanvir Ahmed"
                        className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 shadow-2xs"
                      />
                    </div>
                  </div>

                  {/* Text Review Text Area */}
                  <div className="space-y-2">
                    <label className="text-xs font-extrabold text-slate-900 block">
                      ৩. পণ্যের অভিজ্ঞতা ও রিভিউ বর্ণনা করুন (Review Message) <span className="text-rose-500">*</span>
                    </label>
                    <textarea 
                      required
                      rows={4}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="পণ্যটির বুনন, রঙের স্থায়ীত্ব, ফিনিশিং ও ডেলিভারি সার্ভিস কেমন লেগেছে তা বিস্তারিত লিখুন..."
                      className="w-full bg-white border border-slate-300 rounded-xl p-3.5 text-xs text-slate-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 shadow-2xs resize-y"
                    />
                  </div>

                  {/* Verified Buyer Checkbox Disclaimer */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white/80 p-3 rounded-xl border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>আপনার এই রিভিউটি যাচাইকৃত ক্রেতা (Verified Buyer) হিসেবে চিহ্নিত করা হবে।</span>
                  </div>

                  {/* Submit CTA Button */}
                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="px-5 py-3 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      বাতিল (Cancel)
                    </button>
                    <button
                      type="submit"
                      className="bg-emerald-800 hover:bg-emerald-900 active:scale-95 text-white font-extrabold text-xs px-6 py-3 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>রিভিউ প্রকাশ করুন (Submit Review)</span>
                    </button>
                  </div>
                </form>
              )}

              {/* STAR FILTER & REVIEWS LIST */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                    <Filter className="w-4 h-4 text-emerald-800" />
                    <span>রিভিউ ফিল্টার:</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      onClick={() => setStarFilter('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        starFilter === 'all' 
                          ? 'bg-slate-900 text-white shadow-2xs' 
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      সকল রিভিউ ({reviewsList.length})
                    </button>

                    {[5, 4, 3, 2, 1].map((s) => {
                      const count = getStarCount(s);
                      if (count === 0) return null;
                      return (
                        <button
                          key={s}
                          onClick={() => setStarFilter(s)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                            starFilter === s 
                              ? 'bg-emerald-800 text-white shadow-2xs' 
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          <span>{s}</span>
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* REVIEWS LIST CARDS */}
                {filteredReviews.length === 0 ? (
                  <div className="text-center py-8 text-slate-500 space-y-2">
                    <p className="text-xs font-bold">এই রেটিংয়ের কোনো কাস্টমার রিভিউ পাওয়া যায়নি।</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredReviews.map((rev) => (
                      <div 
                        key={rev.id} 
                        className="p-5 bg-slate-50 rounded-2xl border border-slate-200/90 space-y-3 hover:border-slate-300 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            {rev.userAvatar ? (
                              <img src={rev.userAvatar} alt={rev.userName} className="w-9 h-9 rounded-full object-cover border border-slate-300" />
                            ) : (
                              <div className="w-9 h-9 rounded-full bg-emerald-800 text-amber-300 font-extrabold text-xs flex items-center justify-center">
                                {rev.userName.charAt(0)}
                              </div>
                            )}

                            <div>
                              <p className="font-bold text-xs text-slate-900">{rev.userName}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                {rev.isVerifiedPurchase && (
                                  <span className="text-[10px] text-emerald-800 font-bold bg-emerald-100/80 px-2 py-0.5 rounded-md flex items-center gap-1">
                                    <Check className="w-3 h-3 text-emerald-700" />
                                    Verified Buyer
                                  </span>
                                )}
                                <span className="text-[10px] text-slate-400">{rev.date}</span>
                              </div>
                            </div>
                          </div>

                          {/* Star rating display */}
                          <div className="flex items-center text-amber-400 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} 
                              />
                            ))}
                          </div>
                        </div>

                        {/* Comment text */}
                        <p className="text-xs text-slate-800 leading-relaxed font-normal pt-1">
                          {rev.comment}
                        </p>

                        {/* Helpful footer button */}
                        <div className="flex items-center justify-between border-t border-slate-200/60 pt-2 text-[11px] text-slate-500">
                          <span>এই রিভিউটি আপনার উপকারে এসেছে?</span>
                          <button
                            onClick={() => handleVoteHelpful(rev.id)}
                            className="flex items-center gap-1 text-slate-700 font-bold hover:text-emerald-800 transition-colors cursor-pointer bg-white px-2.5 py-1 rounded-md border border-slate-200"
                          >
                            <ThumbsUp className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Helpful ({helpfulVotes[rev.id] || 0})</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}
        </div>
      </section>

    </div>
  );
};

