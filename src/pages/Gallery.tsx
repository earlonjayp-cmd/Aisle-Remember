import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Camera, Package, 
  Search, Filter, ChevronRight, 
  Maximize2, Instagram, MessageCircle 
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Gallery: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [activeFilter, setActiveFilter] = useState('All');

    const filters = ['All', 'Ceremony', 'Reception', 'Packaging', 'Behind the Scenes'];

    const galleryItems = [
        { id: 1, type: 'Ceremony', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800', title: 'Sarah & James: Sunset Vows' },
        { id: 2, type: 'Packaging', img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800', title: 'Custom Engraved Velvet Boxes' },
        { id: 3, type: 'Reception', img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800', title: 'Botanical Table Setting' },
        { id: 4, type: 'Ceremony', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800', title: 'Ivory Aisle Details' },
        { id: 5, type: 'Behind the Scenes', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800', title: 'Hand-pouring Scented Candles' },
        { id: 6, type: 'Reception', img: 'https://images.unsplash.com/photo-1520302823751-e30de447fa44?auto=format&fit=crop&q=80&w=800', title: 'Elena M. Event Styling' },
        { id: 7, type: 'Packaging', img: 'https://images.unsplash.com/photo-1622325363435-0959074744ce?auto=format&fit=crop&q=80&w=800', title: 'Monogrammed Silver Keys' },
        { id: 8, type: 'Ceremony', img: 'https://images.unsplash.com/photo-1606103920295-9a091573f160?auto=format&fit=crop&q=80&w=800', title: 'Luxury Favors Display' },
        { id: 9, type: 'Reception', img: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&q=80&w=800', title: 'Candlelight Celebration' }
    ];

    const filteredItems = galleryItems.filter(item => activeFilter === 'All' || item.type === activeFilter);

    return (
        <div className="pt-32 pb-20 bg-brand-ivory min-h-screen">
            <section className="container mx-auto px-6 mb-20 text-center">
                <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block">Visual Inspiration</span>
                <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">Moments worth <br /> <span className="italic">remembering.</span></h1>
                <p className="text-brand-black/50 font-light max-w-2xl mx-auto mb-12">
                    A curated collection of real weddings and events featuring Aisle & Remember keepsakes. See how our bespoke souvenirs add the final touch of luxury to every celebration.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    {filters.map(f => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={cn(
                                "px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all",
                                activeFilter === f ? "bg-brand-black text-white border-brand-black" : "border-brand-gold/20 text-brand-black hover:border-gold"
                            )}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </section>

            <section className="container mx-auto px-6">
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
                    {filteredItems.map((item) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            layout
                            className="relative group overflow-hidden break-inside-avoid cursor-pointer"
                            onClick={() => setSelectedImage(item.img)}
                        >
                            <img 
                                src={item.img} 
                                alt={item.title} 
                                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                                referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-brand-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 text-white">
                                <span className="text-[10px] uppercase tracking-widest font-bold mb-2 opacity-80">{item.type}</span>
                                <h4 className="font-serif text-xl">{item.title}</h4>
                            </div>
                            <div className="absolute top-6 right-6 w-10 h-10 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Maximize2 size={16} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Instagram CTA */}
            <section className="mt-40 bg-brand-beige py-32 overflow-hidden relative">
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <Instagram size={40} className="mx-auto text-gold mb-8" />
                    <h2 className="text-4xl md:text-5xl font-serif mb-6 italic">Follow our journey on social media</h2>
                    <p className="text-brand-black/60 font-light mb-12 max-w-xl mx-auto">
                        Tag us using #AisleAndRemember to be featured in our monthly wedding showcase.
                    </p>
                    <a href="#" className="inline-block bg-brand-black text-white px-10 py-5 uppercase tracking-widest text-xs font-bold hover:bg-gold transition-all">
                        @aisleandremember
                    </a>
                </div>
                
                {/* Visual decoration */}
                <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 border border-gold/10 rounded-full" />
                <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 border border-gold/10 rounded-full" />
            </section>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-brand-black/90 p-10 flex items-center justify-center"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="max-w-7xl max-h-full relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img src={selectedImage} className="max-w-full max-h-[85vh] object-contain rounded-sm" referrerPolicy="no-referrer" />
                            <button 
                                onClick={() => setSelectedImage(null)}
                                className="absolute -top-12 right-0 text-white hover:text-gold transition-colors"
                            >
                                <X size={32} />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
