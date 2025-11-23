
import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  // Find the lowest price for "Starts from"
  const minPrice = product.denominations.length > 0 
    ? Math.min(...product.denominations.map(d => d.price)) 
    : 0;

  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(minPrice);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onClick={() => onAddToCart(product)}
      className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-neon-blue/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,243,255,0.15)] cursor-pointer"
    >
      <div className="aspect-square overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {product.popular && (
          <div className="absolute top-2 right-2 bg-neon-purple text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 shadow-lg">
            <Zap className="w-3 h-3" /> HOT
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-neon-bg via-transparent to-transparent opacity-80" />
      </div>
      
      <div className="p-5 relative z-10">
        <h3 className="font-orbitron text-lg font-bold text-white mb-1 truncate">{product.name}</h3>
        <p className="text-gray-400 text-sm font-rajdhani mb-4 truncate">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-neon-blue font-bold font-rajdhani text-md">
            From {formattedPrice}
          </span>
          <button 
            className="bg-white/10 hover:bg-neon-blue hover:text-black text-white p-2 rounded-lg transition-colors text-xs font-bold"
          >
            SELECT
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
