
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-bg/50 to-neon-bg z-0 pointer-events-none" />
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-orbitron text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter text-white mb-6"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-blue via-white to-neon-purple drop-shadow-[0_0_15px_rgba(188,19,254,0.5)]">
            KamzShop
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-rajdhani text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto"
        >
          Instant Top-Up. Verified Services. The #1 Digital Marketplace for Gamers.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a 
            href="#shop"
            className="group relative px-8 py-4 bg-neon-purple hover:bg-neon-purple/80 text-white font-orbitron font-bold uppercase tracking-wider clip-path-polygon transition-all transform hover:scale-105"
            style={{ clipPath: "polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)" }}
          >
            Start Shopping
            <ArrowRight className="inline-block ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <button 
            className="px-8 py-4 border border-neon-blue text-neon-blue hover:bg-neon-blue/10 font-orbitron font-bold uppercase tracking-wider transition-all"
            style={{ clipPath: "polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)" }}
          >
            View Promos
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
