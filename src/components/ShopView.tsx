import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  Grid, 
  List, 
  SlidersHorizontal, 
  X, 
  Star, 
  ShieldCheck, 
  ShoppingBag, 
  Heart, 
  ChevronDown, 
  Check, 
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { Product, ViewMode, FilterState, Category } from '../types';
import { MOCK_PRODUCTS, POPULAR_DISTRICTS } from '../data/mockData';

interface ShopViewProps {
  products: Product[];
  onNavigate: (view: ViewMode) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  selectedCategory: Category;
  onCategorySelect: (cat: Category) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isAdminActive?: boolean;
  onOpenAddProduct?: () => void;
  onEditProduct?: (p: Product) => void;
  onDeleteProduct?: (pId: string) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  products,
  onNavigate,
  onSelectProduct,
  onAddToCart,
  selectedCategory,
  onCategorySelect,
  searchQuery,
  onSearchChange,
  isAdminActive = false,
  onOpenAddProduct,
  onEditProduct,
  onDeleteProduct
}) => {
  const [layoutMode, setLayoutMode] = useState<'grid-4' | 'grid-3' | 'list'>('grid-3');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter state
  const [filters, setFilters] = useState<FilterState>({
    category: selectedCategory,
    searchQuery: searchQuery,
    minPrice: 0,
    maxPrice: 80000,
    districts: [],
    minRating: 0,
    inStockOnly: false,
    giCertifiedOnly: false,
    expressDeliveryOnly: false,
    sortBy: 'featured'
  });

  // Sync category if changed from header
  React.useEffect(() => {
    setFilters(prev => ({ ...prev, category: selectedCategory }));
  }, [selectedCategory]);

  // Sync search if changed from header
  React.useEffect(() => {
    setFilters(prev => ({ ...prev, searchQuery: searchQuery }));
  }, [searchQuery]);

  const categoriesList: Category[] = [
    'All',
    'Heritage GI',
    'Fashion & Muslin',
    'Electronics & Gadgets',
    'Organic Groceries & Tea',
    'Handicrafts & Brass',
    'Leather & Jute',
    'Home & Living'
  ];

  const handleDistrictToggle = (district: string) => {
    setFilters(prev => {
      const exists = prev.districts.includes(district);
      return {
        ...prev,
        districts: exists 
          ? prev.districts.filter(d => d !== district)
          : [...prev.districts, district]
      };
    });
  };

  const handleResetFilters = () => {
    setFilters({
      category: 'All',
      searchQuery: '',
      minPrice: 0,
      maxPrice: 80000,
      districts: [],
      minRating: 0,
      inStockOnly: false,
      giCertifiedOnly: false,
      expressDeliveryOnly: false,
      sortBy: 'featured'
    });
    onCategorySelect('All');
    onSearchChange('');
  };

  // Filter logic
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      // Category filter
      if (filters.category !== 'All' && p.category !== filters.category) return false;
      
      // Search query
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchBangla = p.banglaName?.toLowerCase().includes(q);
        const matchDesc = p.description.toLowerCase().includes(q);
        const matchTag = p.tags.some(t => t.toLowerCase().includes(q));
        if (!matchName && !matchBangla && !matchDesc && !matchTag) return false;
      }

      // Price range
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;

      // District
      if (filters.districts.length > 0 && !filters.districts.includes(p.district)) return false;

      // Rating
      if (filters.minRating > 0 && p.rating < filters.minRating) return false;

      // Toggles
      if (filters.inStockOnly && !p.inStock) return false;
      if (filters.giCertifiedOnly && !p.isGiCertified) return false;

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-low') return a.price - b.price;
      if (filters.sortBy === 'price-high') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-1">
            <span>Marketplace</span>
            <span>/</span>
            <span className="text-emerald-800">{filters.category}</span>
          </div>
          <h1 className="text-2xl font-serif font-black text-slate-900">
            Curated Bangladeshi Collections
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Discover authentic GI heritage products, artisan crafts, luxury fashion & national electronics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden flex items-center gap-2 bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters ({filters.districts.length + (filters.giCertifiedOnly ? 1 : 0)})</span>
          </button>
        </div>
      </div>

      {/* Main Grid with Sidebar */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT SIDEBAR FILTERS */}
        <aside className={`lg:col-span-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-6 ${showMobileFilters ? 'block fixed inset-0 z-50 overflow-y-auto p-6 bg-white' : 'hidden lg:block'}`}>
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2 font-serif font-black text-sm text-slate-900">
              <Filter className="w-4 h-4 text-emerald-700" />
              <span>Refine Search</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={handleResetFilters}
                className="text-[11px] font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
              {showMobileFilters && (
                <button 
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 text-slate-500 hover:text-slate-900"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Category</h3>
            <div className="space-y-1">
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    onCategorySelect(cat);
                    setFilters(prev => ({ ...prev, category: cat }));
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                    filters.category === cat
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{cat}</span>
                  {filters.category === cat && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <div className="flex justify-between items-center text-xs">
              <h3 className="font-extrabold text-slate-900 uppercase tracking-wider">Price Range</h3>
              <span className="font-mono font-bold text-emerald-800">৳{filters.maxPrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="500"
              max="80000"
              step="500"
              value={filters.maxPrice}
              onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-bold">
              <span>৳500</span>
              <span>৳80,000</span>
            </div>
          </div>

          {/* District Selector */}
          <div className="space-y-2.5 pt-4 border-t border-slate-200">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Origin District</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {POPULAR_DISTRICTS.map((dist) => (
                <label 
                  key={dist}
                  className="flex items-center gap-2 text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={filters.districts.includes(dist)}
                    onChange={() => handleDistrictToggle(dist)}
                    className="rounded-md text-emerald-700 focus:ring-emerald-600 accent-emerald-700"
                  />
                  <span>{dist}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Customer Rating */}
          <div className="space-y-2 pt-4 border-t border-slate-200">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Minimum Rating</h3>
            <div className="space-y-1.5">
              {[4.5, 4.0, 3.5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setFilters(prev => ({ ...prev, minRating: prev.minRating === rating ? 0 : rating }))}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-between transition-colors ${
                    filters.minRating === rating ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{rating}★ & Above</span>
                  </div>
                  {filters.minRating === rating && <Check className="w-3.5 h-3.5 text-amber-800" />}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-3 pt-4 border-t border-slate-200 text-xs">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                GI Certified Only
              </span>
              <input
                type="checkbox"
                checked={filters.giCertifiedOnly}
                onChange={(e) => setFilters(prev => ({ ...prev, giCertifiedOnly: e.target.checked }))}
                className="w-4 h-4 rounded-md accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-bold text-slate-800">In Stock Items Only</span>
              <input
                type="checkbox"
                checked={filters.inStockOnly}
                onChange={(e) => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                className="w-4 h-4 rounded-md accent-emerald-700 cursor-pointer"
              />
            </label>
          </div>
        </aside>

        {/* RIGHT CATALOG CONTENT */}
        <main className="lg:col-span-9 space-y-4">
          
          {/* Active Filter Pills & Layout Controls */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
            
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500">
                Showing <strong className="text-slate-900">{filteredProducts.length}</strong> items
              </span>

              {filters.category !== 'All' && (
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  {filters.category}
                  <X 
                    className="w-3 h-3 cursor-pointer hover:text-emerald-900" 
                    onClick={() => {
                      onCategorySelect('All');
                      setFilters(p => ({ ...p, category: 'All' }));
                    }}
                  />
                </span>
              )}

              {filters.districts.map(d => (
                <span key={d} className="bg-slate-200 text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  District: {d}
                  <X 
                    className="w-3 h-3 cursor-pointer hover:text-slate-900" 
                    onClick={() => handleDistrictToggle(d)}
                  />
                </span>
              ))}

              {filters.giCertifiedOnly && (
                <span className="bg-amber-100 text-amber-900 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  GI Certified
                  <X 
                    className="w-3 h-3 cursor-pointer" 
                    onClick={() => setFilters(p => ({ ...p, giCertifiedOnly: false }))}
                  />
                </span>
              )}
            </div>

            {/* Sorting & Grid Layout Switcher */}
            <div className="flex items-center gap-3 shrink-0">
              {/* Sorting */}
              <div className="flex items-center gap-1 text-xs">
                <span className="text-slate-500 font-medium">Sort:</span>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                  aria-label="Sort products by"
                  className="bg-slate-100 border border-slate-300 rounded-xl px-2.5 py-1.5 font-bold text-slate-800 focus:outline-hidden cursor-pointer"
                >
                  <option value="featured">Featured / Best Match</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              {/* View Buttons */}
              <div className="hidden sm:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  onClick={() => setLayoutMode('grid-3')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    layoutMode === 'grid-3' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-900'
                  }`}
                  title="3 Column Grid"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayoutMode('list')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    layoutMode === 'list' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-900'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* CATALOG PRODUCT CARDS */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
              <Filter className="w-12 h-12 mx-auto text-slate-300" />
              <h3 className="font-serif font-bold text-slate-800 text-lg">No products match your filter criteria</h3>
              <p className="text-xs text-slate-500">Try adjusting your price range or district origin filters.</p>
              <button
                onClick={handleResetFilters}
                className="bg-emerald-800 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : layoutMode === 'list' ? (
            /* LIST VIEW */
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-center group"
                >
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="w-full sm:w-48 h-36 object-cover rounded-xl border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 space-y-2 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="bg-slate-100 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-md">
                        {product.district}
                      </span>
                      {product.isGiCertified && (
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-700" />
                          GI Certified
                        </span>
                      )}
                    </div>
                    <h3 
                      onClick={() => {
                        onSelectProduct(product);
                        onNavigate('product-detail');
                      }}
                      className="font-serif font-bold text-base text-slate-900 hover:text-emerald-800 cursor-pointer line-clamp-1"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{product.description}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold">{product.rating}</span>
                      <span>({product.reviewCount} reviews)</span>
                    </div>
                  </div>

                  <div className="sm:text-right shrink-0 space-y-2 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                    <p className="text-lg font-black text-emerald-800 font-serif">৳{product.price.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-400">≈ ${(product.price / 115).toFixed(2)} USD</p>
                    <button
                      onClick={() => onAddToCart(product)}
                      className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* GRID VIEW */
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${layoutMode === 'grid-4' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-5`}>
              {filteredProducts.map((product) => (
                <div 
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xl transition-all group flex flex-col justify-between"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1 pointer-events-none">
                      {product.isGiCertified ? (
                        <span className="bg-emerald-800 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-md">
                          <ShieldCheck className="w-3 h-3 text-amber-300" />
                          GI Certified
                        </span>
                      ) : (
                        <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                          {product.district}
                        </span>
                      )}

                      <button className="p-1.5 bg-white/90 backdrop-blur-md hover:bg-white text-rose-600 rounded-full shadow-md pointer-events-auto cursor-pointer transition-transform hover:scale-110">
                        <Heart className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <div className="flex items-center gap-1 text-[11px] text-amber-500 font-bold mb-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{product.rating}</span>
                        <span className="text-slate-400 font-normal">({product.reviewCount})</span>
                      </div>

                      <h3 
                        onClick={() => {
                          onSelectProduct(product);
                          onNavigate('product-detail');
                        }}
                        className="font-serif font-bold text-xs sm:text-sm text-slate-900 hover:text-emerald-800 cursor-pointer line-clamp-2 leading-tight"
                      >
                        {product.name}
                      </h3>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-sm font-black text-emerald-800 font-serif">
                          ৳{product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                          <span className="text-[10px] text-slate-400 line-through block">
                            ৳{product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        {isAdminActive && onEditProduct && (
                          <button
                            onClick={() => onEditProduct(product)}
                            className="bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold px-2 py-1.5 rounded-lg transition-colors cursor-pointer"
                            title="Edit Product"
                          >
                            ✏️
                          </button>
                        )}
                        {isAdminActive && onDeleteProduct && (
                          <button
                            onClick={() => onDeleteProduct(product.id)}
                            className="bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold px-2 py-1.5 rounded-lg transition-colors cursor-pointer"
                            title="Delete Product"
                          >
                            🗑️
                          </button>
                        )}

                        <button
                          onClick={() => onAddToCart(product)}
                          className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-all shadow-2xs flex items-center gap-1 cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </main>

      </div>
    </div>
  );
};
