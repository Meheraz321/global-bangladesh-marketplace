import React, { useState, useEffect } from 'react';
import { X, Plus, Package, Image as ImageIcon, Sparkles, Check, AlertCircle } from 'lucide-react';
import { Product, Category } from '../types';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveProduct: (product: Product) => void;
  initialProduct?: Product | null;
}

const CATEGORIES: Category[] = [
  'Heritage GI',
  'Fashion & Muslin',
  'Electronics & Gadgets',
  'Organic Groceries & Tea',
  'Handicrafts & Brass',
  'Leather & Jute',
  'Home & Living'
];

const DISTRICTS = [
  'Dhaka', 'Rajshahi', 'Sylhet', 'Tangail', 'Rangpur', 'Chattogram', 'Khulna', 
  'Sonargaon', 'Cumilla', 'Pabna', 'Barishal', 'Dinajpur', 'Natore', 'Satkhira', 'Faridpur'
];

export const AddProductModal: React.FC<AddProductModalProps> = ({
  isOpen,
  onClose,
  onSaveProduct,
  initialProduct
}) => {
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    banglaName: '',
    category: 'Heritage GI',
    district: 'Dhaka',
    price: 1500,
    originalPrice: 2000,
    rating: 4.8,
    reviewCount: 1,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000'
    ],
    isGiCertified: true,
    isFlashSale: false,
    inStock: true,
    stockCount: 25,
    tags: ['New Arrival', 'Heritage'],
    description: '100% Authentic Bangladeshi handcrafted product sourced directly from master artisans.',
    specifications: {
      'Origin District': 'Dhaka',
      'Heritage Standard': 'UNESCO Registered GI Grade A',
      'Material': 'Pure Organic Cotton / Silk',
      'Warranty': '7-Day Return Guarantee'
    },
    artisan: {
      name: 'Master Artisan Latif Miah',
      location: 'Demra Jamdani Village, Dhaka',
      experienceYears: 25,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
      bio: 'Third generation weaver preserving ancient Bangladeshi craftsmanship.'
    }
  });

  const [imageInput, setImageInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialProduct) {
      setFormData(initialProduct);
      setImageInput(initialProduct.images.join(', '));
    } else {
      setFormData({
        name: '',
        banglaName: '',
        category: 'Heritage GI',
        district: 'Dhaka',
        price: 1500,
        originalPrice: 2000,
        rating: 4.8,
        reviewCount: 1,
        images: [
          'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000'
        ],
        isGiCertified: true,
        isFlashSale: false,
        inStock: true,
        stockCount: 25,
        tags: ['New Arrival', 'Artisan Handcrafted'],
        description: '100% Authentic Bangladeshi handcrafted product sourced directly from master artisans.',
        specifications: {
          'Origin District': 'Dhaka',
          'Heritage Standard': 'UNESCO Registered GI Grade A',
          'Material': 'Pure Handcrafted Craft',
          'Warranty': '7-Day Return Guarantee'
        },
        artisan: {
          name: 'Master Craftsman',
          location: 'Dhaka, Bangladesh',
          experienceYears: 20,
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
          bio: 'Passionate craftsman keeping Bangladeshi traditions alive.'
        }
      });
      setImageInput('https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000');
    }
  }, [initialProduct, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) {
      setErrorMsg('প্রোডাক্টের নাম (Product Title) আবশ্যক!');
      return;
    }
    if (!formData.price || formData.price <= 0) {
      setErrorMsg('সঠিক মূল্য (Price) প্রদান করুন!');
      return;
    }

    const finalImages = imageInput
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const productToSave: Product = {
      id: initialProduct ? initialProduct.id : `prod-custom-${Date.now()}`,
      name: formData.name || 'New Product',
      banglaName: formData.banglaName || formData.name,
      category: (formData.category as Category) || 'Heritage GI',
      district: formData.district || 'Dhaka',
      price: Number(formData.price),
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
      rating: formData.rating || 4.8,
      reviewCount: formData.reviewCount || 1,
      images: finalImages.length > 0 ? finalImages : [
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000'
      ],
      isGiCertified: !!formData.isGiCertified,
      isFlashSale: !!formData.isFlashSale,
      discountPercentage: formData.originalPrice && formData.price 
        ? Math.round(((formData.originalPrice - formData.price) / formData.originalPrice) * 100) 
        : undefined,
      inStock: formData.inStock ?? true,
      stockCount: Number(formData.stockCount || 10),
      tags: formData.tags || ['Custom Product'],
      description: formData.description || 'Authentic handmade product from Bangladesh.',
      specifications: formData.specifications || {
        'Origin District': formData.district || 'Dhaka',
        'Standard': 'Handcrafted Quality'
      },
      artisan: formData.artisan || {
        name: 'Sonar Bangla Guild',
        location: `${formData.district || 'Dhaka'}, Bangladesh`,
        experienceYears: 15,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
        bio: 'Heritage Artisan Group'
      }
    };

    onSaveProduct(productToSave);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full my-8 shadow-2xl border border-slate-200 relative overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header Bar */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">
                {initialProduct ? 'প্রোডাক্ট এডিট করুন (Edit Product)' : 'নতুন প্রোডাক্ট যোগ করুন (Add New Product)'}
              </h3>
              <p className="text-xs text-slate-400">
                অ্যাডমিন কন্ট্রোল প্যানেল থেকে শপে সরাসরি প্রোডাক্ট যুক্ত করুন
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1 text-slate-800 text-xs">
          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-rose-700 font-bold flex items-center gap-2 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Titles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                প্রোডাক্টের নাম (English Title) *
              </label>
              <input
                type="text"
                required
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Traditional Handwoven Tangail Cotton Saree"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                বাংলা নাম (Bangla Title)
              </label>
              <input
                type="text"
                value={formData.banglaName || ''}
                onChange={(e) => setFormData({ ...formData, banglaName: e.target.value })}
                placeholder="যেমন: টাঙ্গাইল তাঁতের সুতি শাড়ি"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-xs font-semibold"
              />
            </div>
          </div>

          {/* Category & District */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                ক্যাটাগরি (Category) *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-xs font-semibold"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                উৎপত্তি জেলা (Origin District) *
              </label>
              <select
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-xs font-semibold"
              >
                {DISTRICTS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Prices & Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                বিক্রয় মূল্য (Sale Price ৳) *
              </label>
              <input
                type="number"
                min="1"
                required
                value={formData.price || ''}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                placeholder="1500"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-xs font-bold text-emerald-800"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                পূর্বের মূল্য (Original Price ৳)
              </label>
              <input
                type="number"
                value={formData.originalPrice || ''}
                onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value ? Number(e.target.value) : undefined })}
                placeholder="2000"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-xs font-semibold text-slate-500"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                স্টক পরিমাণ (Stock Quantity)
              </label>
              <input
                type="number"
                min="0"
                value={formData.stockCount || 10}
                onChange={(e) => setFormData({ ...formData, stockCount: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-xs font-semibold"
              />
            </div>
          </div>

          {/* Badges / Toggles */}
          <div className="flex flex-wrap items-center gap-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <label className="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isGiCertified}
                onChange={(e) => setFormData({ ...formData, isGiCertified: e.target.checked })}
                className="w-4 h-4 text-emerald-600 rounded-sm focus:ring-emerald-500"
              />
              <span className="flex items-center gap-1 text-emerald-800">
                🏅 GI Certified (ভৌগোলিক নির্দেশক)
              </span>
            </label>

            <label className="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isFlashSale}
                onChange={(e) => setFormData({ ...formData, isFlashSale: e.target.checked })}
                className="w-4 h-4 text-rose-600 rounded-sm focus:ring-rose-500"
              />
              <span className="flex items-center gap-1 text-rose-700">
                ⚡ Flash Sale Item
              </span>
            </label>

            <label className="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.inStock}
                onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                className="w-4 h-4 text-blue-600 rounded-sm focus:ring-blue-500"
              />
              <span className="text-slate-800">
                📦 In Stock (স্টকে আছে)
              </span>
            </label>
          </div>

          {/* Image URLs */}
          <div>
            <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-rose-600" />
              ছবি লিংক (Image URLs, comma separated)
            </label>
            <input
              type="text"
              value={imageInput}
              onChange={(e) => setImageInput(e.target.value)}
              placeholder="https://images.unsplash.com/photo-..., https://..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-xs font-mono"
            />
            <p className="text-[10px] text-slate-500 mt-1">
              একাধিক ছবি যোগ করতে কমা ( , ) ব্যবহার করুন।
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              প্রোডাক্টের বিবরণ (Description)
            </label>
            <textarea
              rows={3}
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detailed description of the artisan product, material, quality, and origin..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-xs"
            />
          </div>

          {/* Artisan Details */}
          <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200/80 space-y-3">
            <h4 className="font-bold text-emerald-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-700" />
              কারিগর তথ্য (Artisan Profile)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={formData.artisan?.name || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  artisan: { ...formData.artisan!, name: e.target.value }
                })}
                placeholder="Artisan Name (e.g. Master Latif Miah)"
                className="w-full px-3 py-2 rounded-lg border border-emerald-300 bg-white text-xs font-semibold"
              />
              <input
                type="number"
                value={formData.artisan?.experienceYears || 20}
                onChange={(e) => setFormData({
                  ...formData,
                  artisan: { ...formData.artisan!, experienceYears: Number(e.target.value) }
                })}
                placeholder="Experience Years (e.g. 25)"
                className="w-full px-3 py-2 rounded-lg border border-emerald-300 bg-white text-xs font-semibold"
              />
            </div>
          </div>

          {/* Modal Actions */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-100 transition-colors cursor-pointer"
            >
              বাতিল (Cancel)
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{initialProduct ? 'পরিবর্তন সংরক্ষণ করুন' : 'প্রোডাক্ট প্রকাশ করুন (Save Product)'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
