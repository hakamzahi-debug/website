
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShaderBackground from './components/ShaderBackground';
import ProductCard from './components/ProductCard';
import AIChat from './components/AIChat';
import CheckoutModal from './components/CheckoutModal';
import UserProfileModal from './components/UserProfileModal';
import WhatsAppButton from './components/WhatsAppButton';
import { PRODUCTS, MAIN_CATEGORIES, CONTACT_NUMBER, CONTACT_MESSAGE } from './constants';
import { Product, ServiceType, UserProfile, Transaction } from './types';
import { ChevronLeft, MessageCircle, Code, Terminal, ShieldCheck, Zap } from 'lucide-react';

// --- INTRO ANIMATION COMPONENT ---
const IntroAnimation = () => {
  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-[#050510] flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="relative">
        {/* Pulsing Glow */}
        <motion.div 
          className="absolute inset-0 bg-neon-purple/30 blur-[100px] rounded-full"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 flex flex-col items-center"
        >
          <Zap className="w-24 h-24 text-neon-blue mb-6 drop-shadow-[0_0_15px_rgba(0,243,255,0.8)]" />
          
          <h1 className="text-5xl md:text-7xl font-orbitron font-black text-white tracking-tighter mb-2 mix-blend-overlay">
            KAMZ<span className="text-neon-purple">SHOP</span>
          </h1>
          
          <div className="flex items-center gap-2 mt-4">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
            <span className="text-green-400 font-mono text-sm tracking-widest">SYSTEM ONLINE</span>
          </div>
        </motion.div>
      </div>

      {/* Loading Bar */}
      <motion.div 
        className="absolute bottom-20 w-64 h-1 bg-gray-800 rounded-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div 
          className="h-full bg-gradient-to-r from-neon-purple to-neon-blue"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
};

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  
  // Default Guest User - No Login Required
  const [user, setUser] = useState<UserProfile>({
    username: 'Guest',
    email: '',
    balance: 0,
    avatar: 'https://image.pollinations.ai/prompt/cyberpunk%20avatar%20neon%20helmet%20profile',
    transactions: []
  });

  // Intro Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 2800); // Intro duration
    
    // Load saved balance if exists (Local Persistence)
    const storedUser = localStorage.getItem('kamz_current_user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
      } catch (e) {}
    }

    return () => clearTimeout(timer);
  }, []);

  // Save State on Change
  useEffect(() => {
    localStorage.setItem('kamz_current_user', JSON.stringify(user));
  }, [user]);

  // Navigation State
  const [selectedCategory, setSelectedCategory] = useState<ServiceType | null>(null);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  
  // Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    if (selectedCategory) {
      setFilteredProducts(PRODUCTS.filter(p => p.type === selectedCategory));
    } else {
      setFilteredProducts([]);
    }
  }, [selectedCategory]);

  const handleCategoryClick = (category: ServiceType) => {
    setSelectedCategory(category);
    setTimeout(() => {
       document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
  };

  const handleAddToCart = (product: Product) => {
    setSelectedProduct(product);
    setIsCheckoutOpen(true);
  };

  const handleWalletTopUpRequest = (amount: number) => {
    const walletProduct: Product = {
      id: 'wallet-topup',
      name: 'Wallet Deposit',
      type: ServiceType.WALLET,
      image: 'https://image.pollinations.ai/prompt/digital%20wallet%20neon%20icon%20money',
      description: 'Add funds to Kamz Wallet',
      denominations: [{
        id: `topup-${amount}`,
        amount: new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount),
        price: amount
      }]
    };
    
    setIsProfileOpen(false); 
    setSelectedProduct(walletProduct);
    setIsCheckoutOpen(true); 
  };

  const handlePurchaseSuccess = (totalAmount: number, itemName: string, isWalletPayment: boolean) => {
    const isDeposit = itemName === 'Wallet Deposit';

    const newTransaction: Transaction = {
      id: `TX-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      item: itemName,
      amount: totalAmount,
      type: isDeposit ? 'TOPUP' : 'PURCHASE',
      status: 'SUCCESS'
    };

    setUser(prev => {
      const updatedUser = {
        ...prev,
        balance: isDeposit 
          ? prev.balance + totalAmount 
          : (isWalletPayment ? prev.balance - totalAmount : prev.balance),
        transactions: [...prev.transactions, newTransaction]
      };
      return updatedUser;
    });
  };

  const whatsappUrl = `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(CONTACT_MESSAGE)}`;

  return (
    <div className="min-h-screen relative bg-[#050510]">
      <ShaderBackground />
      
      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroAnimation key="intro" />
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar 
              cartCount={cartCount} 
              onCartClick={() => {}} 
              user={user}
              onOpenProfile={() => setIsProfileOpen(true)}
            />
            
            <main>
              <Hero />

              <section id="shop" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[600px]">
                
                <div className="flex items-center justify-between mb-10">
                   <div>
                     <h2 className="text-4xl font-orbitron font-bold text-white mb-2">
                       {selectedCategory ? MAIN_CATEGORIES.find(c => c.id === selectedCategory)?.title : "OUR SERVICES"}
                     </h2>
                     <div className="h-1 w-20 bg-neon-blue rounded-full"></div>
                   </div>
                   
                   {selectedCategory && (
                     <button 
                      onClick={handleBackToCategories}
                      className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors font-rajdhani"
                     >
                       <ChevronLeft className="w-5 h-5" /> Back to Categories
                     </button>
                   )}
                </div>

                {!selectedCategory && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MAIN_CATEGORIES.map((cat) => {
                      const Icon = cat.icon;
                      return (
                        <motion.div
                          key={cat.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.02, translateY: -5 }}
                          onClick={() => handleCategoryClick(cat.id)}
                          className={`group cursor-pointer relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-all duration-300 hover:border-transparent`}
                        >
                          <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${cat.gradient}`} />
                          
                          <div className="relative z-10 flex items-start gap-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${cat.gradient} shadow-lg`}>
                              <Icon className="w-8 h-8 text-white" />
                            </div>
                            <div>
                              <h3 className="text-xl font-orbitron font-bold text-white mb-1">{cat.title}</h3>
                              <p className="text-gray-400 text-sm font-rajdhani">{cat.description}</p>
                            </div>
                          </div>
                          
                          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-3xl -mr-10 -mb-10 pointer-events-none" />
                        </motion.div>
                      );
                    })}
                  </div>
                )}

                {selectedCategory && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    {filteredProducts.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                          <ProductCard 
                            key={product.id} 
                            product={product} 
                            onAddToCart={handleAddToCart} 
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-20 text-gray-500 font-rajdhani text-xl">
                        No items found in this category.
                      </div>
                    )}
                  </motion.div>
                )}
              </section>
              
              <section id="services" className="py-20 bg-black/30 relative">
                 <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-orbitron font-bold mb-12">WHY CHOOSE KAMZSHOP?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                      {[
                        { title: "Instant Delivery", desc: "Items delivered to your account within seconds of payment." },
                        { title: "24/7 AI Support", desc: "Our Gemini-powered assistant is always here to help you." },
                        { title: "Secure Payments", desc: "Bank-grade encryption for all your transactions." }
                      ].map((feature, i) => (
                        <div key={i} className="p-6 border border-white/10 rounded-xl bg-gradient-to-b from-white/5 to-transparent hover:border-neon-blue/30 transition-all">
                          <h3 className="text-xl font-bold font-orbitron text-neon-blue mb-3">{feature.title}</h3>
                          <p className="text-gray-400 font-rajdhani">{feature.desc}</p>
                        </div>
                      ))}
                    </div>
                 </div>
              </section>

              <footer className="bg-black/90 border-t border-white/10 py-12">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-8 text-gray-400 font-rajdhani">
                  
                  <div className="text-center md:text-left space-y-3">
                     <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                        <ShieldCheck className="w-6 h-6 text-neon-purple" />
                        <span className="font-orbitron font-bold text-white text-xl">KAMZSHOP</span>
                     </div>
                     <p className="font-bold text-white">&copy; 2025 kamzShop, All Rights Reserved</p>
                     
                     <div className="flex items-center justify-center md:justify-start gap-2 text-sm">
                        <Terminal className="w-4 h-4 text-green-500" />
                        <span>powered termux & Node Js</span>
                     </div>

                     <div className="flex items-center justify-center md:justify-start gap-2 text-sm">
                        <Code className="w-4 h-4 text-neon-blue" />
                        <span className="text-neon-blue font-bold">Developer : Hakamzzz</span>
                     </div>

                     <div className="inline-block mt-2 px-3 py-1 bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 border border-neon-purple/50 rounded-full">
                        <p className="text-[10px] font-bold text-white uppercase tracking-widest">
                          Versi : 1.5 Premium
                        </p>
                     </div>
                  </div>

                  <div className="flex flex-col items-center md:items-end gap-4 w-full md:w-auto">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors flex items-center gap-2 border border-white/10 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10">
                       <MessageCircle className="w-5 h-5" /> Contact Support
                    </a>
                  </div>
                </div>
              </footer>
            </main>

            <AIChat />
            <WhatsAppButton />
            
            <CheckoutModal 
              isOpen={isCheckoutOpen} 
              onClose={() => setIsCheckoutOpen(false)} 
              product={selectedProduct}
              user={user}
              onPurchaseSuccess={handlePurchaseSuccess}
            />

            <UserProfileModal 
              isOpen={isProfileOpen}
              onClose={() => setIsProfileOpen(false)}
              user={user}
              onTopUp={handleWalletTopUpRequest}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
