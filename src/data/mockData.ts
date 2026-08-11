import { Product, Address, ShippingMethod, UserOrder } from '../types';
import { ALL_PRODUCTS } from './productsData';

export const POPULAR_DISTRICTS = [
  'Dhaka',
  'Rajshahi',
  'Sylhet',
  'Tangail',
  'Rangpur',
  'Chattogram',
  'Khulna',
  'Sonargaon',
  'Cumilla'
];

export const MOCK_PRODUCTS: Product[] = ALL_PRODUCTS;

export const MOCK_ADDRESSES: Address[] = [
  {
    id: 'addr-01',
    title: 'Home (Banani, Dhaka)',
    recipientName: 'Tanvir Hossain',
    phone: '+880 1712-345678',
    district: 'Dhaka',
    upazila: 'Banani',
    addressDetails: 'House 42, Road 11, Block C, Banani, Dhaka-1213',
    isDefault: true
  },
  {
    id: 'addr-02',
    title: 'Gulshan Office',
    recipientName: 'Tanvir Hossain',
    phone: '+880 1819-987654',
    district: 'Dhaka',
    upazila: 'Gulshan',
    addressDetails: 'Level 14, Matrix Tower, South Avenue, Gulshan 2, Dhaka-1212',
    isDefault: false
  }
];

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: 'ship-pathao',
    name: 'Pathao Express Home Delivery',
    logo: '⚡',
    deliveryTime: '24 - 48 Hours (Guaranteed)',
    cost: 60
  },
  {
    id: 'ship-redx',
    name: 'RedX Courier Standard',
    logo: '📦',
    deliveryTime: '2 - 3 Business Days',
    cost: 50
  },
  {
    id: 'ship-pickup',
    name: 'Tejgaon Hub Self Pickup',
    logo: '🏪',
    deliveryTime: 'Ready Today by 3:00 PM',
    cost: 0
  }
];

export const INITIAL_ORDER: UserOrder = {
  id: 'SB-88291',
  orderDate: 'Feb 25, 2026, 09:15 AM',
  estimatedDelivery: 'Today, 12:45 PM (14 mins remaining)',
  status: 'out_for_delivery',
  items: [
    {
      product: MOCK_PRODUCTS[0], // Dhakai Jamdani
      quantity: 1,
      selectedColor: 'Royal Blue Gold',
      selectedSize: 'Standard 12 Haat'
    },
    {
      product: MOCK_PRODUCTS[2], // Sreemangal Tea
      quantity: 2
    }
  ],
  shippingAddress: MOCK_ADDRESSES[0],
  shippingMethod: SHIPPING_METHODS[0],
  paymentMethod: 'bkash',
  subtotal: 16200,
  shippingCost: 60,
  discount: 2200,
  total: 14060,
  rewardPointsEarned: 140,
  courierRider: {
    name: 'Kamal Hossain',
    phone: '+880 1798-112233',
    rating: 4.9,
    deliveriesCount: 1420,
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    vehicleNumber: 'Dhaka Metro L-4812 (Pathao Rider)'
  }
};

export const MOCK_ORDER_HISTORY: UserOrder[] = [
  INITIAL_ORDER,
  {
    id: 'SB-77310',
    orderDate: 'Feb 12, 2026, 03:40 PM',
    estimatedDelivery: 'Delivered on Feb 13, 2026',
    status: 'delivered',
    items: [
      {
        product: MOCK_PRODUCTS[1], // Pure Rajshahi Mulberry Silk Saree
        quantity: 1,
        selectedColor: 'Deep Gold Maroon'
      },
      {
        product: MOCK_PRODUCTS[2], // Sreemangal Tea
        quantity: 1
      }
    ],
    shippingAddress: MOCK_ADDRESSES[0],
    shippingMethod: SHIPPING_METHODS[0],
    paymentMethod: 'nagad',
    subtotal: 12050,
    shippingCost: 60,
    discount: 500,
    total: 11610,
    rewardPointsEarned: 116
  },
  {
    id: 'SB-66492',
    orderDate: 'Jan 28, 2026, 11:20 AM',
    estimatedDelivery: 'Delivered on Jan 29, 2026',
    status: 'delivered',
    items: [
      {
        product: MOCK_PRODUCTS[4], // Walton 55" 4K TV
        quantity: 1
      },
      {
        product: MOCK_PRODUCTS[7], // Brass Sheetal Pati Mat
        quantity: 1
      }
    ],
    shippingAddress: MOCK_ADDRESSES[1],
    shippingMethod: SHIPPING_METHODS[0],
    paymentMethod: 'card',
    subtotal: 51000,
    shippingCost: 0,
    discount: 3000,
    total: 48000,
    rewardPointsEarned: 480
  },
  {
    id: 'SB-55104',
    orderDate: 'Jan 10, 2026, 06:15 PM',
    estimatedDelivery: 'Delivered on Jan 11, 2026',
    status: 'delivered',
    items: [
      {
        product: MOCK_PRODUCTS[3], // Tangail Handloom Cotton Saree
        quantity: 1,
        selectedColor: 'Terracotta Mustard'
      }
    ],
    shippingAddress: MOCK_ADDRESSES[0],
    shippingMethod: SHIPPING_METHODS[0],
    paymentMethod: 'bkash',
    subtotal: 3200,
    shippingCost: 60,
    discount: 0,
    total: 3260,
    rewardPointsEarned: 32
  }
];
