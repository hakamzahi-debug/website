
import { Product, ServiceType, PaymentMethod, MainCategoryDef, WalletTopUpOption } from './types';
import { Gamepad2, Smartphone, Share2, Wifi, Zap } from 'lucide-react';

// --- CONFIGURATION FOR REAL APP ---
export const CONTACT_NUMBER = '6282256802424';
export const CONTACT_MESSAGE = 'Halo Admin Kamz, saya butuh bantuan mengenai pesanan saya.';

// Change this to true ONLY if you have the Node.js backend running
export const USE_REAL_API = false; 

// Your Backend URL (Where server.js is running)
export const API_BASE_URL = 'http://localhost:5000/api'; 

export const SYSTEM_INSTRUCTION = `You are Kamz, the AI assistant for KamzShop. 
Your tone is futuristic, helpful, and enthusiastic.
We offer 5 main services: Top Up Games, Premium Apps, Social Media Boosts (Suntik Sosmed), Data Packages, and Mobile Credit (Pulsa).
Prices are in Indonesian Rupiah (IDR).
Help users navigate these categories. If they want Pulsa, ask for their operator.
Always be polite and keep answers concise.`;

export const MAIN_CATEGORIES: MainCategoryDef[] = [
  {
    id: ServiceType.GAME,
    title: "Top Up Gamer",
    icon: Gamepad2,
    description: "Mobile Legends, FF, PUBG, Genshin, Delta Force",
    gradient: "from-purple-600 to-blue-600"
  },
  {
    id: ServiceType.APP,
    title: "App Premium",
    icon: Smartphone,
    description: "Netflix, Spotify, Canva, YouTube",
    gradient: "from-pink-600 to-rose-600"
  },
  {
    id: ServiceType.SOSMED,
    title: "Suntik Sosmed",
    icon: Share2,
    description: "Instagram, TikTok, Shopee Followers",
    gradient: "from-cyan-600 to-teal-600"
  },
  {
    id: ServiceType.DATA,
    title: "Paket Data",
    icon: Wifi,
    description: "Telkomsel, Indosat, XL, Tri",
    gradient: "from-green-600 to-emerald-600"
  },
  {
    id: ServiceType.PULSA,
    title: "Isi Pulsa",
    icon: Zap,
    description: "Telkomsel, Indosat, Tri, Smartfren, Axis",
    gradient: "from-yellow-600 to-orange-600"
  }
];

// Helper to sort denominations by price
const sortDenoms = (denoms: any[]) => denoms.sort((a, b) => a.price - b.price);

// Note: Images use a prompt-based generation service to ensure relevance to the specific product name.
export const PRODUCTS: Product[] = [
  // --- 1. TOP UP GAMER ---
  {
    id: 'game-mlbb',
    name: 'Mobile Legends',
    type: ServiceType.GAME,
    image: 'https://image.pollinations.ai/prompt/mobile%20legends%20bang%20bang%20logo%20icon%20game%20minimalist',
    description: 'Instant Diamonds & Pass',
    popular: true,
    denominations: sortDenoms([
      { id: 'ml-3', amount: '3 Diamonds', price: 1800 },
      { id: 'ml-5', amount: '5 Diamonds', price: 1950 },
      { id: 'ml-12', amount: '12 Diamonds', price: 3900 },
      { id: 'ml-14', amount: '14 Diamonds', price: 4500 },
      { id: 'ml-18', amount: '18 Diamonds', price: 5500 },
      { id: 'ml-36', amount: '36 Diamonds', price: 10000 },
      { id: 'ml-56', amount: '56 Diamonds', price: 14955 },
      { id: 'ml-74', amount: '74 Diamonds', price: 19499 },
      { id: 'ml-100', amount: '100 Diamonds', price: 24950 },
      { id: 'ml-144', amount: '144 Diamonds', price: 37800 },
      { id: 'ml-344', amount: '344 Diamonds', price: 77500 },
      { id: 'ml-429', amount: '429 Diamonds', price: 102800 },
      { id: 'ml-wdp1', amount: '1x Weekly Diamond Pass', price: 27950, bonus: 'Best Value' },
      { id: 'ml-wdp2', amount: '2x Weekly Diamond Pass', price: 55000 },
      { id: 'ml-wdp3', amount: '3x Weekly Diamond Pass', price: 82955 },
    ])
  },
  {
    id: 'game-ff',
    name: 'Free Fire',
    type: ServiceType.GAME,
    image: 'https://image.pollinations.ai/prompt/free%20fire%20garena%20logo%20icon%20game',
    description: 'Diamonds & Membership',
    popular: true,
    denominations: sortDenoms([
      { id: 'ff-5', amount: '5 Diamonds', price: 1090 },
      { id: 'ff-12', amount: '12 Diamonds', price: 2200 },
      { id: 'ff-50', amount: '50 Diamonds', price: 5633 },
      { id: 'ff-70', amount: '70 Diamonds', price: 8400 },
      { id: 'ff-100', amount: '100 Diamonds', price: 11950 },
      { id: 'ff-140', amount: '140 Diamonds', price: 16200 },
      { id: 'ff-210', amount: '210 Diamonds', price: 24100 },
      { id: 'ff-300', amount: '300 Diamonds', price: 35400 },
      { id: 'ff-355', amount: '355 Diamonds', price: 39900 },
      { id: 'ff-500', amount: '500 Diamonds', price: 55900 },
      { id: 'ff-720', amount: '720 Diamonds', price: 78900 },
      { id: 'ff-1000', amount: '1000 Diamonds', price: 110800 },
      { id: 'ff-lup', amount: 'Level Up Pass', price: 13300 },
      { id: 'ff-wm', amount: 'Membership Mingguan (50dm)', price: 24500 },
      { id: 'ff-bp', amount: 'Booyah Pass', price: 38000 },
    ])
  },
  {
    id: 'game-pubg',
    name: 'PUBG Mobile',
    type: ServiceType.GAME,
    image: 'https://image.pollinations.ai/prompt/pubg%20mobile%20helmet%20level%203%20icon%20logo',
    description: 'UC Top Up',
    denominations: sortDenoms([
      { id: 'pubg-25', amount: '25 UC', price: 8900 },
      { id: 'pubg-35', amount: '35 UC', price: 14800 },
      { id: 'pubg-60', amount: '60 UC', price: 14900 },
      { id: 'pubg-70', amount: '70 UC', price: 26989 },
      { id: 'pubg-100', amount: '100 UC', price: 29400 },
      { id: 'pubg-250', amount: '250 UC', price: 72600 },
      { id: 'pubg-500', amount: '500 UC', price: 117500 },
      { id: 'pubg-elite', amount: 'Elite Pass Plus + Kupon', price: 450800 },
    ])
  },
  {
    id: 'game-genshin',
    name: 'Genshin Impact',
    type: ServiceType.GAME,
    image: 'https://image.pollinations.ai/prompt/genshin%20impact%20paimon%20icon%20logo%20anime',
    description: 'Genesis Crystals',
    denominations: sortDenoms([
      { id: 'gi-60', amount: '60 Crystals', price: 12500 },
      { id: 'gi-330', amount: '300+30 Crystals', price: 64000 },
      { id: 'gi-1090', amount: '980+110 Crystals', price: 180000 },
    ])
  },
  {
    id: 'game-delta',
    name: 'Delta Force',
    type: ServiceType.GAME,
    image: 'https://image.pollinations.ai/prompt/delta%20force%20hawk%20ops%20game%20logo%20tactical%20military',
    description: 'Hawk Ops Credits',
    denominations: sortDenoms([
      { id: 'df-1', amount: '60 Credits', price: 14000 },
      { id: 'df-2', amount: '300 Credits', price: 68000 },
      { id: 'df-3', amount: '980 Credits', price: 195000 },
      { id: 'df-4', amount: 'Battle Pass', price: 150000 },
    ])
  },

  // --- 2. APP PREMIUM ---
  {
    id: 'app-netflix',
    name: 'Netflix Premium',
    type: ServiceType.APP,
    image: 'https://image.pollinations.ai/prompt/netflix%20n%20logo%20red%20black%20icon',
    description: '4K UHD Streaming',
    popular: true,
    denominations: sortDenoms([
      { id: 'nf-1', amount: '1 Month (Sharing - Garansi)', price: 31000 },
      { id: 'nf-2', amount: '1 Month (Private - Garansi)', price: 125000 },
    ])
  },
  {
    id: 'app-canva',
    name: 'Canva Pro',
    type: ServiceType.APP,
    image: 'https://image.pollinations.ai/prompt/canva%20logo%20blue%20purple%20gradient%20icon',
    description: 'Design without limits',
    denominations: sortDenoms([
      { id: 'cnv-1', amount: '1 Month (Team)', price: 5000 },
      { id: 'cnv-2', amount: '1 Year (Private)', price: 25000 },
    ])
  },

  // --- 3. SUNTIK SOSMED (Existing Data Kept) ---
  {
    id: 'sos-ig',
    name: 'Instagram Boost',
    type: ServiceType.SOSMED,
    image: 'https://image.pollinations.ai/prompt/instagram%20camera%20logo%203d%20icon',
    description: 'Followers & Likes',
    denominations: sortDenoms([
      { id: 'ig-1', amount: '100 Likes', price: 5000 },
      { id: 'ig-2', amount: '500 Likes', price: 20000 },
      { id: 'ig-3', amount: '100 Followers (Passive)', price: 10000 },
      { id: 'ig-4', amount: '1000 Followers (Real)', price: 150000 },
    ])
  },
  {
    id: 'sos-tt',
    name: 'TikTok Boost',
    type: ServiceType.SOSMED,
    image: 'https://image.pollinations.ai/prompt/tiktok%20music%20note%20logo%203d%20icon',
    description: 'Views & Followers',
    popular: true,
    denominations: sortDenoms([
      { id: 'tt-1', amount: '1000 Views', price: 5000 },
      { id: 'tt-2', amount: '100 Followers', price: 15000 },
      { id: 'tt-3', amount: '1000 Followers', price: 120000 },
    ])
  },

  // --- 4. PAKET DATA ---
  {
    id: 'data-tsel',
    name: 'Telkomsel Data',
    type: ServiceType.DATA,
    image: 'https://image.pollinations.ai/prompt/telkomsel%20logo%20red%20abstract%20icon',
    description: 'Flash & OMG Packages',
    denominations: sortDenoms([
      { id: 'tsel-d1', amount: '3 GB (7 Hari)', price: 12400 },
      { id: 'tsel-d2', amount: '5 GB (7 Hari)', price: 22000 },
      { id: 'tsel-d3', amount: '8 GB (30 Hari)', price: 38900 },
      { id: 'tsel-d4', amount: '25 GB (30 Hari)', price: 95000 },
    ])
  },
  {
    id: 'data-isat',
    name: 'Indosat Data',
    type: ServiceType.DATA,
    image: 'https://image.pollinations.ai/prompt/indosat%20ooredoo%20logo%20yellow%20red%20icon',
    description: 'Freedom Internet',
    denominations: sortDenoms([
      { id: 'isat-d1', amount: 'Freedom Mini 1 GB (2 Hari)', price: 5900 },
      { id: 'isat-d2', amount: '1.5 GB (1 Hari)', price: 6500 },
      { id: 'isat-d3', amount: '2.5 GB (5 Hari)', price: 12800 },
      { id: 'isat-d4', amount: '4 GB (30 Hari)', price: 23500 },
    ])
  },

  // --- 5. ISI PULSA (Split by Operator) ---
  {
    id: 'pulsa-tsel',
    name: 'Pulsa Telkomsel',
    type: ServiceType.PULSA,
    image: 'https://image.pollinations.ai/prompt/telkomsel%20logo%20icon%20circle',
    description: 'Simpati & AS',
    denominations: sortDenoms([
      { id: 'tsel-2', amount: '2.000', price: 3100 },
      { id: 'tsel-3', amount: '3.000', price: 4200 },
      { id: 'tsel-4', amount: '4.000', price: 5800 },
      { id: 'tsel-10', amount: '10.000', price: 10600 },
      { id: 'tsel-15', amount: '15.000', price: 15300 },
      { id: 'tsel-20', amount: '20.000', price: 20400 },
      { id: 'tsel-25', amount: '25.000', price: 25000 },
      { id: 'tsel-30', amount: '30.000', price: 30200 },
      { id: 'tsel-35', amount: '35.000', price: 35000 },
      { id: 'tsel-40', amount: '40.000', price: 39800 },
      { id: 'tsel-45', amount: '45.000', price: 44850 },
      { id: 'tsel-80', amount: '80.000', price: 70500 },
      { id: 'tsel-100', amount: '100.000', price: 98500 },
    ])
  },
  {
    id: 'pulsa-isat',
    name: 'Pulsa Indosat',
    type: ServiceType.PULSA,
    image: 'https://image.pollinations.ai/prompt/indosat%20logo%20yellow%20icon',
    description: 'IM3 Ooredoo',
    denominations: sortDenoms([
      { id: 'isat-5', amount: '5.000', price: 6950 },
      { id: 'isat-10', amount: '10.000', price: 11900 },
      { id: 'isat-12', amount: '12.000', price: 13400 },
      { id: 'isat-15', amount: '15.000', price: 15950 },
      { id: 'isat-20', amount: '20.000', price: 20800 },
      { id: 'isat-25', amount: '25.000', price: 25800 },
      { id: 'isat-40', amount: '40.000', price: 39800 },
      { id: 'isat-50', amount: '50.000', price: 49000 },
      { id: 'isat-80', amount: '80.000', price: 79000 },
    ])
  },
  {
    id: 'pulsa-tri',
    name: 'Pulsa Tri (3)',
    type: ServiceType.PULSA,
    image: 'https://image.pollinations.ai/prompt/tri%20provider%20logo%20black%20white%20icon',
    description: 'Three Indonesia',
    denominations: sortDenoms([
      { id: 'tri-5', amount: '5.000', price: 5500 },
      { id: 'tri-10', amount: '10.000', price: 10600 },
      { id: 'tri-15', amount: '15.000', price: 15500 },
      { id: 'tri-20', amount: '20.000', price: 20500 },
      { id: 'tri-25', amount: '25.000', price: 25000 },
      { id: 'tri-30', amount: '30.000', price: 30200 },
      { id: 'tri-40', amount: '40.000', price: 40000 },
      { id: 'tri-80', amount: '80.000', price: 80500 },
      { id: 'tri-100', amount: '100.000', price: 100000 },
    ])
  },
  {
    id: 'pulsa-smart',
    name: 'Pulsa Smartfren',
    type: ServiceType.PULSA,
    image: 'https://image.pollinations.ai/prompt/smartfren%20logo%20pink%20icon',
    description: 'Smartfren 4G',
    denominations: sortDenoms([
      { id: 'sf-2', amount: '2.000', price: 3100 },
      { id: 'sf-3', amount: '3.000', price: 4200 },
      { id: 'sf-4', amount: '4.000', price: 5800 },
      { id: 'sf-10', amount: '10.000', price: 10600 },
      { id: 'sf-15', amount: '15.000', price: 15300 },
      { id: 'sf-20', amount: '20.000', price: 20400 },
      { id: 'sf-25', amount: '25.000', price: 25000 },
      { id: 'sf-30', amount: '30.000', price: 30200 },
      { id: 'sf-35', amount: '35.000', price: 35000 },
      { id: 'sf-40', amount: '40.000', price: 39800 },
      { id: 'sf-45', amount: '45.000', price: 44850 },
      { id: 'sf-80', amount: '80.000', price: 70500 },
      { id: 'sf-100', amount: '100.000', price: 98500 },
    ])
  },
  {
    id: 'pulsa-axis',
    name: 'Pulsa Axis',
    type: ServiceType.PULSA,
    image: 'https://image.pollinations.ai/prompt/axis%20purple%20yellow%20logo%20icon',
    description: 'Axis Hitz',
    denominations: sortDenoms([
      { id: 'ax-5', amount: '5.000', price: 6000 },
      { id: 'ax-10', amount: '10.000', price: 11000 },
      { id: 'ax-25', amount: '25.000', price: 25500 },
      { id: 'ax-50', amount: '50.000', price: 50500 },
      { id: 'ax-100', amount: '100.000', price: 100500 },
    ])
  }
];

// NOTE: Payment Method IDs MUST match Tripay Channel Codes
// Check Tripay Dashboard -> Merchant -> Channels
export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'QRIS', name: 'QRIS (ShopeePay/Dana/Gopay)', type: 'E-WALLET', icon: 'qr-code', fee: 750 }, 
  { id: 'DANA', name: 'DANA (Direct)', type: 'E-WALLET', icon: 'smartphone', fee: 0.02 }, 
  { id: 'OVO', name: 'OVO', type: 'E-WALLET', icon: 'smartphone', fee: 0.02 }, 
  { id: 'SHOPEEPAY', name: 'ShopeePay', type: 'E-WALLET', icon: 'smartphone', fee: 0.02 }, 
  { id: 'BCAVA', name: 'BCA Virtual Account', type: 'VIRTUAL_ACCOUNT', icon: 'credit-card', fee: 4250 }, 
  { id: 'BRIVA', name: 'BRI Virtual Account', type: 'VIRTUAL_ACCOUNT', icon: 'credit-card', fee: 4250 }, 
  { id: 'MANDIRIVA', name: 'Mandiri VA', type: 'VIRTUAL_ACCOUNT', icon: 'credit-card', fee: 4250 }, 
  { id: 'ALFAMART', name: 'Alfamart', type: 'CONVENIENCE_STORE', icon: 'credit-card', fee: 3500 }, 
  { id: 'INDOMARET', name: 'Indomaret', type: 'CONVENIENCE_STORE', icon: 'credit-card', fee: 3500 }, 
];

export const WALLET_TOPUP_OPTIONS: WalletTopUpOption[] = [
  { id: 'w-10', amount: 10000, bonus: 0 },
  { id: 'w-20', amount: 20000, bonus: 0 },
  { id: 'w-50', amount: 50000, bonus: 500 },
  { id: 'w-100', amount: 100000, bonus: 2000 },
  { id: 'w-200', amount: 200000, bonus: 5000 },
  { id: 'w-500', amount: 500000, bonus: 15000 },
];
