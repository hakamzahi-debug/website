
export interface Denomination {
  id: string;
  amount: string;
  price: number;
  bonus?: string;
}

export enum ServiceType {
  GAME = 'Top Up Gamer',
  APP = 'App Premium',
  SOSMED = 'Suntik Sosmed',
  DATA = 'Paket Data',
  PULSA = 'Isi Pulsa',
  WALLET = 'Deposit Saldo' // New type for wallet topups
}

export interface Product {
  id: string;
  name: string;
  type: ServiceType; // The main category it belongs to
  image: string;
  description: string;
  denominations: Denomination[]; // Specific price list for this product
  popular?: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  amount: string;
  price: number;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'E-WALLET' | 'VIRTUAL_ACCOUNT' | 'CONVENIENCE_STORE' | 'CREDIT_CARD' | 'INTERNAL';
  icon: string;
  fee: number;
}

export interface MainCategoryDef {
  id: ServiceType;
  title: string;
  icon: any; // Lucide icon component
  description: string;
  gradient: string;
}

// --- NEW USER TYPES ---

export interface Transaction {
  id: string;
  date: string;
  item: string;
  amount: number;
  type: 'PURCHASE' | 'TOPUP';
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  paymentUrl?: string;
}

export interface UserProfile {
  username: string;
  email: string; // Added email
  balance: number;
  avatar: string;
  transactions: Transaction[];
}

export interface WalletTopUpOption {
  id: string;
  amount: number;
  bonus: number;
}
