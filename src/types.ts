export type Category = 
  | 'All'
  | 'Heritage GI'
  | 'Fashion & Muslin'
  | 'Electronics & Gadgets'
  | 'Organic Groceries & Tea'
  | 'Handicrafts & Brass'
  | 'Leather & Jute'
  | 'Home & Living';

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  isVerifiedPurchase?: boolean;
  userAvatar?: string;
}

export interface Product {
  id: string;
  name: string;
  banglaName?: string;
  category: Category;
  district: string; // e.g., 'Dhakai', 'Rajshahi', 'Sylhet', 'Tangail', 'Sonargaon'
  price: number; // in BDT (৳)
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  isGiCertified?: boolean;
  isFlashSale?: boolean;
  discountPercentage?: number;
  inStock: boolean;
  stockCount: number;
  tags: string[];
  description: string;
  specifications: Record<string, string>;
  artisan: {
    name: string;
    location: string;
    experienceYears: number;
    avatar: string;
    bio: string;
  };
  colors?: string[];
  sizes?: string[];
  emiAvailable?: boolean;
  emiStartsFrom?: number;
  reviews?: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface FilterState {
  category: Category;
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  districts: string[];
  minRating: number;
  inStockOnly: boolean;
  giCertifiedOnly: boolean;
  expressDeliveryOnly: boolean;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';
}

export interface Address {
  id: string;
  title: string;
  recipientName: string;
  phone: string;
  district: string;
  upazila: string;
  addressDetails: string;
  isDefault: boolean;
}

export interface ShippingMethod {
  id: string;
  name: string;
  logo: string;
  deliveryTime: string;
  cost: number;
}

export type PaymentType = 'bkash' | 'nagad' | 'rocket' | 'upay' | 'card' | 'cod';

export interface UserOrder {
  id: string;
  orderDate: string;
  estimatedDelivery: string;
  status: 'confirmed' | 'packed' | 'dispatched' | 'out_for_delivery' | 'delivered';
  items: CartItem[];
  shippingAddress: Address;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentType;
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  rewardPointsEarned: number;
  courierRider?: {
    name: string;
    phone: string;
    rating: number;
    deliveriesCount: number;
    photo: string;
    vehicleNumber: string;
  };
}

export type ViewMode = 
  | 'home' 
  | 'shop' 
  | 'product-detail' 
  | 'checkout' 
  | 'payment' 
  | 'order-tracking' 
  | 'orders'
  | 'login'
  | 'admin';
