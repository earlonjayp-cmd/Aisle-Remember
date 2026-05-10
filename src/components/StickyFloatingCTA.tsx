import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';

export const StickyFloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 50 }}
          className="fixed bottom-8 right-8 z-[90] flex flex-col items-end gap-4"
        >
          <div className="bg-white p-4 shadow-xl rounded-sm border border-brand-gold/10 max-w-[200px] hidden md:block">
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-black/40 mb-1">Live Concierge</p>
            <p className="text-xs font-medium leading-relaxed">Have a question about customization? Chat with us.</p>
          </div>
          <a
            href="https://wa.me/something"
            target="_blank"
            rel="noopener noreferrer"
            className="w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group"
          >
            <MessageCircle size={32} className="group-hover:rotate-12 transition-transform" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
