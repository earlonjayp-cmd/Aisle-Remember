import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PenTool, Type, Palette, Layout, 
  Trash2, Download, Save, Share2,
  ChevronRight, ArrowRight, Star,
  CheckCircle2, Box, Sparkles
} from 'lucide-react';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';
import { useCart } from '../context/CartContext';

export const Customization: React.FC = () => {
    const { addToCart } = useCart();
    
    // Design State
    const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
    const [text, setText] = useState('Sarah & James');
    const [date, setDate] = useState('24.08.24');
    const [font, setFont] = useState('font-serif');
    const [ribbonColor, setRibbonColor] = useState('#FDFCF8');
    const [packaging, setPackaging] = useState('Signature Box');
    
    const fonts = [
        { name: 'Elegant Serif', class: 'font-serif' },
        { name: 'Minimal Sans', class: 'font-sans' },
        { name: 'Classic Garamond', class: 'font-serif italic' },
        { name: 'Modern Script', class: 'font-serif uppercase tracking-[0.3em]' }
    ];

    const colors = [
        { name: 'Ivory', hex: '#FDFCF8' },
        { name: 'Champagne', hex: '#F7E7CE' },
        { name: 'Dusty Rose', hex: '#D4AFB9' },
        { name: 'Sage', hex: '#B0C4B1' },
        { name: 'Midnight', hex: '#1A1A1A' }
    ];

    const packagingOptions = ['Signature Box', 'Velvet Pouch', 'Glass Cloche'];

    const handleSave = () => {
        addToCart(selectedProduct, 24, {
            text: `${text} | ${date}`,
            font: font,
            ribbonColor: ribbonColor
        });
        alert('Your custom design has been saved to your collection.');
    };

    return (
        <div className="pt-32 pb-20 bg-brand-ivory min-h-screen">
            <section className="container mx-auto px-6 mb-16">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                    <div>
                        <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block">Interactive Studio</span>
                        <h1 className="text-5xl md:text-6xl font-serif">Design Your <span className="italic">Legacy</span></h1>
                    </div>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-black/40 hover:text-gold transition-colors px-4 py-2 border border-brand-gold/10">
                            <Download size={14} /> Download PDF
                        </button>
                        <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-black/40 hover:text-gold transition-colors px-4 py-2 border border-brand-gold/10">
                            <Share2 size={14} /> Share Design
                        </button>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Preview Panel */}
                <div className="lg:col-span-7 space-y-8">
                    <div className="aspect-square bg-white relative overflow-hidden shadow-2xl rounded-sm group">
                        <motion.img 
                            key={selectedProduct.id}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            src={selectedProduct.image} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                        />
                        
                        {/* Interactive Overlay Mockup */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <div className="bg-white/40 backdrop-blur-[1px] p-12 border border-white/20 shadow-lg select-none text-center">
                                <motion.p 
                                    animate={{ opacity: [0, 1] }}
                                    className={cn("text-3xl lg:text-5xl text-brand-black/80 mb-2", font)}
                                >
                                    {text || 'Your Names'}
                                </motion.p>
                                <motion.p 
                                    animate={{ opacity: [0, 1] }}
                                    className={cn("text-lg lg:text-xl text-gold/60", font)}
                                >
                                    {date || 'DD.MM.YY'}
                                </motion.p>
                            </div>
                            
                            {/* Visual Ribbon Mockup */}
                            <motion.div 
                                animate={{ scale: [0.9, 1] }}
                                className="mt-8 w-48 h-2 shadow-sm"
                                style={{ backgroundColor: ribbonColor }}
                            />
                        </div>

                        <div className="absolute top-8 left-8 flex items-center gap-2 bg-brand-black/80 text-white text-[10px] uppercase tracking-widest px-4 py-2 font-bold backdrop-blur-md">
                            <Sparkles size={12} className="text-gold" /> Live Preview Rendering
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                        <div className="bg-white p-6 shadow-sm border border-brand-gold/5 flex items-center gap-4">
                            <Box size={24} className="text-gold/40" />
                            <div>
                                <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-black/40">Packaging</h4>
                                <p className="font-serif text-sm">{packaging}</p>
                            </div>
                        </div>
                        <div className="bg-white p-6 shadow-sm border border-brand-gold/5 flex items-center gap-4">
                            <PenTool size={24} className="text-gold/40" />
                            <div>
                                <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-black/40">Finish</h4>
                                <p className="font-serif text-sm">Gold foil emboss</p>
                            </div>
                        </div>
                        <div className="bg-white p-6 shadow-sm border border-brand-gold/5 flex items-center gap-4">
                            <CheckCircle2 size={24} className="text-gold" />
                            <div>
                                <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-black/40">Quality</h4>
                                <p className="font-serif text-sm">Cerified Premium</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Configuration Panel */}
                <div className="lg:col-span-5 space-y-10">
                    <div className="glass p-10 space-y-12">
                        {/* Product Selection */}
                        <div className="space-y-6">
                            <h3 className="text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                                <Layout size={14} className="text-gold" /> Base Selection
                            </h3>
                            <div className="grid grid-cols-4 gap-3">
                                {PRODUCTS.slice(0, 4).map(p => (
                                    <button
                                        key={p.id}
                                        onClick={() => setSelectedProduct(p)}
                                        className={cn(
                                            "aspect-square overflow-hidden border-2 transition-all",
                                            selectedProduct.id === p.id ? "border-gold scale-105" : "border-white/20 opacity-60"
                                        )}
                                    >
                                        <img src={p.image} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                            <p className="text-[10px] text-brand-black/40 uppercase font-bold tracking-widest">Base Item: <span className="text-brand-black">{selectedProduct.name}</span></p>
                        </div>

                        {/* Text Settings */}
                        <div className="space-y-6">
                            <h3 className="text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                                <PenTool size={14} className="text-gold" /> Engraving Text
                            </h3>
                            <div className="space-y-4">
                                <input 
                                    type="text" 
                                    value={text}
                                    onChange={e => setText(e.target.value)}
                                    placeholder="Couple Names"
                                    className="w-full bg-white border border-brand-gold/10 p-4 focus:outline-none focus:border-gold font-light"
                                />
                                <input 
                                    type="text" 
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                    placeholder="Wedding Date"
                                    className="w-full bg-white border border-brand-gold/10 p-4 focus:outline-none focus:border-gold font-light"
                                />
                            </div>
                        </div>

                        {/* Font Selection */}
                        <div className="space-y-6">
                            <h3 className="text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                                <Type size={14} className="text-gold" /> Typography
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {fonts.map(f => (
                                    <button
                                        key={f.name}
                                        onClick={() => setFont(f.class)}
                                        className={cn(
                                            "py-4 text-xs tracking-widest border transition-all",
                                            font === f.class ? "bg-brand-black text-white border-brand-black shadow-lg" : "bg-white border-brand-gold/10 hover:border-gold"
                                        )}
                                    >
                                        <span className={f.class}>{f.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Ribbon Color */}
                        <div className="space-y-6">
                            <h3 className="text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                                <Palette size={14} className="text-gold" /> Finishing Ribbon
                            </h3>
                            <div className="flex gap-4">
                                {colors.map(c => (
                                    <button
                                        key={c.name}
                                        onClick={() => setRibbonColor(c.hex)}
                                        className={cn(
                                            "w-10 h-10 rounded-full border-2 transition-all p-1",
                                            ribbonColor === c.hex ? "border-gold scale-110" : "border-transparent"
                                        )}
                                        title={c.name}
                                    >
                                        <div className="w-full h-full rounded-full shadow-inner" style={{ backgroundColor: c.hex }} />
                                    </button>
                                ))}
                            </div>
                            <p className="text-[10px] text-brand-black/40 uppercase font-bold tracking-widest">Selected Color: <span className="text-brand-black">{colors.find(c => c.hex === ribbonColor)?.name}</span></p>
                        </div>

                        {/* Packaging Selection */}
                        <div className="space-y-6">
                            <h3 className="text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                                <Box size={14} className="text-gold" /> Signature Packaging
                            </h3>
                            <div className="grid grid-cols-3 gap-3">
                                {packagingOptions.map(p => (
                                    <button
                                        key={p}
                                        onClick={() => setPackaging(p)}
                                        className={cn(
                                            "py-3 text-[9px] uppercase font-bold tracking-widest border transition-all",
                                            packaging === p ? "bg-brand-black text-white border-brand-black" : "bg-white border-brand-gold/10"
                                        )}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="pt-10 flex gap-4">
                            <button 
                                onClick={handleSave}
                                className="flex-grow bg-brand-black text-white py-6 uppercase tracking-widest text-xs font-bold hover:bg-gold transition-all shadow-xl flex items-center justify-center gap-2"
                            >
                                <Save size={16} /> Save Design
                            </button>
                        </div>
                    </div>

                    <div className="bg-brand-white p-10 border border-brand-gold/10 space-y-6">
                        <div className="flex justify-between items-center text-sm font-light">
                            <span>Base Item Price</span>
                            <span>${selectedProduct.price.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-light">
                            <span>Personalization Fee</span>
                            <span>$3.50</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-light">
                            <span>Packaging Upgrade</span>
                            <span>{packaging === 'Signature Box' ? 'Complimentary' : '$2.00'}</span>
                        </div>
                        <div className="pt-6 border-t border-brand-gold/5 flex justify-between items-center">
                            <h4 className="font-serif text-2xl">Unit Total</h4>
                            <h4 className="font-serif text-2xl text-gold">${(selectedProduct.price + 3.50 + (packaging === 'Signature Box' ? 0 : 2)).toFixed(2)}</h4>
                        </div>
                        <p className="text-[10px] text-center text-brand-black/40 font-bold uppercase tracking-widest">Pricing based on MOQ of 24 units</p>
                    </div>
                </div>
            </div>

            {/* Related/Featured Section */}
            <section className="container mx-auto px-6 mt-40">
                <div className="bg-brand-black text-white p-20 text-center space-y-10 relative overflow-hidden">
                    <div className="relative z-10">
                        <Star size={32} className="mx-auto text-gold mb-8" />
                        <h2 className="text-4xl md:text-5xl font-serif max-w-2xl mx-auto italic">Need expert design assistance?</h2>
                        <p className="text-white/50 font-light max-w-xl mx-auto">Our lead designer offers complimentary 15-minute consultations to help you perfect your keepsake selection.</p>
                        <Link to="/contact" className="inline-block mt-8 text-xs font-bold uppercase tracking-[0.3em] border-b border-gold/30 pb-2 hover:border-gold transition-all">Book Consultation</Link>
                    </div>
                    {/* Decoration */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full translate-x-20 -translate-y-20 blur-3xl" />
                </div>
            </section>
        </div>
    );
};
