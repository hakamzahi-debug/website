import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

let chatSession: Chat | null = null;

const getClient = (): GoogleGenAI => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.warn("API_KEY is missing. Chat running in offline/demo mode.");
  }
  // Gunakan key dummy jika kosong agar tidak crash saat init, nanti di-handle di logic chat
  return new GoogleGenAI({ apiKey: apiKey || 'dummy-key-for-offline-mode' });
};

export const initChat = async () => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.warn("Running Chat in Offline Mode (No API Key)");
        chatSession = null; 
        return;
    }

    const ai = getClient();
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  } catch (error) {
    console.error("Failed to initialize chat:", error);
    chatSession = null;
  }
};

export const sendMessageToGemini = async (message: string): Promise<AsyncIterable<string>> => {
  if (!chatSession) {
    await initChat();
  }

  // FALLBACK: OFFLINE MODE (Jika API Key tidak ada atau error)
  if (!chatSession) {
    return {
      [Symbol.asyncIterator]: async function* () {
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const lowerMsg = message.toLowerCase();
        let response = "Maaf, saya sedang dalam mode Offline. Koneksi ke server Google terganggu, tapi saya tetap bisa membantu info dasar!";

        if (lowerMsg.includes('harga') || lowerMsg.includes('price') || lowerMsg.includes('murah')) {
             response = "Harga di KamzShop sangat terjangkau! Mobile Legends mulai Rp 1.800, Free Fire mulai Rp 1.000, dan Netflix Premium mulai Rp 31.000. Cek katalog kami untuk detailnya.";
        } else if (lowerMsg.includes('ml') || lowerMsg.includes('mobile legend')) {
             response = "Untuk Mobile Legends, kami menyediakan Top Up Diamond kilat dari 3 dm sampai 429 dm, serta Weekly Diamond Pass seharga Rp 27.950 saja!";
        } else if (lowerMsg.includes('ff') || lowerMsg.includes('free fire')) {
             response = "Free Fire tersedia lengkap! Mulai dari 5 diamonds (Rp 1.090) hingga Membership Mingguan dan Level Up Pass.";
        } else if (lowerMsg.includes('bayar') || lowerMsg.includes('metode') || lowerMsg.includes('pay')) {
             response = "Kami menerima pembayaran via QRIS (Scan All E-Wallet), Transfer Bank (BCA, BRI, Mandiri), dan juga pembayaran via Indomaret/Alfamart. Kamu juga bisa pakai Saldo Kamz Wallet!";
        } else if (lowerMsg.includes('aman') || lowerMsg.includes('legal') || lowerMsg.includes('trusted')) {
             response = "Tentu saja! KamzShop 100% Aman, Legal, dan Terpercaya. Transaksi diproses otomatis oleh sistem canggih kami.";
        } else if (lowerMsg.includes('halo') || lowerMsg.includes('hi') || lowerMsg.includes('pagi') || lowerMsg.includes('malam')) {
             response = "Halo! Selamat datang di KamzShop. Ada yang bisa saya bantu untuk kebutuhan gaming kamu hari ini?";
        } else if (lowerMsg.includes('pulsa')) {
             response = "Kami menyediakan pulsa untuk Telkomsel, Indosat, Tri, Smartfren, dan Axis. Silakan pilih menu 'Isi Pulsa' di halaman utama.";
        }

        yield response;
      }
    };
  }

  // REAL MODE
  try {
    const streamResult = await chatSession.sendMessageStream({ message });
    
    return {
      [Symbol.asyncIterator]: async function* () {
        for await (const chunk of streamResult) {
           const c = chunk as GenerateContentResponse;
           if (c.text) {
             yield c.text;
           }
        }
      }
    };

  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return {
        [Symbol.asyncIterator]: async function* () {
             yield "Maaf, sistem AI sedang sibuk atau kuota habis. Silakan hubungi Admin via WhatsApp untuk respon cepat.";
        }
    }
  }
};