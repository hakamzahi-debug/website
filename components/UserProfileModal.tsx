
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Wallet, History, ArrowUpRight, ArrowDownLeft, Plus, Mail } from 'lucide-react';
import { UserProfile } from '../types';
import { WALLET_TOPUP_OPTIONS } from '../constants';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onTopUp: (amount: number) => void; // Now triggers checkout opening
}

const UserProfileModal: React.FC<UserProfileModalProps> = ({ isOpen, onClose, user, onTopUp }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'history' | 'topup'>('profile');

  if (!isOpen) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-[#0a0a15] border border-neon-purple/30 rounded-2xl shadow-[0_0_50px_rgba(188,19,254,0.15)] overflow-hidden flex flex-col max-h-[80vh]"
        >
          {/* Header */}
          <div className="p-6 bg-gradient-to-b from-neon-purple/10 to-transparent border-b border-white/10 text-center relative">
             <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
               <X className="w-5 h-5" />
             </button>
             
             <div className="w-20 h-20 mx-auto rounded-full border-2 border-neon-purple p-1 mb-3 shadow-[0_0_20px_rgba(188,19,254,0.3)]">
               <img src={user.avatar} alt="Profile" className="w-full h-full rounded-full object-cover" />
             </div>
             <h2 className="text-xl font-orbitron font-bold text-white">{user.username}</h2>
             <div className="flex items-center justify-center gap-1 text-gray-400 text-xs mt-1">
                <Mail className="w-3 h-3" />
                <span>{user.email}</span>
             </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-white/10">
            <button 
              onClick={() => setActiveTab('profile')}
              className={`flex-1 py-3 text-sm font-bold font-orbitron transition-colors ${activeTab === 'profile' ? 'bg-white/10 text-white border-b-2 border-neon-purple' : 'text-gray-400 hover:text-white'}`}
            >
              <User className="w-4 h-4 inline mr-2" /> Overview
            </button>
            <button 
              onClick={() => setActiveTab('topup')}
              className={`flex-1 py-3 text-sm font-bold font-orbitron transition-colors ${activeTab === 'topup' ? 'bg-white/10 text-white border-b-2 border-neon-blue' : 'text-gray-400 hover:text-white'}`}
            >
              <Wallet className="w-4 h-4 inline mr-2" /> Top Up
            </button>
            <button 
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-3 text-sm font-bold font-orbitron transition-colors ${activeTab === 'history' ? 'bg-white/10 text-white border-b-2 border-green-500' : 'text-gray-400 hover:text-white'}`}
            >
              <History className="w-4 h-4 inline mr-2" /> History
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-700">
            
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 border border-white/10 rounded-xl p-6 text-center">
                  <p className="text-gray-400 font-rajdhani text-sm mb-1">Current Balance</p>
                  <h3 className="text-3xl font-bold text-white font-orbitron mb-4">{formatPrice(user.balance)}</h3>
                  <button 
                    onClick={() => setActiveTab('topup')}
                    className="px-6 py-2 bg-neon-purple hover:bg-neon-purple/80 text-white rounded-full text-sm font-bold transition-colors"
                  >
                    + Add Funds
                  </button>
                </div>

                <div>
                  <h4 className="text-white font-bold font-orbitron mb-3">Quick Stats</h4>
                  <div className="grid grid-cols-2 gap-3">
                     <div className="bg-white/5 p-3 rounded-lg">
                        <p className="text-gray-500 text-xs">Total Spent</p>
                        <p className="text-white font-bold">
                          {formatPrice(user.transactions.filter(t => t.type === 'PURCHASE').reduce((acc, curr) => acc + curr.amount, 0))}
                        </p>
                     </div>
                     <div className="bg-white/5 p-3 rounded-lg">
                        <p className="text-gray-500 text-xs">Transactions</p>
                        <p className="text-white font-bold">{user.transactions.length}</p>
                     </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'topup' && (
              <div className="space-y-4">
                  <p className="text-sm text-gray-400 font-rajdhani">
                    Select an amount to top up. You will be redirected to checkout to complete payment via QRIS or Bank Transfer.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {WALLET_TOPUP_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => onTopUp(opt.amount)}
                        className="relative p-4 bg-white/5 hover:bg-neon-blue/10 border border-white/10 hover:border-neon-blue rounded-xl text-left transition-all group"
                      >
                        <h4 className="text-white font-bold font-orbitron">{formatPrice(opt.amount)}</h4>
                        {opt.bonus > 0 && (
                            <span className="text-[10px] text-green-400 font-bold">+ {formatPrice(opt.bonus)} Bonus</span>
                        )}
                        <Plus className="absolute top-4 right-4 w-4 h-4 text-gray-500 group-hover:text-neon-blue" />
                      </button>
                    ))}
                  </div>
              </div>
            )}

            {activeTab === 'history' && (
               <div className="space-y-3">
                  {user.transactions.length === 0 ? (
                    <p className="text-center text-gray-500 py-4">No transactions yet.</p>
                  ) : (
                    [...user.transactions].reverse().map((t) => (
                      <div key={t.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 hover:border-white/20 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-full ${t.type === 'TOPUP' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {t.type === 'TOPUP' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                          </div>
                          <div>
                            <p className="text-white text-sm font-bold truncate max-w-[120px]">{t.item}</p>
                            <p className="text-gray-500 text-xs">{t.date}</p>
                          </div>
                        </div>
                        <span className={`text-sm font-bold font-rajdhani ${t.type === 'TOPUP' ? 'text-green-400' : 'text-white'}`}>
                          {t.type === 'TOPUP' ? '+' : '-'}{formatPrice(t.amount)}
                        </span>
                      </div>
                    ))
                  )}
               </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default UserProfileModal;
