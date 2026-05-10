import React from 'react';
import { motion } from 'motion/react';
import { Award, Heart, Shield, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-brand-ivory overflow-hidden">
      {/* Hero */}
      <section className="container mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block"
            >
              Our Story
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-serif mb-8 leading-tight"
            >
              Crafting memories that <br />
              <span className="italic">last a lifetime.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg font-light text-brand-black/70 leading-relaxed mb-10 max-w-xl"
            >
              Founded in 2018, Aisle & Remember began with a simple belief: the finest tokens of luxury should be accessible to every couple who wishes to honor their guests with elegance.
            </motion.p>
            <Link to="/contact" className="inline-block bg-brand-black text-white px-10 py-5 uppercase tracking-widest text-xs font-bold hover:bg-gold transition-all">
              Connect With Us
            </Link>
          </div>
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="aspect-square relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1606103920295-9a091573f160?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover rounded-sm shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -left-10 bg-brand-white p-10 shadow-xl hidden md:block">
                <span className="text-4xl font-serif text-gold">25,000+</span>
                <p className="text-[10px] uppercase tracking-widest font-bold text-brand-black/40 mt-2">Weddings Celebration</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-brand-beige">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: Heart, title: 'Passion First', desc: 'Every item is curated with romantic intent and deep respect for the craft.' },
              { icon: Shield, title: 'Uncompromising Quality', desc: 'We only use museum-grade materials and hand-finished techniques.' },
              { icon: Users, title: 'Personal Touch', desc: 'Our designers work directly with you to ensure your vision comes to life.' },
              { icon: Award, title: 'Luxury Gifting', desc: 'Recipient-ready items featuring our signature gold-embossed packaging.' }
            ].map((v, i) => (
              <div key={i} className="space-y-6">
                <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-gold">
                  <v.icon size={24} />
                </div>
                <h3 className="text-2xl font-serif">{v.title}</h3>
                <p className="text-brand-black/60 font-light leading-relaxed text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Details */}
      <section className="py-32">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <img 
            src="https://images.unsplash.com/photo-1544933863-149c9535f299?auto=format&fit=crop&q=80&w=800"
            className="w-full h-[700px] object-cover rounded-sm"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col justify-center space-y-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">The Craftsmanship Behind the Souvenirs</h2>
              <p className="text-brand-black/60 font-light text-lg leading-relaxed">
                Behind every candle, keychain, and gift box is a team of artisans who understand that these aren't just objects—they are time capsules. We spend months prototyping new designs, ensuring that every edge is smoothed and every engraving is deep and clear.
              </p>
            </div>
            <div className="space-y-8">
              <div className="flex gap-6">
                <span className="text-4xl font-serif text-gold/30">01</span>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest mb-2">Design & Concept</h4>
                  <p className="text-sm font-light text-brand-black/50">Modern aesthetics meet traditional sentimental values.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <span className="text-4xl font-serif text-gold/30">02</span>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest mb-2">Material Sourcing</h4>
                  <p className="text-sm font-light text-brand-black/50">Only the finest soy wax, premium leather, and metals.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <span className="text-4xl font-serif text-gold/30">03</span>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest mb-2">Final Polish</h4>
                  <p className="text-sm font-light text-brand-black/50">Three-stage quality check before luxury boxing.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-32 bg-brand-white">
        <div className="container mx-auto px-6 text-center mb-20">
          <h2 className="text-4xl font-serif mb-4 text-center">Meet the Visionaries</h2>
          <p className="text-brand-black/40 font-light uppercase tracking-widest text-[10px]">The hearts behind Aisle & Remember</p>
        </div>
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { name: 'Isabella Thorne', role: 'Creative Director', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
            { name: 'Lucas Sterling', role: 'Master Craftsman', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' },
            { name: 'Sophia Rossi', role: 'Lead Designer', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400' }
          ].map((m, i) => (
            <div key={i} className="text-center group">
              <div className="aspect-[4/5] overflow-hidden rounded-sm mb-6 relative">
                 <img src={m.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h4 className="text-xl font-serif">{m.name}</h4>
              <p className="text-[10px] uppercase font-bold text-gold tracking-widest mt-1">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
