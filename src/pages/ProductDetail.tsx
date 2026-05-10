import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, ShoppingBag, Heart, Share2, ShieldCheck, 
  Truck, ArrowLeft, Plus, Minus, ChevronRight,
  Gift, PenTool, Type, Palette
} from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { cn } from '../lib/utils';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = useMemo(() => PRODUCTS.find(p => p.id === id), [id]);
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState('description');
  const [activeImage, setActiveImage] = useState(0);
  
  // Customization State
  const [customText, setCustomText] = useState('');
  const [selectedFont, setSelectedFont] = useState('Classic Serif');
  const [selectedRibbon, setSelectedRibbon] = useState('Champagne');

  if (!product) return (
    <div className="pt-40 text-center container mx-auto px-6">
      <h2 className="text-3xl font-serif">Product Not Found</h2>
      <Link to="/shop" className="text-gold underline mt-4 inline-block">Back to Shop</Link>
    </div>
  );

  const handleAddToCart = () => {
    addToCart(product, quantity, {
      text: customText,
      font: selectedFont,
      ribbonColor: selectedRibbon
    });
    // In a real app, we'd trigger a success message or open the cart drawer
    alert('Added to your collection.');
  };

  const images = [product.image, ...Array(3).fill('https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=600')];

  const fonts = ['Classic Serif', 'Modern Sans', 'Elegant Script', 'Handwritten'];
  const ribbons = [
    { name: 'Champagne', color: '#F7E7CE' },
    { name: 'Dusty Rose', color: '#D4AFB9' },
    { name: 'Sage Green', color: '#B0C4B1' },
    { name: 'Ivory White', color: '#FFFFF0' }
  ];

  return (
    <div className="pt-32 pb-20 bg-brand-ivory">
      {/* Breadcrumbs */}
      <div className="container mx-auto px-6 mb-12">
        <nav className="flex items-center gap-4 text-xs uppercase tracking-widest font-medium text-brand-black/40">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-gold transition-colors">Shop</Link>
          <ChevronRight size={12} />
          <Link to={`/shop?category=${product.category}`} className="hover:text-gold transition-colors">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-brand-black">{product.name}</span>
        </nav>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Product Gallery */}
          <div className="lg:col-span-7">
            <div className="flex flex-col-reverse md:flex-row gap-6">
              {/* Thumbnails */}
              <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0">
                {images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      "w-20 h-24 flex-shrink-0 border-2 transition-all overflow-hidden",
                      activeImage === idx ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"
                    )}
                  >
                    <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
              
              {/* Main Image */}
              <div className="flex-grow aspect-[4/5] bg-white overflow-hidden relative group">
                <motion.img 
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  src={images[activeImage]} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button className="absolute bottom-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Product Tabs (Desktop Full Width under image or side) */}
            <div className="mt-20">
              <div className="flex border-b border-brand-gold/10 gap-12">
                {['description', 'specifications', 'reviews', 'shipping'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={cn(
                      "pb-6 text-xs uppercase tracking-[0.2em] font-bold transition-all relative",
                      selectedTab === tab ? "text-brand-black" : "text-brand-black/30 hover:text-brand-black/60"
                    )}
                  >
                    {tab}
                    {selectedTab === tab && (
                      <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
                    )}
                  </button>
                ))}
              </div>
              
              <div className="py-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="font-light leading-relaxed text-brand-black/70 max-w-2xl"
                  >
                    {selectedTab === 'description' && (
                      <div className="space-y-6">
                        <p>{product.description}</p>
                        <p>Perfect for intimate ceremonies and grand celebrations alike. Each unit is carefully inspected by our quality assurance team to ensuring your guests receive only the finest tokens of your appreciation.</p>
                        <ul className="space-y-2 list-disc pl-5 marker:text-gold">
                          <li>Eco-friendly sustainably sourced materials</li>
                          <li>Lead-free pigments and high-quality engraving</li>
                          <li>Includes our signature dust-protection sleeves</li>
                        </ul>
                      </div>
                    )}
                    {selectedTab === 'specifications' && (
                      <div className="grid grid-cols-2 gap-y-4">
                        <span className="font-bold text-brand-black uppercase text-[10px] tracking-widest">Dimensions</span>
                        <span>4.5" x 4.5" x 6.0"</span>
                        <span className="font-bold text-brand-black uppercase text-[10px] tracking-widest">Weight</span>
                        <span>250g per unit</span>
                        <span className="font-bold text-brand-black uppercase text-[10px] tracking-widest">Min. Order</span>
                        <span>24 units</span>
                        <span className="font-bold text-brand-black uppercase text-[10px] tracking-widest">Turnaround</span>
                        <span>14 - 21 Days</span>
                      </div>
                    )}
                    {selectedTab === 'reviews' && (
                        <div className="space-y-8">
                            <div className="flex items-center gap-4">
                                <h4 className="text-3xl font-serif">4.9</h4>
                                <div>
                                    <div className="flex gap-0.5">
                                        {[1,2,3,4,5].map(s => <Star key={s} size={12} className="fill-gold text-gold" />)}
                                    </div>
                                    <p className="text-[10px] uppercase font-bold text-brand-black/30">Based on 128 Reviews</p>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="border-b border-brand-gold/5 pb-6">
                                    <p className="italic font-serif text-lg mb-2">"Beyond our expectations. The engraving was crisp!"</p>
                                    <span className="text-[10px] font-bold uppercase">- Jessica W.</span>
                                </div>
                            </div>
                        </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Product Info & Options */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <div className="flex items-center gap-2 mb-4 text-xs font-bold text-gold uppercase tracking-widest">
                <Star size={12} className="fill-gold" />
                <span>Award Winning Favorite</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-6 mb-8">
                <p className="text-3xl font-medium">${product.price.toFixed(2)}</p>
                <div className="h-4 w-px bg-brand-gold/20" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-brand-black/40">In Stock • Ships in 14 days</span>
              </div>
              <p className="text-brand-black/60 font-light leading-relaxed">
                Hand-finished and custom-tailored for your wedding. Please allow time for our artisans to craft your items with the precision they deserve.
              </p>
            </div>

            {/* Customization Panel */}
            <div className="bg-white p-8 space-y-10 rounded-sm shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                    <PenTool size={14} className="text-gold" /> Personalization
                  </h3>
                  <span className="text-[10px] text-brand-black/30 font-medium">UP TO 32 CHARS</span>
                </div>
                <input 
                  type="text" 
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Names & Date (e.g. Sarah & Mark 24.08.24)"
                  className="w-full bg-brand-ivory border border-brand-gold/10 p-4 focus:outline-none focus:border-gold font-light"
                />
              </div>

              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                  <Type size={14} className="text-gold" /> Typography Style
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {fonts.map(font => (
                    <button
                      key={font}
                      onClick={() => setSelectedFont(font)}
                      className={cn(
                        "py-3 text-[10px] uppercase tracking-widest font-bold border transition-all",
                        selectedFont === font ? "bg-brand-black text-white border-brand-black" : "border-brand-gold/10 hover:border-gold"
                      )}
                    >
                      {font}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                  <Palette size={14} className="text-gold" /> Ribbon Finish
                </h3>
                <div className="flex gap-4">
                  {ribbons.map(ribbon => (
                    <button
                      key={ribbon.name}
                      onClick={() => setSelectedRibbon(ribbon.name)}
                      className={cn(
                        "w-10 h-10 rounded-full border-2 transition-all p-0.5",
                        selectedRibbon === ribbon.name ? "border-gold scale-110" : "border-transparent"
                      )}
                      title={ribbon.name}
                    >
                      <div className="w-full h-full rounded-full shadow-inner" style={{ backgroundColor: ribbon.color }} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-brand-gold/10 flex items-center justify-between">
                  <div className="flex items-center gap-4 bg-brand-ivory border border-brand-gold/10 p-1">
                    <button 
                        onClick={() => setQuantity(q => Math.max(24, q - 1))}
                        className="w-10 h-10 flex items-center justify-center hover:text-gold transition-colors"
                    >
                        <Minus size={14} />
                    </button>
                    <span className="w-10 text-center font-medium">{quantity}</span>
                    <button 
                        onClick={() => setQuantity(q => q + 1)}
                        className="w-10 h-10 flex items-center justify-center hover:text-gold transition-colors"
                    >
                        <Plus size={14} />
                    </button>
                  </div>
                  <button 
                    onClick={handleAddToCart}
                    className="flex-grow ml-4 bg-brand-black text-white h-12 uppercase tracking-[0.2em] text-[10px] font-bold flex items-center justify-center gap-3 hover:bg-gold transition-all"
                  >
                    <ShoppingBag size={14} /> Add To Collection
                  </button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 text-brand-black/60">
                <Truck size={18} className="text-gold" />
                <span className="text-xs font-medium tracking-wide">COMPLIMENTARY SHIPPING ON ORDERS OVER $500</span>
              </div>
              <div className="flex items-center gap-4 text-brand-black/60">
                <Gift size={18} className="text-gold" />
                <span className="text-xs font-medium tracking-wide">LUXURY AISLE & REMEMBER BOX INCLUDED</span>
              </div>
              <div className="flex items-center gap-4 text-brand-black/60">
                <ShieldCheck size={18} className="text-gold" />
                <span className="text-xs font-medium tracking-wide">IDENTITY & AUTHENTICITY GUARANTEE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-40 pt-20 border-t border-brand-gold/10">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-serif">You May Also Love</h2>
              <p className="text-[10px] uppercase tracking-widest text-gold font-bold mt-2">Recommended Pairings</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
};
