import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export const CartDrawer: React.FC = () => {
    // We'll use a hack to control the drawer from Header via window events or just state in App
    // For now, let's add a global listener or use a simpler approach.
    // Actually, let's just make it visible based on a URL hash or a simple custom event.
    const [isOpen, setIsOpen] = useState(false);
    const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

    React.useEffect(() => {
        const toggleCart = () => setIsOpen(prev => !prev);
        window.addEventListener('toggle-cart', toggleCart);
        return () => window.removeEventListener('toggle-cart', toggleCart);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="absolute inset-0 bg-brand-black/40 backdrop-blur-sm"
            />
            
            <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="relative w-full max-w-md bg-brand-ivory h-full shadow-2xl flex flex-col"
            >
                {/* Header */}
                <div className="p-8 border-b border-brand-gold/10 flex justify-between items-center bg-white">
                    <div className="flex items-center gap-3">
                        <ShoppingBag size={20} className="text-gold" />
                        <h2 className="text-xl font-serif">Your Collection</h2>
                        <span className="text-[10px] bg-brand-beige px-2 py-1 rounded-full font-bold">{totalItems}</span>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">
                        <X size={24} />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-grow overflow-y-auto p-8 space-y-8">
                    {cart.length > 0 ? (
                        cart.map((item) => (
                            <div key={item.id} className="flex gap-6 group">
                                <div className="w-24 h-24 bg-brand-beige overflow-hidden flex-shrink-0">
                                    <img src={item.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                </div>
                                <div className="flex-grow flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-serif text-lg leading-tight">{item.name}</h3>
                                            <button onClick={() => removeFromCart(item.id)} className="text-brand-black/20 hover:text-red-400 transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                        <p className="text-[10px] text-brand-black/40 uppercase font-bold tracking-widest mt-1">{item.category}</p>
                                        {item.customization?.text && (
                                            <p className="text-[10px] italic text-gold mt-1">"{item.customization.text}"</p>
                                        )}
                                    </div>
                                    
                                    <div className="flex justify-between items-end">
                                        <div className="flex items-center gap-3 bg-white border border-brand-gold/10 p-1">
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-6 h-6 flex items-center justify-center hover:text-gold"
                                            >
                                                <Minus size={10} />
                                            </button>
                                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-6 h-6 flex items-center justify-center hover:text-gold"
                                            >
                                                <Plus size={10} />
                                            </button>
                                        </div>
                                        <p className="font-bold underline decoration-brand-gold/30">${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                            <div className="w-20 h-20 rounded-full bg-brand-beige flex items-center justify-center text-brand-black/20">
                                <ShoppingBag size={40} />
                            </div>
                            <div>
                                <p className="font-serif text-xl mb-2">Your cart is currently empty</p>
                                <p className="text-sm font-light text-brand-black/40">Start exploring our curated collections to find your perfect keepsake.</p>
                            </div>
                            <Link 
                                to="/shop" 
                                onClick={() => setIsOpen(false)}
                                className="text-xs uppercase font-bold tracking-widest border-b border-brand-black pb-1 hover:text-gold hover:border-gold transition-all"
                            >
                                Shop All Products
                            </Link>
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div className="p-8 bg-white border-t border-brand-gold/10 space-y-6">
                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-sm">
                                <span className="font-light text-brand-black/50">Subtotal</span>
                                <span className="font-medium">${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="font-light text-brand-black/50">Shipping</span>
                                <span className="text-[10px] font-bold uppercase text-gold">Calculated at Checkout</span>
                            </div>
                        </div>
                        
                        <div className="pt-4 border-t border-brand-gold/5 flex justify-between items-center mb-6">
                            <span className="font-serif text-2xl">Total</span>
                            <span className="font-serif text-2xl text-gold">${totalPrice.toFixed(2)}</span>
                        </div>

                        <button className="w-full bg-brand-black text-white py-5 uppercase tracking-[0.2em] text-[10px] font-bold flex items-center justify-center gap-3 hover:bg-gold transition-all shadow-xl group">
                            Secure Checkout <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                        
                        <p className="text-center text-[10px] text-brand-black/30 tracking-widest uppercase font-medium">Complimentary luxury packaging included</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
};
