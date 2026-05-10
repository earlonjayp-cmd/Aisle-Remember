import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Eye, Heart, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-brand-beige mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-brand-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button 
            onClick={() => addToCart(product, 1)}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-black hover:bg-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-lg"
          >
            <ShoppingBag size={20} />
          </button>
          <Link 
            to={`/product/${product.id}`}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-black hover:bg-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 shadow-lg"
          >
            <Eye size={20} />
          </Link>
          <button 
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-black hover:bg-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-150 shadow-lg"
          >
            <Heart size={20} />
          </button>
        </div>

        {product.featured && (
          <span className="absolute top-4 left-4 bg-gold text-white text-[10px] uppercase tracking-widest px-3 py-1 font-bold">
            Best Seller
          </span>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <p className="text-xs uppercase tracking-widest text-brand-black/40 font-bold">{product.category}</p>
          <div className="flex items-center gap-1">
            <Star size={10} className="fill-gold text-gold" />
            <span className="text-[10px] font-bold">{product.rating}</span>
          </div>
        </div>
        <h3 className="font-serif text-lg group-hover:text-gold transition-colors">{product.name}</h3>
        <p className="font-medium text-brand-black/80">${product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
};
