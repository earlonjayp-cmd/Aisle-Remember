import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-beige pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-serif tracking-tight">
              <span className="text-gold">Aisle</span> & Remember
            </Link>
            <p className="text-brand-black/60 leading-relaxed font-light">
              Crafting timeless memories through elegant, personalized wedding souvenirs. Handcrafted with love for your special day.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-widest font-bold">Discovery</h4>
            <ul className="space-y-4 font-light text-brand-black/70">
              <li><Link to="/shop" className="hover:text-gold transition-colors">All Collections</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Wedding Gallery</Link></li>
              <li><Link to="/customization" className="hover:text-gold transition-colors">Customization Tool</Link></li>
              <li><Link to="/shop?featured=true" className="hover:text-gold transition-colors">Best Sellers</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-widest font-bold">Company</h4>
            <ul className="space-y-4 font-light text-brand-black/70">
              <li><Link to="/about" className="hover:text-gold transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-gold transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-widest font-bold">Newsletter</h4>
            <p className="text-xs text-brand-black/60 tracking-wide uppercase italic font-medium">Join our mailing list for wedding inspiration.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email address"
                className="w-full bg-white border-b border-brand-gold/30 py-3 pr-10 focus:outline-none focus:border-gold font-light"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-gold hover:translate-x-1 transition-transform">
                <Mail size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-brand-gold/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-medium text-brand-black/40">
          <p>© 2024 AISLE & REMEMBER. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <span>PRIVACY</span>
            <span>COOKIES</span>
            <span>ACCESSIBILITY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
