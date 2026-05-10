import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, X, ChevronDown, SlidersHorizontal, Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const categoryFilter = searchParams.get('category') || 'All';
  const priceFilter = searchParams.get('price') || 'All';
  const sortFilter = searchParams.get('sort') || 'featured';

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const priceRanges = [
    { label: 'All', value: 'All' },
    { label: 'Under $15', value: '0-15' },
    { label: '$15 - $30', value: '15-30' },
    { label: 'Over $30', value: '30-1000' }
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchCategory = categoryFilter === 'All' || p.category === categoryFilter;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchPrice = true;
      if (priceFilter !== 'All') {
        const [min, max] = priceFilter.split('-').map(Number);
        matchPrice = p.price >= min && p.price <= max;
      }
      
      return matchCategory && matchSearch && matchPrice;
    }).sort((a, b) => {
      if (sortFilter === 'price-asc') return a.price - b.price;
      if (sortFilter === 'price-desc') return b.price - a.price;
      if (sortFilter === 'rating') return b.rating - a.rating;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [categoryFilter, priceFilter, sortFilter, searchQuery]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'All') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="pt-32 pb-20 bg-brand-ivory min-h-screen">
      {/* Header */}
      <div className="container mx-auto px-6 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h1 className="text-5xl md:text-6xl font-serif mb-4">Our Collections</h1>
            <p className="text-brand-black/50 font-light max-w-lg">
              Explore our curated selection of high-end wedding keepsakes, each customizable to match your unique celebration.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-black/30" size={18} />
              <input 
                type="text" 
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white border border-brand-gold/20 rounded-full py-3 pl-10 pr-6 text-sm focus:outline-none focus:border-gold w-full md:w-64"
              />
            </div>
            <button 
              onClick={() => setIsFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-brand-black text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest"
            >
              <Filter size={16} /> Filters
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex gap-12">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0 space-y-10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-brand-gold/20 pb-4">Categories</h3>
              <div className="space-y-4">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => updateFilter('category', cat)}
                    className={cn(
                      "block text-sm font-light transition-all hover:translate-x-2",
                      categoryFilter === cat ? "text-gold font-medium translate-x-2" : "text-brand-black/60"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-brand-gold/20 pb-4">Price Range</h3>
              <div className="space-y-4">
                {priceRanges.map(range => (
                  <button
                    key={range.value}
                    onClick={() => updateFilter('price', range.value)}
                    className={cn(
                      "block text-sm font-light transition-all hover:translate-x-2",
                      priceFilter === range.value ? "text-gold font-medium translate-x-2" : "text-brand-black/60"
                    )}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-brand-gold/20 pb-4">Sort By</h3>
              <select 
                value={sortFilter}
                onChange={(e) => updateFilter('sort', e.target.value)}
                className="w-full bg-transparent border-none text-sm font-light focus:ring-0 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-40 bg-white/50 rounded-lg">
                <p className="font-serif text-2xl text-brand-black/40">No products found matching your luxury criteria.</p>
                <button 
                  onClick={() => {
                    setSearchParams({});
                    setSearchQuery('');
                  }}
                  className="mt-6 text-gold underline font-medium"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-brand-black/40 z-[100]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-sm bg-brand-ivory z-[110] p-8 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-2xl font-serif">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)}>
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-12">
                <div>
                  <h3 className="text-xs uppercase tracking-widest font-bold mb-6 text-brand-black/40">Categories</h3>
                  <div className="flex flex-wrap gap-3">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => updateFilter('category', cat)}
                        className={cn(
                          "px-4 py-2 rounded-full text-xs font-medium border transition-all",
                          categoryFilter === cat ? "bg-gold border-gold text-white" : "border-brand-gold/20 text-brand-black"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest font-bold mb-6 text-brand-black/40">Price Range</h3>
                  <div className="flex flex-wrap gap-3">
                    {priceRanges.map(range => (
                      <button
                        key={range.value}
                        onClick={() => updateFilter('price', range.value)}
                        className={cn(
                          "px-4 py-2 rounded-full text-xs font-medium border transition-all",
                          priceFilter === range.value ? "bg-gold border-gold text-white" : "border-brand-gold/20 text-brand-black"
                        )}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest font-bold mb-6 text-brand-black/40">Sort By</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Featured', val: 'featured' },
                      { label: 'Price: Low-High', val: 'price-asc' },
                      { label: 'Price: High-Low', val: 'price-desc' },
                      { label: 'Highest Rated', val: 'rating' }
                    ].map(opt => (
                      <button
                        key={opt.val}
                        onClick={() => updateFilter('sort', opt.val)}
                        className={cn(
                          "px-4 py-3 rounded-sm text-[10px] font-bold uppercase tracking-widest border transition-all text-center",
                          sortFilter === opt.val ? "bg-brand-black border-brand-black text-white" : "border-brand-gold/20 text-brand-black"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-20 pt-8 border-t border-brand-gold/10">
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full bg-brand-black text-white py-4 uppercase tracking-widest text-xs font-bold"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
