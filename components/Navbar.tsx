
import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Gamepad2, Wallet, Phone } from 'lucide-react';
import { UserProfile } from '../types';
import { CONTACT_NUMBER, CONTACT_MESSAGE } from '../constants';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  user: UserProfile;
  onOpenProfile: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, user, onOpenProfile }) => {
  const [isOpen, setIsOpen] = useState(false);

  const formatPrice = (price: number) => {
     return new Intl.NumberFormat('id-ID', {
       style: 'currency',
       currency: 'IDR',
       minimumFractionDigits: 0,
       maximumFractionDigits: 0,
     }).format(price);
  };

  const whatsappUrl = `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(CONTACT_MESSAGE)}`;

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-neon-bg/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-8 w-8 text-neon-purple animate-pulse" />
            <span className="font-orbitron text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-purple to-neon-blue">
              KAMZ
            </span>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8 font-rajdhani text-lg font-medium">
              <a href="#" className="hover:text-neon-blue transition-colors px-3 py-2 rounded-md">Home</a>
              <a href="#shop" className="hover:text-neon-blue transition-colors px-3 py-2 rounded-md">Games</a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-green-400 transition-colors px-3 py-2 rounded-md">
                <Phone className="w-4 h-4" /> Support
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
             {/* User Profile Widget */}
            <button 
              onClick={onOpenProfile}
              className="hidden sm:flex items-center gap-3 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/10 hover:border-neon-blue transition-all"
            >
               <div className="text-right mr-1">
                 <p className="text-[10px] text-gray-400 font-orbitron uppercase">My Wallet</p>
                 <p className="text-sm font-bold text-neon-blue font-rajdhani">{formatPrice(user.balance)}</p>
               </div>
               <img src={user.avatar} alt="User" className="w-8 h-8 rounded-full border border-white/30" />
            </button>

            <button 
              onClick={onOpenProfile}
              className="sm:hidden p-2 rounded-full hover:bg-white/10 text-neon-blue"
            >
              <Wallet className="w-6 h-6" />
            </button>

            <div className="-mr-2 flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-neon-bg/95 backdrop-blur-xl border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 font-rajdhani">
            <div className="flex items-center gap-3 px-3 py-2 mb-2 border-b border-white/10 pb-4" onClick={onOpenProfile}>
               <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full" />
               <div>
                 <p className="text-white font-bold">{user.username}</p>
                 <p className="text-neon-blue">{formatPrice(user.balance)}</p>
               </div>
            </div>
            <a href="#" className="text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">Home</a>
            <a href="#shop" className="text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">Games</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-green-400 block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10 flex items-center gap-2">
              <Phone className="w-4 h-4" /> Contact Admin
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
