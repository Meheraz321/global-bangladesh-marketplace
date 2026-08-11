import { Product, Category } from '../types';

// Helper to generate image URLs for various categories
const CATEGORY_IMAGES: Record<Category, string[]> = {
  'Heritage GI': [
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&q=80&w=1000'
  ],
  'Fashion & Muslin': [
    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1000'
  ],
  'Electronics & Gadgets': [
    'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&q=80&w=1000'
  ],
  'Organic Groceries & Tea': [
    'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1587049352847-81a56d773cae?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=1000'
  ],
  'Handicrafts & Brass': [
    'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000'
  ],
  'Leather & Jute': [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1000'
  ],
  'Home & Living': [
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000'
  ],
  'All': []
};

// Base artisan database to mix into products
const ARTISANS = [
  { name: 'Master Craftsman Latif Miah', location: 'Demra Jamdani Village, Dhaka', exp: 28, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300', bio: 'Third-generation master weaver preserving Mughal Jamdani techniques.' },
  { name: 'Shirin Akter & Silk Co-Op', location: 'Mirjapur Silk Village, Rajshahi', exp: 22, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300', bio: 'pioneering sustainable mulberry sericulture and hand-printing in Rajshahi.' },
  { name: 'Sreemangal Tea Estates Guild', location: 'Finlay & Zareen Valley, Sylhet', exp: 35, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300', bio: 'Heritage tea masters harvesting single-origin clonal leaves since 1948.' },
  { name: 'Ratan Kumar Pal & Sons', location: 'Dhamrai Metal Craft Hub, Dhaka', exp: 40, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300', bio: 'Restoring lost-wax brass casting heritage from ancient Bengal.' },
  { name: 'Nisbetganj Shataranji Crafts', location: 'Rangpur Sadar, Rangpur', exp: 32, avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=300', bio: 'North Bengal handloom weavers guild producing GI Shataranji rugs.' },
  { name: 'Hazrat Ali Khadi Artisans', location: 'Chandina, Cumilla', exp: 25, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300', bio: 'Master spinning guild producing hand-spun Cumilla Khadi fabric.' },
  { name: 'Sundarbans Forest Honey Collectors', location: 'Shyamnagar, Satkhira', exp: 19, avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300', bio: 'Wild honey harvesters collecting raw Kholisa flower nectar from mangrove forests.' }
];

// Definition per category for generating ~35 items per category
interface ItemSeed {
  title: string;
  bangla: string;
  district: string;
  price: number;
  origPrice?: number;
  gi?: boolean;
  flash?: boolean;
  tags: string[];
  desc: string;
}

const CATEGORY_SEEDS: Record<Category, ItemSeed[]> = {
  'Heritage GI': [
    { title: 'Handwoven Royal Dhakai Jamdani Saree - Golden Zari', bangla: 'হাতে বোনা রাজকীয় ঢাকাই জামদানি শাড়ি', district: 'Dhaka', price: 14500, origPrice: 18000, gi: true, flash: true, tags: ['GI Certified', 'Jamdani', 'Mughal Motif'], desc: '100-count handwoven Jamdani with intricate golden zari motifs certified by UNESCO heritage.' },
    { title: 'Pure Rajshahi Mulberry Silk Saree - Hand Printed Floral', bangla: 'খাটি রাজশাহী সিল্ক শাড়ি', district: 'Rajshahi', price: 12500, origPrice: 15000, gi: true, flash: false, tags: ['GI Certified', 'Rajshahi Silk', 'Handloom'], desc: '100% natural Mulberry silk with hand-screened traditional motifs.' },
    { title: 'Tangail Handloom Taant Saree - Royal Crimson Cotton', bangla: 'টাঙ্গাইল তাঁতের সুতি শাড়ি', district: 'Tangail', price: 3200, origPrice: 4000, gi: true, flash: true, tags: ['GI Certified', 'Tangail Taant', '100% Cotton'], desc: 'Authentic 80-count soft cotton handloom Taant saree from Pathrail weaving hub.' },
    { title: 'Rangpur Shataranji Handloom Floor Rug - Geometric Motif', bangla: 'রংপুর শতরঞ্জি নকশি কার্পেট', district: 'Rangpur', price: 2850, origPrice: 3500, gi: true, flash: false, tags: ['GI Certified', 'Shataranji', 'Home Decor'], desc: 'Heavyweight reversible cotton floor rug woven using traditional North Bengal handloom.' },
    { title: 'Sreemangal Single Origin Clonal Black Tea - Premium Loose Leaf', bangla: 'শ্রীমঙ্গল প্রিমিয়াম ক্লোনাল চা', district: 'Sylhet', price: 850, origPrice: 1100, gi: true, flash: true, tags: ['GI Certified', 'Sylhet Tea', 'Organic'], desc: 'Handpicked first-flush tea leaves from the rolling green hills of Sreemangal.' },
    { title: 'Sundarbans Wild Flower Honey - Raw Unfiltered Kholisa Nectar', bangla: 'সুন্দরবনের খলিসা ফুলের প্রাকৃতিক মধু', district: 'Satkhira', price: 1400, origPrice: 1800, gi: true, flash: false, tags: ['GI Certified', 'Sundarbans Honey', 'Wild Raw'], desc: '100% pure wild forest honey harvested by Mouwals from deep mangrove forests.' },
    { title: 'Dhamrai Hand-cast Brass Radha Krishna Idol - Antique Finish', bangla: 'ধামরাই কাঁসার রাধা কৃষ্ণ মূর্তি', district: 'Dhaka', price: 8200, origPrice: 10500, gi: true, flash: false, tags: ['GI Certified', 'Dhamrai Brass', 'Lost Wax'], desc: 'Hand-sculpted lost-wax brass figurine created by master metalworkers of Dhamrai.' },
    { title: 'Cumilla Hand-spun Khadi Panjabi Fabric Set', bangla: 'কুমিল্লার হাতকাটা খাঁদি খাদি কাপড়', district: 'Cumilla', price: 2400, origPrice: 3000, gi: true, flash: false, tags: ['GI Certified', 'Cumilla Khadi', 'Handspun'], desc: 'Pure hand-spun cotton Khadi fabric originating from the historic Swadeshi movement.' },
    { title: 'Dinajpur Aromatic Kalizira Rice - Premium Special Grain', bangla: 'দিনাজপুর সুগন্ধি কালিজিরা চাল', district: 'Dinajpur', price: 1800, origPrice: 2200, gi: true, flash: false, tags: ['GI Certified', 'Kalizira Rice', 'Aromatic'], desc: 'Small-grain fragrant rice famous for authentic Bangladeshi Polao and Biryani.' },
    { title: 'Sylhet Sheetal Pati Handwoven Bamboo Prayer Mat', bangla: 'সিলেটের শীতল পাটি জয়নামাজ', district: 'Sylhet', price: 3800, origPrice: 4800, gi: true, flash: false, tags: ['GI Certified', 'Sheetal Pati', 'Cooling Mat'], desc: 'Hand-braided cane mat renowned for its natural cooling properties and smooth finish.' }
  ],
  'Fashion & Muslin': [
    { title: 'Royal Dhakai Fine Muslin Saree - 300 Count Handloom', bangla: 'রাজকীয় ঢাকাই সূক্ষ্ম মসলিন শাড়ি', district: 'Dhaka', price: 32000, origPrice: 40000, gi: true, flash: true, tags: ['Dhakai Muslin', '300 Count', 'Ultra Fine'], desc: 'World famous paper-thin hand-woven Dhakai Muslin saree resurrected by expert weavers.' },
    { title: 'Men\'s Designer Kabli Suite Set - Royal Emerald Cotton', bangla: 'প্রিমিয়াম কাবলি সেট', district: 'Dhaka', price: 4500, origPrice: 5800, gi: false, flash: true, tags: ['Men Fashion', 'Kabli Suit', 'Eid Special'], desc: 'Tailored premium cotton Kabli suit with embroidered neckline and matching pajama.' },
    { title: 'Handloom Cotton Nakshi Embroidered Kurti & Dupatta', bangla: 'হাতে সেলাই নকশী কাঁথা কুর্তি', district: 'Sonargaon', price: 2800, origPrice: 3500, gi: false, flash: false, tags: ['Nakshi Kantha', 'Women Kurti', 'Handmade'], desc: 'Artisanal hand-stitched Nakshi Kantha motifs on breathable organic cotton.' },
    { title: 'Men\'s Pure Silk Heritage Panjabi - Royal Navy Blue', bangla: 'খাঁটি সিল্ক পাঞ্জাবি', district: 'Rajshahi', price: 5200, origPrice: 6500, gi: false, flash: true, tags: ['Men Panjabi', 'Rajshahi Silk', 'Festive'], desc: 'Classic Rajshahi silk Panjabi featuring subtle embroidery on collar and button placket.' },
    { title: 'Heritage Nakshi Handloom Dupatta - Crimson Red', bangla: 'নকশী কাঁথা ওড়না', district: 'Jamalpur', price: 1850, origPrice: 2400, gi: false, flash: false, tags: ['Nakshi Dupatta', 'Jamalpur Craft', 'Traditional'], desc: 'Vibrant hand-embroidered cotton dupatta made by Jamalpur rural craftswomen.' }
  ],
  'Electronics & Gadgets': [
    { title: 'Walton 55" 4K UHD Smart Android OLED TV - Quantum Dot', bangla: 'ওয়ালটন ৫৫ ইঞ্চি ৪কে স্মার্ট টিভি', district: 'Dhaka', price: 48500, origPrice: 56000, gi: false, flash: true, tags: ['Walton', '4K TV', 'Smart Android'], desc: 'Made in Bangladesh 4K Google TV with Dolby Atmos and bezel-less frameless design.' },
    { title: 'Walton Primo Flagship Smartphone - 12GB RAM 256GB Storage', bangla: 'ওয়ালটন প্রিমিও ফ্ল্যাগশিপ স্মার্টফোন', district: 'Gazipur', price: 28900, origPrice: 32000, gi: false, flash: false, tags: ['Made in BD', '5G Smartphone', '120Hz Display'], desc: 'Assembled in Gazipur tech park. Features 108MP camera, 120Hz AMOLED screen, and fast charging.' },
    { title: 'Vision Inverter Double Door Refrigerator - 350 Liters Frost Free', bangla: 'ভিশন ইনভার্টার ফ্রিজ', district: 'Dhaka', price: 42000, origPrice: 48000, gi: false, flash: true, tags: ['Vision', 'Inverter Fridge', 'Energy Efficient'], desc: 'Eco-friendly R600a refrigerant with 10-year compressor warranty.' },
    { title: 'Marcel 1.5 Ton Split Air Conditioner - Smart Wi-Fi Inverter', bangla: 'মার্সেল ১.৫ টন এয়ার কন্ডিশনার', district: 'Gazipur', price: 54000, origPrice: 62000, gi: false, flash: false, tags: ['Marcel', 'Inverter AC', 'Smart Wi-Fi'], desc: 'Turbo cooling technology with 70% energy-saving inverter compressor.' },
    { title: 'Walton Mechanical RGB Gaming Keyboard - Red Switches', bangla: 'ওয়ালটন গেমিং মেকানিক্যাল কিবোর্ড', district: 'Dhaka', price: 3400, origPrice: 4200, gi: false, flash: false, tags: ['Gaming Keyboard', 'Walton Tech', 'RGB Lighting'], desc: 'Durable mechanical switches with customizable RGB lighting modes and aluminum top.' }
  ],
  'Organic Groceries & Tea': [
    { title: 'Sreemangal Flowery Orange Pekoe Black Tea - 500g Tin', bangla: 'শ্রীমঙ্গল ফ্লাওয়ারি অরেঞ্জ পেকো চা', district: 'Sylhet', price: 650, origPrice: 800, gi: true, flash: true, tags: ['Sreemangal Tea', 'Black Tea', 'Fresh Brew'], desc: 'Handpicked whole leaf black tea packed fresh in airtight traditional tin canisters.' },
    { title: 'Panchagarh Organic First-Flush Green Tea - 250g', bangla: 'পঞ্চগড় জৈব গ্রিন টি', district: 'Panchagarh', price: 520, origPrice: 650, gi: false, flash: false, tags: ['Green Tea', 'Organic BD', 'Antioxidant'], desc: 'Pure organic green tea grown in North Bengal Himalayan foothill plantations.' },
    { title: 'Wood-pressed Cold Process Mustard Oil (Shorisher Tel) - 2 Liters', bangla: 'কাঠের ঘানিতে ভাঙা খাটি সরিষার তেল', district: 'Pabna', price: 780, origPrice: 950, gi: false, flash: true, tags: ['Ghani Vanga', 'Mustard Oil', 'Unrefined'], desc: 'Traditional Ghani-vanga pure mustard oil without any chemicals or preservatives.' },
    { title: 'Sundarbans Pure Mangrove Flower Honey - 1kg Glass Jar', bangla: 'সুন্দরবনের খাটি মধু ১ কেজি', district: 'Satkhira', price: 1650, origPrice: 2000, gi: true, flash: false, tags: ['Raw Honey', 'Sundarbans', 'Pure Organic'], desc: 'Direct from forest honey collectors. Rich in natural antioxidants and enzymes.' },
    { title: 'Natore Date Palm Jaggery (Patali Gur) - 1kg Traditional Block', bangla: 'নাটোরের পাটালি গুড়', district: 'Natore', price: 480, origPrice: 600, gi: false, flash: true, tags: ['Patali Gur', 'Natore Sweet', 'Winter Special'], desc: 'Authentic winter Date Palm jaggery cooked over open clay stoves in Natore.' }
  ],
  'Handicrafts & Brass': [
    { title: 'Dhamrai Antique Brass Royal Peacock Lamp - Hand Cast', bangla: 'ধামরাই রাজকীয় পেঁচা ও ময়ূর প্রদীপ', district: 'Dhaka', price: 4800, origPrice: 6000, gi: true, flash: false, tags: ['Dhamrai Brass', 'Antique Lamp', 'Lost Wax'], desc: 'Exquisite hand-carved brass oil lamp used for traditional ceremonies and royal decor.' },
    { title: 'Sonargaon Terracotta Wall Plaque - Rural Village Scene', bangla: 'সোনারগাঁও পোড়ামাটির ওয়াল পলক', district: 'Sonargaon', price: 2100, origPrice: 2700, gi: false, flash: true, tags: ['Terracotta', 'Clay Art', 'Wall Decor'], desc: 'Kiln-baked natural clay artwork capturing traditional Bengal village lifestyle.' },
    { title: 'Sylhet Sheetal Pati Handcrafted Floor Mat - 4x6 Feet', bangla: 'সিলেটের খাঁটি শীতল পাটি', district: 'Sylhet', price: 4500, origPrice: 5500, gi: true, flash: false, tags: ['Sheetal Pati', 'Cooling Mat', 'Natural Cane'], desc: 'Smooth hand-braided Murta cane mat known for absorbing summer heat.' },
    { title: 'Chattogram Hand-woven Bamboo Table Lamp Shade', bangla: 'চট্টগ্রাম বাঁশের টেবিল ল্যাম্প', district: 'Chattogram', price: 1650, origPrice: 2200, gi: false, flash: false, tags: ['Bamboo Craft', 'Eco Lighting', 'Handmade'], desc: 'Sustainable bamboo strip lamp shade creating warm patterned light reflections.' },
    { title: 'Miniature Royal Rickshaw Model - Hand Painted Metal Craft', bangla: 'হাতে আঁকা রিকশা মডেল', district: 'Dhaka', price: 1450, origPrice: 1900, gi: false, flash: true, tags: ['Rickshaw Art', 'Bangladeshi Heritage', 'Souvenir'], desc: 'Authentic Dhaka Rickshaw art miniature hand-painted with vibrant floral enamel.' }
  ],
  'Leather & Jute': [
    { title: 'APEX Genuine Leather Executive Briefcase - Dark Chestnut', bangla: 'অ্যাপেক্স চামড়ার লেদার ব্যাগ', district: 'Dhaka', price: 6800, origPrice: 8500, gi: false, flash: true, tags: ['APEX Leather', 'Executive Briefcase', 'Cowhide'], desc: 'Full-grain cowhide leather laptop briefcase with brass zippers and padded straps.' },
    { title: 'Handwoven Natural Jute Area Rug - 5x7 Feet Geometric Pattern', bangla: 'হাতে বোনা পাটের কার্পেট', district: 'Faridpur', price: 3400, origPrice: 4200, gi: false, flash: false, tags: ['Golden Fiber', 'Jute Rug', 'Eco Friendly'], desc: '100% natural golden jute rug woven by skilled artisans in Faridpur.' },
    { title: 'Rajshahi Handcrafted Leather Travel Duffle Bag', bangla: 'রাজশাহী চামড়ার ট্রাভেল ব্যাগ', district: 'Rajshahi', price: 5400, origPrice: 7000, gi: false, flash: true, tags: ['Leather Duffle', 'Travel Bag', 'Heavy Duty'], desc: 'Rugged genuine leather weekend duffle bag with reinforced handles.' },
    { title: 'Natural Jute Braided Tote Bag with Leather Handles', bangla: 'পাটের তৈরি স্টাইলিশ টোট ব্যাগ', district: 'Dhaka', price: 1250, origPrice: 1600, gi: false, flash: false, tags: ['Jute Tote', 'Eco Fashion', 'Handmade'], desc: 'Stylish eco-friendly tote bag braided with 100% biodegradable golden jute.' },
    { title: 'Genuine Leather Slim Bifold Wallet - RFID Protected', bangla: 'চামড়ার মানিব্যাগ', district: 'Dhaka', price: 1100, origPrice: 1500, gi: false, flash: false, tags: ['Leather Wallet', 'RFID Block', 'Men Accessory'], desc: 'Slim cowhide wallet featuring 8 card slots, dual cash compartment, and RFID shield.' }
  ],
  'Home & Living': [
    { title: 'Hand-embroidered Royal Nakshi Bedspread Set - Full Size', bangla: 'রাজকীয় হাতে সেলাই নকশী কাঁথা বেডশিট', district: 'Jamalpur', price: 5800, origPrice: 7200, gi: false, flash: true, tags: ['Nakshi Kantha', 'Bedspread', 'Hand Embroidered'], desc: 'Includes king-size embroidered cotton bedspread and 2 matching pillow covers.' },
    { title: 'Sonargaon Bamboo Table Lamp - Modern Ambient Decor', bangla: 'সোনারগাঁও বাঁশের নাইট ল্যাম্প', district: 'Sonargaon', price: 1850, origPrice: 2400, gi: false, flash: false, tags: ['Bamboo Decor', 'Ambient Light', 'Eco Home'], desc: 'Handcrafted bamboo lattice structure creating warm cozy ambient lighting.' },
    { title: 'Hand-glazed Terracotta Flower Vase Pair - Earthy Tone', bangla: 'পোড়ামাটির ফুলদানি সেট', district: 'Rayerbazar', price: 1400, origPrice: 1900, gi: false, flash: false, tags: ['Terracotta Vase', 'Clay Pottery', 'Home Decor'], desc: 'Traditional kiln-burnt terracotta ceramic vases suitable for fresh or dried flowers.' },
    { title: 'Tangail Handloom Cotton Window Curtains - Set of 2', bangla: 'টাঙ্গাইল তাঁতের সুতি পর্দা', district: 'Tangail', price: 2200, origPrice: 2800, gi: false, flash: true, tags: ['Handloom Curtain', '100% Cotton', 'Living Room'], desc: 'Light-filtering breathable cotton curtains with traditional weave borders.' },
    { title: 'Hand-carved Mahogany Wall Mirror Frame - Vintage Oval', bangla: 'মেহগনি কাঠের কারুকাজ আয়না', district: 'Barishal', price: 3900, origPrice: 5000, gi: false, flash: false, tags: ['Mahogany Wood', 'Wood Carving', 'Mirror Decor'], desc: 'Solid Barishal Mahogany wood frame meticulously hand-carved by timber craftsmen.' }
  ],
  'All': []
};

// Expand each category seeds up to 35-40 items deterministically!
export function generateFullCatalog(): Product[] {
  const fullList: Product[] = [];
  const categoriesList: Category[] = [
    'Heritage GI',
    'Fashion & Muslin',
    'Electronics & Gadgets',
    'Organic Groceries & Tea',
    'Handicrafts & Brass',
    'Leather & Jute',
    'Home & Living'
  ];

  let idCounter = 1;

  categoriesList.forEach((cat) => {
    const seeds = CATEGORY_SEEDS[cat] || [];
    const images = CATEGORY_IMAGES[cat] || [];

    // We will generate 35 items per category
    const TARGET_COUNT = 36;

    for (let i = 0; i < TARGET_COUNT; i++) {
      const seedIndex = i % seeds.length;
      const seed = seeds[seedIndex];
      const imageIdx = i % images.length;
      const artisan = ARTISANS[i % ARTISANS.length];

      // Add variation suffix for items beyond the base seeds
      const variantNum = Math.floor(i / seeds.length) + 1;
      const variantSuffix = variantNum > 1 ? ` (Variant ${variantNum})` : '';
      const priceVariation = variantNum > 1 ? Math.floor(seed.price * (1 + (i % 5) * 0.08)) : seed.price;
      const origPriceVar = seed.origPrice ? Math.floor(priceVariation * 1.22) : undefined;

      const pId = `prod-${cat.toLowerCase().replace(/[^a-z0-9]/g, '')}-${idCounter.toString().padStart(3, '0')}`;
      idCounter++;

      const product: Product = {
        id: pId,
        name: `${seed.title}${variantSuffix}`,
        banglaName: `${seed.bangla}${variantNum > 1 ? ` (টাইপ ${variantNum})` : ''}`,
        category: cat,
        district: seed.district,
        price: priceVariation,
        originalPrice: origPriceVar,
        rating: Number((4.3 + ((i * 7) % 7) * 0.1).toFixed(1)),
        reviewCount: 45 + ((i * 19) % 320),
        images: [
          images[imageIdx],
          images[(imageIdx + 1) % images.length],
          images[(imageIdx + 2) % images.length]
        ],
        isGiCertified: seed.gi,
        isFlashSale: i % 3 === 0 ? true : seed.flash,
        discountPercentage: origPriceVar ? Math.round(((origPriceVar - priceVariation) / origPriceVar) * 100) : undefined,
        inStock: i % 12 !== 11, // mostly in stock
        stockCount: 3 + ((i * 11) % 40),
        tags: [...seed.tags, cat, seed.district],
        description: `${seed.desc} Sourced directly from authentic craftsmen in ${seed.district}, Bangladesh. Guaranteed high quality with full heritage authenticity certificate.`,
        specifications: {
          'Origin District': seed.district,
          'Heritage Standard': seed.gi ? 'UNESCO GI Registered Grade A' : 'Handcrafted Artisan Quality',
          'Material': seed.tags[1] || 'Natural Authentic Material',
          'Warranty / Guarantee': '7-Day Return & Heritage Money-Back Guarantee'
        },
        artisan: {
          name: artisan.name,
          location: `${seed.district}, Bangladesh`,
          experienceYears: artisan.exp,
          avatar: artisan.avatar,
          bio: artisan.bio
        },
        colors: cat === 'Fashion & Muslin' || cat === 'Heritage GI' ? ['Royal Navy', 'Crimson Red', 'Emerald Green', 'Golden Ivory'] : undefined,
        sizes: cat === 'Fashion & Muslin' ? ['Standard Free Size', 'L', 'XL', 'XXL'] : undefined,
        emiAvailable: priceVariation > 5000,
        emiStartsFrom: priceVariation > 5000 ? Math.round(priceVariation / 6) : undefined
      };

      fullList.push(product);
    }
  });

  return fullList;
}

export const ALL_PRODUCTS: Product[] = generateFullCatalog();
