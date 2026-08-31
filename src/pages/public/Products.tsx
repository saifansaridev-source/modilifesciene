import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Search, Filter, Package, Sparkles, X, ChevronRight, 
  Layers, ShieldCheck, Phone, CheckCircle2, ArrowRight,
  Shield, Microscope, Clock, Truck, Building2, Send, Zap, Leaf, MessageCircle
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

interface ProductItem {
  _id?: string;
  id?: string;
  name: string;
  composition: string;
  category: string;
  description: string;
  packSize: string;
  imageUrl: string;
  isFeatured?: boolean;
  sortOrder?: number;
}

const CATEGORIES = [
  "All",
  "Tablets",
  "Syrups & Suspensions",
  "Injections",
  "Capsules",
  "Dry Syrup",
  "Gel & Ointment",
  "Oral Solution / Nano Shot",
];

const CATEGORY_TILES = [
  { name: "Tablets", count: "10+ Formulations", img: "/images/products.jpg", desc: "Solid oral dosage with precision coating" },
  { name: "Syrups & Suspensions", count: "9+ Formulations", img: "/images/hero.jpg", desc: "Sugar-free and flavoured liquid syrups" },
  { name: "Injections", count: "4+ Formulations", img: "/images/lab.jpg", desc: "Sterile aqueous & ampoule parenterals" },
  { name: "Capsules", count: "3+ Formulations", img: "/images/manufacturing.jpg", desc: "Softgels & hard gelatin capsules" },
  { name: "Dry Syrup", count: "2+ Formulations", img: "/images/products.jpg", desc: "Reconstitutable pediatric suspensions" },
  { name: "Gel & Ointment", count: "Topical Formulations", img: "/images/hero.jpg", desc: "Analgesic & therapeutic topical gels" },
  { name: "Oral Solution / Nano Shot", count: "Vitamin D3 Shots", img: "/images/lab.jpg", desc: "High bioavailability nano-emulsions" },
];

const WHY_OUR_PRODUCTS = [
  {
    icon: Leaf,
    title: "100% Standardized Botanical Extracts",
    desc: "Every herbal ingredient is authenticated and standardized for active chemical markers before formulation.",
    bg: "bg-[#EDF8EE]",
    color: "text-[#39B54A]"
  },
  {
    icon: Microscope,
    title: "Triple-Stage Analytical Testing",
    desc: "Raw materials, in-process bulk, and finished batches undergo rigorous assay, dissolution, and microbial screening.",
    bg: "bg-[#E8F6FC]",
    color: "text-[#29ABE2]"
  },
  {
    icon: ShieldCheck,
    title: "Tamper-Evident & Moisture-Resistant Packaging",
    desc: "Aluminum-aluminum blister strips, amber glass bottles, and induction-sealed caps to guarantee product shelf-life.",
    bg: "bg-[#EEF0FB]",
    color: "text-[#2E3092]"
  },
  {
    icon: Clock,
    title: "Strict Stability & Shelf-Life Validation",
    desc: "Real-time and accelerated stability chambers ensure therapeutic efficacy remains 100% stable throughout expiry.",
    bg: "bg-[#FDF0F1]",
    color: "text-[#ED1C24]"
  }
];

export default function Products() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  // Bulk inquiry form state
  const [bulkName, setBulkName] = useState('');
  const [bulkEmail, setBulkEmail] = useState('');
  const [bulkPhone, setBulkPhone] = useState('');
  const [bulkCategory, setBulkCategory] = useState('All Categories');
  const [bulkQty, setBulkQty] = useState('');
  const [bulkSubmitting, setBulkSubmitting] = useState(false);

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          setProducts(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error('Error fetching public products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  const handleBulkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBulkSubmitting(true);
    await new Promise(r => setTimeout(r, 1000));
    toast.success('Bulk inquiry received! Our institutional sales team will contact you shortly.', {
      duration: 5000,
      style: { borderRadius: '12px', background: '#1F2066', color: '#fff', fontWeight: 600 }
    });
    setBulkName('');
    setBulkEmail('');
    setBulkPhone('');
    setBulkQty('');
    setBulkSubmitting(false);
  };

  const filteredProducts = products.filter((prod) => {
    const matchesCategory = activeCategory === 'All' || prod.category === activeCategory;
    const matchesSearch = !searchQuery ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.composition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.packSize.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <Toaster position="top-right" />

      {/* 1. HERO */}
      <section className="relative min-h-[100svh] md:min-h-[80vh] flex items-center overflow-hidden bg-[#12133D]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <img
            src="/images/products.jpg"
            alt="Pharmaceutical Formulations"
            className="w-full h-full object-cover object-center"
          />
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(30,32,101,0.95) 0%, rgba(46,48,146,0.88) 50%, rgba(41,171,226,0.45) 100%)'
            }}
          />
        </motion.div>

        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#29ABE2]/10 rounded-full blur-3xl pointer-events-none z-0" />

        <div className="container mx-auto px-4 md:px-8 z-10 relative max-w-7xl py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">

            {/* LEFT: Text */}
            <div className="text-white space-y-5 md:space-y-7 pt-8 pb-6 lg:py-0">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-[#39B54A]/20 border border-[#39B54A]/40 text-[#52C762] text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5 text-[#39B54A]" /> High-Standard Pharmaceutical Formulations
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight"
              >
                Our{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#29ABE2] to-[#39B54A]">
                  Products
                </span>{' '}
                Catalogue
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="text-base md:text-lg text-slate-200 leading-relaxed max-w-xl"
              >
                Explore our comprehensive range of high-efficacy Ayurvedic, Unani, and allopathic pharmaceutical preparations manufactured under strict GMP & ISO quality compliance.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a
                  href="#catalog-grid-section"
                  className="inline-flex items-center justify-center gap-2 bg-[#ED1C24] hover:bg-[#C41219] text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-[#ED1C24]/30 text-sm"
                >
                  Browse All Products <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold transition-all backdrop-blur-sm text-sm"
                >
                  Request Bulk Quote
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.54 }}
                className="flex flex-wrap gap-3 pt-2"
              >
                {['33+ Formulations', 'GMP Certified', '7 Dosage Categories', 'ISO 9001:2015'].map((b, i) => (
                  <div key={i} className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#29ABE2] flex-shrink-0" />
                    <span className="text-xs font-semibold text-white/90">{b}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* RIGHT: products.jpg with floating stat card */}
            <div className="relative hidden lg:flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
                className="relative w-full max-w-lg"
              >
                <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-white/10 aspect-[4/5]">
                  <img
                    src="/images/products.jpg"
                    alt="Pharmaceutical Formulations & Packaging"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12133D]/60 via-transparent to-transparent" />
                </div>
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl border border-white shadow-xl text-slate-900"
                >
                  <div className="text-2xl font-black text-[#2E3092]">33+</div>
                  <div className="text-xs text-slate-600 font-semibold">Product Formulations</div>
                </motion.div>
              </motion.div>

              <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                {[
                  { label: '7 Dosage Categories', sub: 'Tablets to Injectables', icon: Layers },
                  { label: 'GMP & ISO Certified', sub: 'Batch Quality Assured', icon: ShieldCheck },
                ].map((card, i) => {
                  const CardIcon = card.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 + i * 0.18 }}
                    >
                      <motion.div
                        animate={{ y: [0, i % 2 === 0 ? -4 : 4, 0] }}
                        transition={{ duration: 3.8 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl border border-slate-100 flex items-center gap-3 min-w-[205px]"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#2E3092] text-white flex items-center justify-center flex-shrink-0">
                          <CardIcon className="w-4.5 h-4.5 text-[#29ABE2]" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 leading-tight">{card.label}</p>
                          <p className="text-xs text-slate-500 leading-tight">{card.sub}</p>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BROWSE BY CATEGORY */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-[#39B54A] uppercase tracking-widest bg-[#EDF8EE] px-3.5 py-1 rounded-full border border-[#39B54A]/30 mb-2 inline-block">
              Our Product Range
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Browse Formulations by Category
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORY_TILES.map((tile, i) => {
              const isSelected = activeCategory === tile.name;
              const isOdd = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  whileHover={{ scale: 1.04, y: -4 }}
                  onClick={() => {
                    setActiveCategory(tile.name);
                    const el = document.getElementById('catalog-grid-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 text-center cursor-pointer transition-all shadow-sm hover:shadow-xl group ${
                    isSelected
                      ? 'bg-[#2E3092] border-[#2E3092] text-white ring-4 ring-[#29ABE2]/40'
                      : isOdd
                        ? 'bg-[#2E3092] border-[#2E3092] text-white hover:bg-[#1F2066] hover:border-[#1F2066]'
                        : 'bg-white border-slate-200 text-[#2E3092] hover:border-[#29ABE2]'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-white/20' :
                    isOdd ? 'bg-white/15 group-hover:bg-white/25' :
                    'bg-[#EEF0FB] group-hover:bg-[#E8F6FC]'
                  }`}>
                    <Package className={`w-7 h-7 ${
                      isSelected ? 'text-white' :
                      isOdd ? 'text-[#29ABE2]' :
                      'text-[#2E3092]'
                    }`} />
                  </div>
                  <div>
                    <p className={`font-bold text-sm leading-tight ${
                      isSelected || isOdd ? 'text-white' : 'text-slate-900'
                    }`}>
                      {tile.name}
                    </p>
                    <p className={`text-xs mt-0.5 leading-tight ${
                      isSelected ? 'text-sky-200' :
                      isOdd ? 'text-slate-300' :
                      'text-slate-500'
                    }`}>
                      {tile.count}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. STICKY SEARCH & CATEGORY PILLS */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full lg:w-80 flex-shrink-0">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product name, composition..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#29ABE2] focus:bg-white transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 lg:pb-0 scrollbar-none">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#2E3092] text-white shadow-md shadow-[#2E3092]/20 scale-105'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATALOG GRID */}
      <section id="catalog-grid-section" className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Results count header */}
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 text-lg">
              {activeCategory === 'All' ? 'All Formulations' : activeCategory}
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EEF0FB] text-[#2E3092]">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
            </span>
          </div>
          {searchQuery && (
            <span className="text-xs text-slate-500">
              Matching "<strong className="text-slate-700">{searchQuery}</strong>"
            </span>
          )}
        </div>

        {/* Loading Skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm animate-pulse space-y-4"
              >
                <div className="h-48 bg-gradient-to-tr from-slate-200 to-slate-100 rounded-xl" />
                <div className="h-5 bg-slate-200 rounded w-3/4" />
                <div className="h-3.5 bg-slate-200 rounded w-5/6" />
                <div className="flex justify-between pt-2">
                  <div className="h-6 bg-slate-100 rounded w-20" />
                  <div className="h-6 bg-slate-100 rounded w-16" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          /* Empty state */
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto shadow-sm my-8">
            <div className="w-16 h-16 rounded-2xl bg-[#EEF0FB] text-[#2E3092] flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No matching products found</h3>
            <p className="text-sm text-slate-600 mb-6">
              We couldn't find any products matching your current search or category filter. Try clearing the search query or selecting a different category.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 bg-[#2E3092] text-white text-xs font-semibold rounded-xl hover:bg-[#1F2066] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Products Grid */
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredProducts.map((product, idx) => {
                const prodId = product._id || product.id || idx;
                return (
                  <motion.div
                    layout
                    key={prodId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.4) }}
                    onClick={() => setSelectedProduct(product)}
                    className="group bg-white rounded-2xl border border-slate-200 hover:border-[#29ABE2] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer relative"
                  >
                    {/* Image container */}
                    <div className="relative h-52 bg-gradient-to-b from-slate-50 via-white to-slate-100 flex items-center justify-center p-6 overflow-hidden">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-108 transition-transform duration-300 drop-shadow-sm"
                        onError={(e: any) => {
                          e.target.src = '/images/products.jpg';
                        }}
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/90 backdrop-blur-md text-[#2E3092] shadow-sm border border-slate-200">
                        {product.category}
                      </span>
                      {product.isFeatured && (
                        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#39B54A] text-white shadow-sm flex items-center gap-1">
                          ★ Featured
                        </span>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-[#2E3092] transition-colors leading-snug line-clamp-1">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2" title={product.composition}>
                          {product.composition}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                          {product.packSize}
                        </span>
                        <span className="text-xs font-semibold text-[#2E3092] group-hover:text-[#29ABE2] group-hover:translate-x-1 transition-all flex items-center gap-1">
                          Details <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* 5. WHY OUR PRODUCTS STAND OUT */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#2E3092] uppercase tracking-widest bg-[#EEF0FB] px-3.5 py-1 rounded-full border border-[#2E3092]/20 mb-2 inline-block">
              Formulation Standards
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Why Our Products Stand Out
            </h2>
            <p className="text-slate-600 mt-2 max-w-xl mx-auto">
              Every pharmaceutical product in our catalogue is engineered for clinical efficacy, batch consistency, and long-term shelf stability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_OUR_PRODUCTS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-[#29ABE2] hover:shadow-lg transition-all"
                >
                  <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm mb-2 leading-tight">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. BULK & INSTITUTIONAL INQUIRY FORM */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-[#0E1033] via-[#1E2065] to-[#0E1033] text-white rounded-3xl p-8 md:p-12 shadow-2xl border border-[#2E3092]/30"
          >
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#39B54A] bg-[#39B54A]/10 px-3 py-1 rounded-full border border-[#39B54A]/20 mb-3 inline-block">
                Wholesale & Institutional Orders
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold mb-3">
                Bulk Supply & Hospital Distribution Inquiries
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Looking for wholesale supply for hospitals, clinics, or regional pharmacy chains? Fill out this rapid inquiry and our key-accounts manager will provide price quotes and batch availability.
              </p>
            </div>

            <form onSubmit={handleBulkSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Your Name / Organization *</label>
                <input
                  type="text"
                  required
                  value={bulkName}
                  onChange={(e) => setBulkName(e.target.value)}
                  placeholder="e.g. Apex Hospital Network"
                  className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#29ABE2]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={bulkEmail}
                  onChange={(e) => setBulkEmail(e.target.value)}
                  placeholder="procurement@organization.com"
                  className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#29ABE2]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={bulkPhone}
                  onChange={(e) => setBulkPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#29ABE2]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Category</label>
                <select
                  value={bulkCategory}
                  onChange={(e) => setBulkCategory(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#29ABE2]"
                >
                  <option className="text-slate-900">All Categories</option>
                  {CATEGORIES.filter(c => c !== 'All').map(c => (
                    <option key={c} className="text-slate-900" value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Quantity & Product List</label>
                <input
                  type="text"
                  value={bulkQty}
                  onChange={(e) => setBulkQty(e.target.value)}
                  placeholder="e.g., 500 boxes of Modfer, 1,000 strips of Dipzox SP..."
                  className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#29ABE2]"
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={bulkSubmitting}
                  className="w-full sm:w-auto px-8 py-3 bg-[#ED1C24] hover:bg-[#C41219] text-white font-bold rounded-xl shadow-lg shadow-[#ED1C24]/30 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {bulkSubmitting ? 'Submitting Inquiry...' : 'Submit Bulk Procurement Inquiry'}
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* 7. CONTRACT MANUFACTURING CTA */}
      <section className="bg-gradient-to-r from-[#1E2065] to-[#0E1033] text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#39B54A] bg-[#39B54A]/10 px-3 py-1 rounded-full border border-[#39B54A]/20 mb-4 inline-block">
            Third-Party & Contract Manufacturing
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold mb-4">
            Need Custom Formulations or Bulk Supply?
          </h2>
          <p className="text-slate-200 text-sm md:text-base mb-8">
            MODI LIFESCIENCE provides end-to-end manufacturing, custom formulation testing, and regulatory support for institutional buyers and pharma brands.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-3 bg-[#ED1C24] hover:bg-[#C41219] text-white font-semibold rounded-xl shadow-lg shadow-[#ED1C24]/30 transition-all text-sm"
            >
              Request a Quotation
            </Link>
            <a
              href="tel:+916376019655"
              className="w-full sm:w-auto px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-md transition-all text-sm flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call: +91 63760 19655
            </a>
            <a
              href="https://wa.me/916376019655?text=Hello%20MODI%20LIFESCIENCE,%20I%20am%20interested%20in%20bulk%20procurement%20and%20contract%20manufacturing."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3 bg-[#39B54A] hover:bg-[#2B8C39] text-white font-semibold rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-md"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* 8. PRODUCT DETAIL POPUP MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/75 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-200 relative my-auto flex flex-col"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md flex items-center justify-center transition-all cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 overflow-y-auto max-h-[calc(92vh-1rem)]">
                {/* Product Photo */}
                <div className="bg-gradient-to-b from-slate-50 to-slate-100 p-4 sm:p-6 flex items-center justify-center min-h-[180px] sm:min-h-[220px] md:min-h-full border-b md:border-b-0 md:border-r border-slate-100">
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.name}
                    className="max-h-44 sm:max-h-56 md:max-h-64 max-w-full object-contain drop-shadow-md"
                    onError={(e: any) => {
                      e.target.src = '/images/products.jpg';
                    }}
                  />
                </div>

                {/* Product Specs */}
                <div className="p-4 sm:p-6 md:p-7 flex flex-col justify-between space-y-3 sm:space-y-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-bold bg-[#EEF0FB] text-[#2E3092] border border-[#2E3092]/20 mb-1.5 sm:mb-2">
                      {selectedProduct.category}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                      {selectedProduct.name}
                    </h2>
                  </div>

                  <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                    <div>
                      <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5 sm:mb-1">
                        Composition
                      </h4>
                      <p className="text-slate-800 font-medium leading-snug">
                        {selectedProduct.composition}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5 sm:mb-1">
                        Packaging / Pack Size
                      </h4>
                      <p className="text-slate-800 font-semibold">
                        {selectedProduct.packSize}
                      </p>
                    </div>

                    {selectedProduct.description && (
                      <div>
                        <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5 sm:mb-1">
                          Description & Indications
                        </h4>
                        <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 sm:line-clamp-none">
                          {selectedProduct.description}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-1.5 pt-1 text-[11px] sm:text-xs font-semibold text-[#39B54A]">
                      <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#39B54A] flex-shrink-0" />
                      <span>GMP & ISO 9001:2015 Certified Formulation</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                    <a
                      href={`https://wa.me/916376019655?text=Hello%20MODI%20LIFESCIENCE,%20I%20am%20interested%20in%20inquiring%20about:%20${encodeURIComponent(selectedProduct.name)}%20(${encodeURIComponent(selectedProduct.packSize)})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full px-4 py-2.5 bg-[#39B54A] hover:bg-[#2B8C39] text-white rounded-xl text-center text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md shadow-[#39B54A]/20"
                    >
                      <MessageCircle className="w-4 h-4" /> Inquire on WhatsApp (+91 63760 19655)
                    </a>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="tel:+916376019655"
                        className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-center text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#2E3092]" /> Call Sales
                      </a>
                      <Link
                        to="/contact"
                        className="px-3 py-2 bg-[#ED1C24] hover:bg-[#C41219] text-white rounded-xl text-center text-xs font-semibold transition-colors flex items-center justify-center gap-1 shadow-sm"
                        onClick={() => setSelectedProduct(null)}
                      >
                        Send Inquiry
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
