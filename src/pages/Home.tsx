import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Truck, Award, Hammer, Package, ChevronRight, Play } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../constants';

export const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.filter(p => p.featured).slice(0, 3);
  const bestSellers = PRODUCTS.slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1920" 
            alt="Wedding Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-ivory/40 backdrop-blur-[2px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 pt-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-[1.1]">
                Beautiful Wedding <br />
                <span className="italic text-gold">Souvenirs</span> Your <br />
                Guests Will Treasure
              </h1>
              <p className="text-lg md:text-xl font-light text-brand-black/70 mb-12 max-w-xl leading-relaxed">
                Handcrafted, personalized keepsakes designed to preserve the magic of your special day. Nationwide delivery with premium packaging.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <Link 
                  to="/shop" 
                  className="bg-brand-black text-white px-10 py-5 uppercase tracking-widest text-xs font-bold hover:bg-gold transition-all duration-500 text-center"
                >
                  Shop Collection
                </Link>
                <Link 
                  to="/customization" 
                  className="border border-brand-black/20 text-brand-black px-10 py-5 uppercase tracking-widest text-xs font-bold hover:border-gold hover:text-gold transition-all duration-500 text-center"
                >
                  Customize Yours
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-20 flex flex-wrap gap-8 md:gap-12"
            >
              {[
                { icon: Hammer, label: 'Handmade' },
                { icon: Package, label: 'Personalized' },
                { icon: Award, label: 'Premium Packaging' },
                { icon: Truck, label: 'Nationwide Delivery' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center text-gold">
                    <item.icon size={14} />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-black/60">{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-32 bg-brand-white">
        <div className="container mx-auto px-6 text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Curated Collections</h2>
          <p className="text-brand-black/50 font-light tracking-wide uppercase text-xs">Exquisite tokens for every wedding theme</p>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Artisanal Keepsakes', cat: 'Keepsakes', img: '/images/wooden_combs.png' },
            { name: 'Ceremony Elegance', cat: 'Ceremony', img: '/images/native_fan.png' },
            { name: 'Modern Accessories', cat: 'Hair Accessories', img: '/images/claw_clips.png' }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="relative group cursor-pointer overflow-hidden aspect-[3/4]"
            >
              <img 
                src={item.img} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex flex-col justify-end p-10 text-white translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[10px] uppercase tracking-widest font-bold mb-2 opacity-80">{item.cat}</span>
                <h3 className="text-3xl font-serif mb-6">{item.name}</h3>
                <Link to={`/shop?category=${item.cat}`} className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold group/btn">
                  Explore <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-brand-beige">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800" 
                alt="Craftsmanship" 
                className="w-full h-[600px] object-cover rounded-t-full shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 bg-brand-white p-12 shadow-xl max-w-sm hidden md:block">
                <p className="font-serif text-2xl italic mb-4">"A keepsake shouldn't just be an item, but a doorway to a memory."</p>
                <div className="flex items-center gap-2">
                  <Star size={12} className="fill-gold text-gold" />
                  <Star size={12} className="fill-gold text-gold" />
                  <Star size={12} className="fill-gold text-gold" />
                  <Star size={12} className="fill-gold text-gold" />
                  <Star size={12} className="fill-gold text-gold" />
                </div>
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block">The Aisle & Remember Choice</span>
                <h2 className="text-4xl md:text-5xl font-serif mb-8">Why couples trust us for their forever keepsakes</h2>
                <p className="text-brand-black/60 font-light leading-relaxed text-lg">
                  We believe that every detail of your wedding should reflect the unique love story you share. That's why we pour our hearts into every single souvenir we create.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {[
                  { title: 'Premium Materials', desc: 'Sourced from the finest local and international suppliers.' },
                  { title: 'Artisanal Craft', desc: 'Each item is hand-finished by our master craftsmen.' },
                  { title: 'Fast Customization', desc: 'Bespoke designs ready in as little as 10 business days.' },
                  { title: 'Elegant Gifting', desc: 'Wrapped in our signature ivory and gold packaging.' }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-3">
                    <h4 className="font-serif text-xl">{item.title}</h4>
                    <p className="text-sm text-brand-black/50 font-light leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Carousel (Simplified for now) */}
      <section className="py-32 bg-brand-white overflow-hidden">
        <div className="container mx-auto px-6 flex justify-between items-end mb-16">
          <div>
            <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block">Trending Now</span>
            <h2 className="text-4xl md:text-5xl font-serif">Bridal Favorites</h2>
          </div>
          <Link to="/shop" className="text-xs uppercase tracking-widest font-bold border-b border-brand-black/20 pb-2 hover:border-gold hover:text-gold transition-all">
            View All Best Sellers
          </Link>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Customization Process */}
      <section className="py-32 bg-brand-black text-brand-white">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-6 block">Made Especially For You</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-20 leading-tight">Your vision, our craftsmanship</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            {/* Connector Lines */}
            <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-px bg-white/10" />
            
            {[
              { num: '01', title: 'Curate', desc: 'Select from our luxury collections' },
              { num: '02', title: 'Personalize', desc: 'Add your names, dates & monogram' },
              { num: '03', title: 'Approve', desc: 'Digital mockup sent for your sign-off' },
              { num: '04', title: 'Deliver', desc: 'Receive your perfectly packaged favors' }
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 space-y-6">
                <div className="w-20 h-20 bg-brand-black border border-white/20 rounded-full flex items-center justify-center mx-auto text-gold font-serif text-2xl group-hover:bg-gold group-hover:text-white transition-all">
                  {step.num}
                </div>
                <h4 className="font-serif text-xl tracking-wide">{step.title}</h4>
                <p className="text-white/40 font-light text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-32 bg-brand-ivory">
        <div className="container mx-auto px-6 text-center mb-20">
          <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block">Kind Words</span>
          <h2 className="text-4xl font-serif">From our wonderful couples</h2>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { name: 'Sarah & James', year: '2023', text: 'The personalized candles were the talk of our wedding! The gold foil was absolutely stunning and matches our theme perfectly.' },
            { name: 'Elena M.', year: 'Wedding Planner', text: 'Official souvenir partner for many of my premium clients. Their attention to detail and reliable delivery is unmatched in the industry.' },
            { name: 'Michael & David', year: '2024', text: 'We wanted something masculine yet elegant for our winter wedding souvenirs. The engraved keepsakes were exactly what we imagined.' }
          ].map((review, idx) => (
            <div key={idx} className="bg-white p-12 shadow-sm rounded-sm text-center space-y-6 flex flex-col justify-center">
              <div className="flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} className="fill-gold text-gold" />)}
              </div>
              <p className="italic font-light text-brand-black/70 leading-relaxed font-serif text-lg">"{review.text}"</p>
              <div>
                <h5 className="font-bold text-xs uppercase tracking-widest">{review.name}</h5>
                <span className="text-[10px] text-brand-black/30 font-medium tracking-[0.2em]">{review.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-40 relative">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920" 
            alt="Final CTA" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-gold/80 mix-blend-multiply" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto space-y-10"
          >
            <h2 className="text-5xl md:text-6xl font-serif">Create Unforgettable Memories Today</h2>
            <p className="text-xl font-light opacity-90 leading-relaxed">
              Let us help you find the perfect way to say "Thank You" to the people who mean the most.
            </p>
            <div className="pt-6">
              <Link 
                to="/customization" 
                className="inline-block bg-white text-brand-black px-12 py-6 uppercase tracking-widest text-xs font-bold hover:bg-brand-black hover:text-white transition-all duration-500 shadow-2xl"
              >
                Start Your Design
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
