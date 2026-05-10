import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Sparkles } from 'lucide-react';

export const NewsletterPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const shown = localStorage.getItem('newsletter_shown');
      if (!shown) {
        setIsOpen(true);
        localStorage.setItem('newsletter_shown', 'true');
      }
    }, 10000); // Show after 10s
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-6">
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-brand-black/60 backdrop-blur-sm"
        />
        
        <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-4xl bg-brand-ivory shadow-2xl flex flex-col md:flex-row overflow-hidden"
        >
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto">
                <img 
                    src="https://images.unsplash.com/photo-1541123303124-b1b2221564e5?auto=format&fit=crop&q=80&w=800" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                />
            </div>
            
            <div className="w-full md:w-1/2 p-12 flex flex-col justify-center text-center md:text-left relative">
                <button 
                    onClick={() => setIsOpen(false)}
                    className="absolute top-6 right-6 text-brand-black/20 hover:text-brand-black"
                >
                    <X size={24} />
                </button>
                
                <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 flex items-center gap-2 justify-center md:justify-start">
                    <Sparkles size={12} /> The Aisle Registry
                </span>
                
                <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">Join for exclusive wedding gifts.</h2>
                <p className="text-brand-black/50 font-light mb-10 leading-relaxed">
                    Subscribe to receive $20 off your first custom order and early access to our seasonal collections.
                </p>
                
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsOpen(false); }}>
                    <div className="relative">
                        <input 
                            type="email" 
                            required
                            placeholder="Email Address"
                            className="w-full bg-white border border-brand-gold/10 py-5 px-6 focus:outline-none focus:border-gold font-light"
                        />
                        <Mail className="absolute right-6 top-1/2 -translate-y-1/2 text-brand-black/20" size={18} />
                    </div>
                    <button className="w-full bg-brand-black text-white py-5 uppercase tracking-widest text-xs font-bold hover:bg-gold transition-all duration-500 shadow-xl">
                        Claim My Invitation
                    </button>
                </form>
                
                <p className="text-[10px] text-brand-black/30 font-medium tracking-widest uppercase mt-8">
                    Privacy prioritized. No spam, only elegance.
                </p>
            </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
