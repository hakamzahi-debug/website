
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Smartphone, QrCode, ShieldCheck, Zap, CheckCircle, User, Globe, Mail, Wallet, ExternalLink, Send, MessageCircle } from 'lucide-react';
import { Product, Denomination, PaymentMethod, ServiceType, UserProfile } from '../types';
import { PAYMENT_METHODS, CONTACT_NUMBER } from '../constants';
import { api } from '../services/api';
import { QRIS_DATA } from '../qris_data';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  user: UserProfile;
  onPurchaseSuccess: (amount: number, itemName: string, isWallet: boolean) => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, product, user, onPurchaseSuccess }) => {
  const [step, setStep] = useState<'details' | 'payment_info' | 'processing' | 'success'>('details');
  
  const [userId, setUserId] = useState('');
  const [serverId, setServerId] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [email, setEmail] = useState('');

  const [selectedDenom, setSelectedDenom] = useState<Denomination | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);
  
  const [transactionData, setTransactionData] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // --- LOGIKA QRIS ---
  // 1. Cek apakah QRIS_DATA berisi gambar (Base64) atau cuma ID
  const isHardcodedImage = QRIS_DATA && QRIS_DATA.startsWith('data:image');
  
  // 2. Tentukan Sumber Gambar
  // Jika Hardcode ada, pakai itu. Jika tidak, pakai file /qris.jpeg
  const qrisSrc = isHardcodedImage ? QRIS_DATA : `/qris.jpeg?t=${Date.now()}`;
  
  // 3. Tentukan NMID
  // Jika QRIS_DATA itu nomor, pakai itu. Jika gambar, pakai default
  const displayedNMID = (!isHardcodedImage && QRIS_DATA.length > 5) ? QRIS_DATA : "2025439569984";

  const WALLET_METHOD: PaymentMethod = {
    id: 'kamz_wallet',
    name: 'Kamz Wallet (Saldo)',
    type: 'INTERNAL',
    icon: 'wallet',
    fee: 0
  };

  const isWalletTopUp = product?.type === ServiceType.WALLET;
  
  const availablePaymentMethods = isWalletTopUp 
    ? PAYMENT_METHODS 
    : [WALLET_METHOD, ...PAYMENT_METHODS];

  useEffect(() => {
    if (isOpen) {
      setStep('details');
      setUserId('');
      setServerId('');
      setPhoneNumber('');
      setTargetUrl('');
      setEmail('');
      setTransactionData(null);
      if (product?.denominations.length === 1) {
          setSelectedDenom(product.denominations[0]);
      } else {
          setSelectedDenom(null);
      }
      setSelectedPayment(null);
    }
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const isFormValid = () => {
    if (!selectedDenom) return false;
    switch (product.type) {
      case ServiceType.GAME:
        return userId.length > 2;
      case ServiceType.DATA:
      case ServiceType.PULSA:
        return phoneNumber.length > 9;
      case ServiceType.SOSMED:
        return targetUrl.length > 3;
      case ServiceType.APP:
        return email.length > 5; 
      case ServiceType.WALLET:
        return true; 
      default:
        return false;
    }
  };

  const isAutoPaymentValid = () => {
      if (!isFormValid()) return false;
      if (!selectedPayment) return false;
      if (selectedPayment.id === 'kamz_wallet') {
         if (user.balance < calculateTotal()) return false;
      }
      return true;
  }

  const calculateTotal = () => {
    if (!selectedDenom) return 0;
    const fee = selectedPayment 
      ? (selectedPayment.fee < 1 ? selectedDenom.price * selectedPayment.fee : selectedPayment.fee) 
      : 0;
    return selectedDenom.price + fee;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handlePaymentInit = async () => {
    if (!isAutoPaymentValid() || !selectedDenom || !selectedPayment) return;
    
    setIsSubmitting(true);

    if (selectedPayment.id === 'QRIS') {
        setTransactionData({
            transactionId: `QRIS-MANUAL-${Date.now()}`,
            paymentUrl: null,
            status: 'PENDING'
        });
        
        setTimeout(() => {
            setStep('payment_info');
            setIsSubmitting(false);
        }, 500);
        return; 
    }

    const userDataPayload = {
        userId, serverId, phoneNumber, targetUrl, email,
        username: user.username 
    };

    try {
        const result = await api.createTransaction(
            product,
            selectedDenom,
            selectedPayment,
            userDataPayload,
            calculateTotal()
        );

        setTransactionData(result);

        if (selectedPayment.id === 'kamz_wallet') {
             processSuccess();
        } else if (result.paymentUrl) {
            window.open(result.paymentUrl, '_blank');
            setStep('payment_info');
        } else {
             setStep('payment_info');
        }

    } catch (error) {
        console.error("Transaction Failed", error);
        alert("Gagal koneksi API. Coba gunakan metode QRIS Manual.");
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleSendProofToAdmin = () => {
    if (!selectedDenom) return;

    const userDataString = [userId, serverId ? `(${serverId})` : '', phoneNumber, targetUrl, email].filter(Boolean).join(' ');
    const transactionId = transactionData?.transactionId || `MANUAL-${Date.now()}`;
    
    const message = `Halo Admin Kamz,

Saya SUDAH BAYAR via QRIS.

📦 *Order ID:* ${transactionId}
📦 *Produk:* ${product.name}
💎 *Item:* ${selectedDenom.amount}
💰 *Total Bayar:* ${formatPrice(calculateTotal())}
👤 *Data Akun:* ${userDataString || '-'}

Saya lampirkan bukti transfer (screenshot) di bawah ini. Mohon segera diproses. Terima kasih!`;

    const url = `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    
    processSuccess();
  };

  const handleWhatsAppPurchase = () => {
    if (!selectedDenom || !isFormValid()) {
        alert("Mohon lengkapi data akun dan pilih nominal item terlebih dahulu.");
        return;
    }

    const userDataString = [userId, serverId ? `(${serverId})` : '', phoneNumber, targetUrl, email].filter(Boolean).join(' ');
    
    const message = `Halo Admin KamzShop, saya ingin order manual via WhatsApp:

📦 *Produk:* ${product.name}
💎 *Item:* ${selectedDenom.amount}
💰 *Harga:* ${formatPrice(selectedDenom.price)}

👤 *Data Akun:* ${userDataString || 'User belum input'}

Mohon info pembayaran. Terima kasih!`;

    const url = `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const processSuccess = () => {
    setStep('processing');
    const total = calculateTotal();
    const isWalletPayment = selectedPayment?.id === 'kamz_wallet';
    
    setTimeout(() => {
      setStep('success');
      onPurchaseSuccess(
        isWalletTopUp ? selectedDenom!.price : total, 
        isWalletTopUp ? 'Wallet Deposit' : `${product.name} - ${selectedDenom?.amount}`, 
        isWalletPayment
      );
    }, 2000);
  };

  const getFeeDisplay = (method: PaymentMethod) => {
     if (method.fee === 0) return "Free";
     if (method.fee < 1) {
       return `${(method.fee * 100).toFixed(1)}%`;
     }
     return formatPrice(method.fee);
  }

  const renderInputFields = () => {
    switch (product.type) {
      case ServiceType.GAME:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-gray-400 text-sm font-rajdhani">User ID</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                <input 
                  type="text" 
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="12345678"
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:border-neon-blue focus:ring-1 focus:ring-neon-blue focus:outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-gray-400 text-sm font-rajdhani">Zone ID</label>
              <input 
                type="text" 
                value={serverId}
                onChange={(e) => setServerId(e.target.value)}
                placeholder="(1234)"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:ring-1 focus:ring-neon-blue focus:outline-none transition-all"
              />
            </div>
          </div>
        );
      case ServiceType.DATA:
      case ServiceType.PULSA:
        return (
          <div className="space-y-2">
            <label className="text-gray-400 text-sm font-rajdhani">Phone Number</label>
            <div className="relative">
              <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
              <input 
                type="tel" 
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="0812..."
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:border-neon-blue focus:ring-1 focus:ring-neon-blue focus:outline-none transition-all"
              />
            </div>
          </div>
        );
      case ServiceType.SOSMED:
        return (
          <div className="space-y-2">
            <label className="text-gray-400 text-sm font-rajdhani">Profile Link / Username</label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
              <input 
                type="text" 
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="@username or https://..."
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:border-neon-blue focus:ring-1 focus:ring-neon-blue focus:outline-none transition-all"
              />
            </div>
          </div>
        );
      case ServiceType.APP:
        return (
          <div className="space-y-2">
            <label className="text-gray-400 text-sm font-rajdhani">Account Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:border-neon-blue focus:ring-1 focus:ring-neon-blue focus:outline-none transition-all"
              />
            </div>
          </div>
        );
      case ServiceType.WALLET:
        return (
            <div className="p-4 bg-neon-purple/10 border border-neon-purple/30 rounded-lg text-center">
                <p className="text-white font-bold">Wallet Top Up</p>
                <p className="text-sm text-gray-400">Balance will be added to account: {user.username}</p>
            </div>
        )
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl bg-[#0a0a15] border border-neon-blue/30 rounded-2xl shadow-[0_0_50px_rgba(0,243,255,0.15)] overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-gradient-to-r from-neon-purple/10 to-transparent">
              <div className="flex items-center gap-4">
                <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover border border-white/20" />
                <div>
                  <h2 className="text-xl font-orbitron font-bold text-white">{product.name}</h2>
                  <p className="text-sm text-neon-blue font-rajdhani">{product.type}</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-neon-purple/30 scrollbar-track-black">
              {step === 'details' && (
                <div className="p-6 space-y-8">
                   <section>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="bg-neon-blue text-black font-bold w-6 h-6 rounded flex items-center justify-center">1</span>
                      <h3 className="font-orbitron font-bold text-lg text-white">Target Info</h3>
                    </div>
                    {renderInputFields()}
                  </section>

                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="bg-neon-blue text-black font-bold w-6 h-6 rounded flex items-center justify-center">2</span>
                      <h3 className="font-orbitron font-bold text-lg text-white">Select Package</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {product.denominations.map((denom) => (
                        <button
                          key={denom.id}
                          onClick={() => setSelectedDenom(denom)}
                          disabled={isWalletTopUp && product.denominations.length === 1}
                          className={`relative group p-4 rounded-xl border text-left transition-all duration-300 ${
                            selectedDenom?.id === denom.id 
                              ? 'bg-neon-purple/20 border-neon-purple shadow-[0_0_15px_rgba(188,19,254,0.3)]' 
                              : 'bg-white/5 border-white/10 hover:border-neon-blue/50 hover:bg-white/10'
                          }`}
                        >
                          <div className="font-bold text-white font-orbitron text-sm md:text-base">{denom.amount}</div>
                          <div className="text-neon-blue font-rajdhani mt-1 font-bold">{formatPrice(denom.price)}</div>
                          {denom.bonus && (
                            <div className="absolute -top-2 -right-2 bg-green-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                              {denom.bonus}
                            </div>
                          )}
                          {selectedDenom?.id === denom.id && (
                            <div className="absolute top-2 right-2">
                              <CheckCircle className="w-4 h-4 text-neon-purple" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="bg-neon-blue text-black font-bold w-6 h-6 rounded flex items-center justify-center">3</span>
                      <h3 className="font-orbitron font-bold text-lg text-white">Payment Method</h3>
                    </div>
                    <div className="space-y-3">
                      {availablePaymentMethods.map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setSelectedPayment(method)}
                          className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                            selectedPayment?.id === method.id 
                              ? 'bg-neon-blue/10 border-neon-blue shadow-[0_0_10px_rgba(0,243,255,0.2)]' 
                              : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-lg ${selectedPayment?.id === method.id ? 'bg-neon-blue text-black' : 'bg-white/10 text-white'}`}>
                              {method.icon === 'qr-code' && <QrCode className="w-5 h-5" />}
                              {method.icon === 'smartphone' && <Smartphone className="w-5 h-5" />}
                              {method.icon === 'credit-card' && <CreditCard className="w-5 h-5" />}
                              {method.icon === 'wallet' && <Wallet className="w-5 h-5" />}
                            </div>
                            <div className="text-left">
                              <div className="font-bold text-white font-rajdhani flex items-center gap-2">
                                {method.name}
                                {method.id === 'kamz_wallet' && (
                                   <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-neon-blue">
                                      Bal: {formatPrice(user.balance)}
                                   </span>
                                )}
                              </div>
                              <div className="text-xs text-gray-400">Fee: {getFeeDisplay(method)}</div>
                            </div>
                          </div>
                          {selectedPayment?.id === method.id && (
                            <div className="w-4 h-4 rounded-full bg-neon-blue shadow-[0_0_10px_rgba(0,243,255,0.5)]" />
                          )}
                        </button>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {step === 'payment_info' && selectedPayment && (
                  <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-6">
                      <div className="w-full max-w-md bg-white text-black p-6 rounded-lg shadow-2xl relative">
                          <div className="flex justify-between items-center mb-4 border-b pb-4">
                             <h3 className="font-bold text-xl">{selectedPayment.name}</h3>
                             <span className="text-sm font-mono">{formatPrice(calculateTotal())}</span>
                          </div>
                          
                          <div className="mb-4">
                              <p className="text-xs text-gray-500 uppercase tracking-wide">Transaction ID</p>
                              <p className="font-mono font-bold">{transactionData?.transactionId}</p>
                          </div>

                          {selectedPayment.id === 'QRIS' ? (
                             <div className="flex flex-col items-center">
                                  {/* QRIS SCANNER AREA */}
                                  <div className="relative w-64 h-64 bg-white mb-4 flex items-center justify-center overflow-hidden border-4 border-black rounded-xl group shadow-lg">
                                      <img 
                                        src={qrisSrc}
                                        alt="Scan QRIS" 
                                        className="w-full h-full object-contain p-1"
                                        onError={(e) => {
                                            // Fallback sederhana jika file tidak ketemu, coba ekstensi lain
                                            const target = e.target as HTMLImageElement;
                                            if (target.src.includes('.jpeg')) {
                                                target.src = '/qris.jpg';
                                            } else if (target.src.includes('.jpg')) {
                                                target.src = '/qris.png';
                                            } else {
                                                // Jika semua gagal, tampilkan placeholder text
                                                target.style.display = 'none';
                                                target.parentElement!.innerHTML = '<div class="text-red-500 font-bold p-2">Gambar QRIS tidak ditemukan di folder public.</div>';
                                            }
                                        }}
                                      />
                                  </div>
                                  
                                  <p className="text-sm font-bold text-black mt-1">NMID: <span className="font-mono">{displayedNMID}</span></p>
                                  
                                  <p className="text-sm font-bold text-red-600 mb-2 animate-pulse">Scan QRIS di atas dengan GoPay/DANA</p>
                                  
                                  <button 
                                     onClick={handleSendProofToAdmin}
                                     className="w-full bg-[#25D366] text-white py-3 rounded-lg font-bold mt-2 hover:bg-[#128C7E] flex items-center justify-center gap-2 shadow-lg transform active:scale-95 transition-transform"
                                  >
                                     <Send className="w-4 h-4" /> Saya Sudah Bayar (Kirim Bukti)
                                  </button>
                              </div>
                          ) : transactionData?.paymentUrl ? (
                            <div className="space-y-4">
                              <p className="text-sm text-blue-600 font-bold animate-pulse">Redirecting to Payment Gateway...</p>
                              <a 
                                href={transactionData.paymentUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="block w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 flex items-center justify-center gap-2"
                              >
                                Pay Now <ExternalLink className="w-4 h-4" />
                              </a>
                              <p className="text-xs text-gray-500">If window did not open, click button above.</p>
                              <button 
                                 onClick={processSuccess}
                                 className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-bold mt-4 hover:bg-gray-300"
                              >
                                 I Have Completed Payment
                              </button>
                            </div>
                          ) : (
                              <div className="text-left space-y-4">
                                  <p className="text-center text-gray-600 font-bold">INSTRUKSI PEMBAYARAN</p>
                                  <div className="bg-gray-100 p-4 rounded text-center font-mono font-bold text-xl border-dashed border-2 border-gray-300">
                                      {transactionData?.vaNumber || "8801 2345 6789"}
                                  </div>
                                  <p className="text-xs text-center text-gray-500">
                                    Salin kode di atas dan bayar melalui ATM/M-Banking Anda.
                                  </p>
                                  
                                  <button 
                                     onClick={processSuccess}
                                     className="w-full bg-gray-800 text-white py-3 rounded-lg font-bold mt-4 hover:bg-gray-900"
                                  >
                                     Saya Sudah Transfer
                                  </button>
                              </div>
                          )}
                      </div>
                  </div>
              )}

              {step === 'processing' && (
                <div className="h-full flex flex-col items-center justify-center p-10 text-center space-y-6">
                  <div className="relative w-24 h-24">
                    <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-t-neon-blue border-r-neon-purple rounded-full animate-spin"></div>
                    <Zap className="absolute inset-0 m-auto w-8 h-8 text-white animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-orbitron font-bold text-white mb-2">Verifying Payment</h3>
                    <p className="text-gray-400 font-rajdhani">Checking status...</p>
                  </div>
                </div>
              )}

              {step === 'success' && (
                <div className="h-full flex flex-col items-center justify-center p-10 text-center space-y-6">
                   <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(34,197,94,0.5)]"
                   >
                     <CheckCircle className="w-12 h-12 text-black" />
                   </motion.div>
                   <div>
                    <h3 className="text-2xl font-orbitron font-bold text-white mb-2">Order Submitted!</h3>
                    <p className="text-gray-300 font-rajdhani mb-4">
                      {isWalletTopUp ? 'Processing deposit...' : 'Item will be sent after verification.'}
                    </p>
                    <p className="text-sm text-gray-500">
                      Jika sudah kirim bukti transfer, admin akan segera memproses.
                    </p>
                   </div>
                   <button onClick={onClose} className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-bold transition-colors">Close</button>
                </div>
              )}
            </div>

            {/* Footer Action Button */}
            {step === 'details' && (
              <div className="p-6 border-t border-white/10 bg-black/40 backdrop-blur-md flex flex-col gap-3">
                 <div className="flex items-center justify-between">
                  <span className="text-gray-400 font-rajdhani">Total</span>
                  <span className="text-3xl font-bold font-orbitron text-white">{formatPrice(calculateTotal())}</span>
                </div>

                <button
                  onClick={handlePaymentInit}
                  disabled={!isAutoPaymentValid() || isSubmitting}
                  className={`w-full py-3 text-white font-bold font-orbitron uppercase tracking-widest rounded-lg shadow-[0_0_20px_rgba(188,19,254,0.4)] hover:shadow-[0_0_30px_rgba(0,243,255,0.6)] transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 ${
                     selectedPayment?.id === 'QRIS' 
                     ? 'bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-500 hover:to-blue-300' 
                     : 'bg-gradient-to-r from-neon-purple to-neon-blue hover:from-neon-purple/80 hover:to-neon-blue/80'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                      <>
                        {selectedPayment?.id === 'QRIS' ? <QrCode className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                        {selectedPayment?.id === 'kamz_wallet' 
                           ? 'Pay Now (Wallet)' 
                           : selectedPayment?.id === 'QRIS' 
                             ? 'TAMPILKAN KODE QRIS' 
                             : 'Proceed to Payment'
                        }
                      </>
                  )}
                </button>

                {/* OR DIVIDER */}
                <div className="flex items-center gap-4">
                    <div className="h-px bg-white/10 flex-1"></div>
                    <span className="text-xs text-gray-500 font-rajdhani uppercase">Atau</span>
                    <div className="h-px bg-white/10 flex-1"></div>
                </div>

                {/* MANUAL WHATSAPP BUTTON */}
                <button
                   onClick={handleWhatsAppPurchase}
                   disabled={!isFormValid()}
                   className="w-full py-3 bg-[#25D366] hover:bg-[#128C7E] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold font-orbitron rounded-lg shadow-[0_0_10px_rgba(37,211,102,0.3)] transition-all flex items-center justify-center gap-2"
                >
                   <MessageCircle className="w-5 h-5" />
                   Beli via WhatsApp (Chat)
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
