import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, Phone, Mail, MapPin, 
  Instagram, Facebook, Twitter, 
  MessageCircle, ExternalLink,
  HelpCircle, ChevronDown
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    weddingDate: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for reaching out. An Aisle & Remember concierge will contact you shortly.');
    setFormState({ name: '', email: '', weddingDate: '', subject: 'General Inquiry', message: '' });
  };

  const faqs = [
    { q: "What is your typical lead time for custom orders?", a: "Most custom souvenir orders require 14-21 business days from design approval to delivery. We recommend placing orders at least 2-3 months before your wedding date." },
    { q: "Do you offer international shipping?", a: "Yes, we ship our luxury keepsakes worldwide via express premium couriers to ensure they arrive safely and on time." },
    { q: "Can I request a physical sample before placing a bulk order?", a: "Absolutely. You can purchase a single sample of any item from our 'Single Sample' category. This allows you to experience the quality firsthand." },
    { q: "Is there a minimum order quantity (MOQ)?", a: "Standard MOQ is 24 units for most products. Some luxury gift boxes have lower MOQs starting at 12 units." }
  ];

  return (
    <div className="pt-32 pb-20 bg-brand-ivory min-h-screen">
      <section className="container mx-auto px-6 mb-20 text-center">
        <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block">Get In Touch</span>
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Let's start something <br /> <span className="italic">beautiful together.</span></h1>
        <p className="text-brand-black/50 font-light max-w-2xl mx-auto leading-relaxed">
          Whether you have a specific vision or need expert advice on luxury gifting, our concierge team is here to assist you every step of the way.
        </p>
      </section>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-8">
            <h3 className="text-xs uppercase tracking-widest font-bold text-brand-black/40 border-b border-brand-gold/10 pb-4">Our Studio</h3>
            
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gold shadow-sm flex-shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="font-serif text-xl mb-1">Visit Us</h4>
                <p className="text-sm font-light text-brand-black/60 leading-relaxed">
                  The White Atelier, Suit 402 <br />
                  128 Kensington High St, London W8 5RL
                </p>
                <a href="#" className="inline-flex items-center gap-1 text-[10px] text-gold font-bold uppercase mt-2 hover:translate-x-1 transition-transform">
                  View on maps <ExternalLink size={10} />
                </a>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gold shadow-sm flex-shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="font-serif text-xl mb-1">Write to Us</h4>
                <p className="text-sm font-light text-brand-black/60">hello@aisleandremember.com</p>
                <p className="text-sm font-light text-brand-black/60">concierge@aisleandremember.com</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gold shadow-sm flex-shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="font-serif text-xl mb-1">Call Us</h4>
                <p className="text-sm font-light text-brand-black/60">+44 (0) 20 7946 0123</p>
                <p className="text-sm font-light text-brand-black/60">Mon - Fri, 9am - 6pm GMT</p>
              </div>
            </div>
          </div>

          <div className="bg-brand-beige p-10 space-y-6">
            <h4 className="text-xs uppercase tracking-widest font-bold">Chat Live</h4>
            <p className="text-sm font-light text-brand-black/60">Prefer a quicker response? Our design consultants are available on WhatsApp for instant curation advice.</p>
            <a href="https://wa.me/something" className="flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 font-bold uppercase tracking-widest text-[10px] hover:opacity-90 transition-opacity">
              <MessageCircle size={16} /> WhatsApp Concierge
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white p-10 md:p-16 shadow-sm border border-brand-gold/5">
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-black/40">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={e => setFormState({...formState, name: e.target.value})}
                  className="w-full border-b border-brand-gold/20 py-3 focus:outline-none focus:border-gold font-light" 
                  placeholder="E.g. Elena Rossi"
                />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-black/40">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={e => setFormState({...formState, email: e.target.value})}
                  className="w-full border-b border-brand-gold/20 py-3 focus:outline-none focus:border-gold font-light" 
                  placeholder="E.g. elena@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-black/40">Wedding Date</label>
                <input 
                  type="date"
                  value={formState.weddingDate}
                  onChange={e => setFormState({...formState, weddingDate: e.target.value})}
                  className="w-full border-b border-brand-gold/20 py-3 focus:outline-none focus:border-gold font-light" 
                />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-black/40">Reason for Inquiry</label>
                <select 
                  value={formState.subject}
                  onChange={e => setFormState({...formState, subject: e.target.value})}
                  className="w-full border-b border-brand-gold/20 py-3 focus:outline-none focus:border-gold font-light bg-transparent"
                >
                  <option>General Inquiry</option>
                  <option>Custom Design Request</option>
                  <option>Bulk Order Discount</option>
                  <option>Shipping & Logistics</option>
                  <option>Samples Request</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-black/40">Your Vision</label>
              <textarea 
                rows={4}
                value={formState.message}
                onChange={e => setFormState({...formState, message: e.target.value})}
                className="w-full border-b border-brand-gold/20 py-3 focus:outline-none focus:border-gold font-light resize-none" 
                placeholder="Tell us about your wedding theme and which items you're interested in..."
              />
            </div>

            <button type="submit" className="w-full bg-brand-black text-white py-6 uppercase tracking-widest text-xs font-bold hover:bg-gold transition-all flex items-center justify-center gap-3">
              Send Inquiry <Send size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="container mx-auto px-6 mt-40 max-w-4xl">
        <div className="text-center mb-16">
          <HelpCircle size={32} className="mx-auto text-gold/30 mb-6" />
          <h2 className="text-4xl font-serif">Frequently Asked Questions</h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-brand-gold/10 bg-white overflow-hidden">
              <button 
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                className="w-full p-8 flex justify-between items-center text-left transition-colors hover:bg-brand-beige/30"
              >
                <span className="font-serif text-xl">{faq.q}</span>
                <ChevronDown className={cn("transition-transform duration-300", activeFaq === i && "rotate-180")} size={20} />
              </button>
              <AnimatePresence>
                {activeFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 pt-0 text-brand-black/60 font-light leading-relaxed border-t border-brand-gold/5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
