
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { CONTACT_NUMBER, CONTACT_MESSAGE } from '../constants';

const WhatsAppButton: React.FC = () => {
  const whatsappUrl = `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(CONTACT_MESSAGE)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full shadow-[0_0_20px_rgba(37,211,102,0.5)] transition-colors group"
    >
      <div className="relative">
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-[#25D366]"></span>
      </div>
      <span className="font-orbitron font-bold text-sm hidden sm:inline">Chat Admin</span>
      
      <span className="absolute inset-0 rounded-full ring-2 ring-[#25D366] animate-ping opacity-75 pointer-events-none"></span>
    </motion.a>
  );
};

export default WhatsAppButton;
