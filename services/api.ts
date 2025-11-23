
import { USE_REAL_API, API_BASE_URL } from '../constants';
import { UserProfile, Product, PaymentMethod, Denomination } from '../types';

/**
 * API SERVICE
 * This file acts as the bridge between the frontend and the backend.
 */

// --- TYPES FOR API RESPONSES ---
interface LoginResponse {
  user: UserProfile;
  token: string;
}

interface TransactionResponse {
  transactionId: string;
  paymentUrl?: string; // URL from Tripay (checkout_url)
  qrString?: string; 
  vaNumber?: string; 
  status: 'PENDING' | 'SUCCESS' | 'FAILED';
}

// --- API FUNCTIONS ---

export const api = {
  
  // 1. LOGIN / AUTHENTICATION
  login: async (): Promise<LoginResponse> => {
    // For now, we still mock login unless you implement a User DB
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            username: 'KamzUser',
            email: 'user@example.com',
            balance: 0, 
            avatar: 'https://image.pollinations.ai/prompt/cyberpunk%20avatar%20neon',
            transactions: []
          },
          token: 'dummy-jwt-token'
        });
      }, 1500);
    });
  },

  // 2. CREATE TRANSACTION (Connects to Tripay via your Backend)
  createTransaction: async (
    product: Product, 
    denom: Denomination, 
    method: PaymentMethod, 
    userData: any,
    totalAmount: number
  ): Promise<TransactionResponse> => {
    
    if (USE_REAL_API) {
      try {
        // This calls your Node.js Server (server.js)
        const response = await fetch(`${API_BASE_URL}/payment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
             amount: totalAmount,
             method: method.id, // e.g., 'QRIS', 'BRIVA', 'ALFAMART' (Tripay Codes)
             productDetail: `${product.name} - ${denom.amount}`,
             name: userData.username || 'Guest User',
             email: userData.email || 'guest@kamzshop.com',
             phone: userData.phoneNumber || '08123456789',
          })
        });

        if (!response.ok) {
            throw new Error("Backend Connection Failed");
        }

        const result = await response.json();
        const tripayData = result.data; // Tripay response is usually inside .data
        
        // Tripay returns checkout_url for almost all methods in "Closed" payment system
        return {
            transactionId: tripayData.merchant_ref || tripayData.reference,
            paymentUrl: tripayData.checkout_url, 
            status: 'PENDING',
            // Fallback if they return raw data
            vaNumber: tripayData.pay_code, 
            qrString: tripayData.qr_url 
        };
        
      } catch (e) {
        console.error("API Error:", e);
        // Fallback to mock if backend is down, just to show UI
        console.warn("Backend unreachable, falling back to demo mode");
        return new Promise((resolve) => {
             setTimeout(() => {
                resolve({
                    transactionId: `DEMO-${Math.floor(Math.random() * 1000)}`,
                    status: 'PENDING',
                    paymentUrl: '' // No URL in demo
                })
             }, 1000);
        });
      }
    } else {
      // MOCK / SIMULATION MODE (For Demo without Backend)
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            transactionId: `KZ-TRIPAY-${Math.floor(Math.random() * 1000000)}`,
            status: 'PENDING',
            // Mocking a checkout URL for demo
            paymentUrl: method.id === 'QRIS' ? 'https://tripay.co.id/checkout/mock-qris' : undefined,
            qrString: method.id === 'QRIS' ? '00020101021226660014ID.CO.QRIS.WWW011893600526000000000051440014ID.CO.QRIS.WWW0215ID10200223647140303UME5204541153033605802ID5916KAMZ SHOP6006JAKARTA61051234562070703A03' : undefined,
            vaNumber: method.type === 'VIRTUAL_ACCOUNT' ? '8801' + Math.floor(Math.random() * 1000000000) : undefined
          });
        }, 1500);
      });
    }
  },

  // 3. CHECK PAYMENT STATUS
  checkStatus: async (transactionId: string): Promise<'SUCCESS' | 'PENDING' | 'FAILED'> => {
     // In a real app, you would poll your backend to see if Tripay Callback has arrived.
     return 'PENDING';
  }
};
