import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  BadgeIndianRupee,
  Headphones,
  Check,
  CheckCircle2,
  Calculator,
  Factory,
  BookOpen,
  MapPin,
  Phone,
  MessageCircle,
  Send,
  Sparkles,
  ShoppingCart,
  Layers,
  Award,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BuildingExplorer } from '../components/BuildingExplorer';
import { formatCurrency } from '../utils/format';

const MARQUEE_ITEMS = [
  'OPC & PPC Cement',
  'Solid Concrete Blocks',
  'Lightweight AAC Blocks',
  'Fe-500D TMT Steel Rods',
  'Washed M-Sand',
  'Fine Plastering B-Sand',
  'Crushed Granite Jelly',
  'Precast Compound Slabs',
  'Heavy-Duty RCC Rings',
];

const HERO_STATS = [
  { value: '20+', label: 'Years of Trust' },
  { value: '50K+', label: 'Tons Supplied' },
  { value: '1,200+', label: 'Projects Built' },
  { value: '100%', label: 'Quality Tested' },
];

export const HomePage: React.FC = () => {
  const {
    heroSlides,
    products,
    projects,
    resources,
    companySettings,
    submitQuoteRequest,
    addToCart,
  } = useStore();

  const [slideIdx, setSlideIdx] = useState(0);
  const [heroProductIdx, setHeroProductIdx] = useState(0);
  const [bentoFilter, setBentoFilter] = useState<string>('all');
  const [addedId, setAddedId] = useState<string | null>(null);
  const [mfgStage, setMfgStage] = useState(0);
  const [projectFilter, setProjectFilter] = useState<string>('All');

  // Interactive Mini-Calculator state
  const [quickLen, setQuickLen] = useState(24);
  const [quickHt, setQuickHt] = useState(10);
  const quickBlocks = Math.ceil(((quickLen * quickHt * 0.092903) / (0.41 * 0.21)) * 1.05);
  const quickCementBags = Math.max(1, Math.ceil(quickBlocks / 45));

  // Quick Contact Form state
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cProduct, setCProduct] = useState('');
  const [cQty, setCQty] = useState('');
  const [cLocation, setCLocation] = useState('');
  const [cMessage, setCMessage] = useState('');
  const [cSubmitted, setCSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const currentSlide = heroSlides[slideIdx] || heroSlides[0];
  const heroFeaturedProducts = products.slice(0, 6);
  const activeHeroProduct = heroFeaturedProducts[heroProductIdx] || products[0];

  const bentoProducts = useMemo(() => {
    if (bentoFilter === 'all') return products;
    return products.filter((p) => p.categorySlug === bentoFilter);
  }, [products, bentoFilter]);

  const handleQuickAdd = (productId: string, variantId?: string, minQty = 1) => {
    addToCart(productId, variantId, minQty);
    setAddedId(productId);
    setTimeout(() => setAddedId(null), 1400);
  };

  const mfgStages = [
    {
      step: '01',
      title: 'Concrete Block Production',
      desc: 'Precision-molded solid and AAC blocks with uniform edges for faster, cleaner masonry.',
      img: '/images/solid-blocks.jpg',
    },
    {
      step: '02',
      title: 'Weather-Protected Cement Handling',
      desc: 'Raised-pallet dry storage ensuring fresh, lump-free cement bags ready for site dispatch.',
      img: '/images/cement.jpg',
    },
    {
      step: '03',
      title: 'Aggregate & Sand Grading',
      desc: 'Cleanly crushed grey granite jelly and washed M-Sand / B-Sand for structural concrete mixes.',
      img: '/images/jelly.jpg',
    },
    {
      step: '04',
      title: 'Precast Storage & Dispatch',
      desc: 'Organized yard staging for compound wall slabs and RCC rings with coordinated transport.',
      img: '/images/compound-slabs.jpg',
    },
  ];

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitQuoteRequest({
      name: cName,
      phone: cPhone,
      email: cEmail,
      companyName: '',
      city: cLocation,
      productInterest: cProduct,
      quantityRequired: cQty,
      itemsSummary: `${cProduct || 'General Enquiry'} (${cQty || 'Qty TBD'})`,
      message: cMessage,
    });
    setCSubmitted(true);
    setCName('');
    setCPhone('');
    setCEmail('');
    setCProduct('');
    setCQty('');
    setCLocation('');
    setCMessage('');
  };

  const trustHighlights = [
    { icon: Truck, title: 'FAST YARD DISPATCH', desc: 'On-time tipper & flatbed delivery' },
    { icon: ShieldCheck, title: 'CERTIFIED QUALITY', desc: 'Lab-grade strength & uniform sizing' },
    { icon: BadgeIndianRupee, title: 'TRANSPARENT PRICING', desc: 'Direct yard rates for retail & bulk' },
    { icon: Headphones, title: 'ENGINEERING SUPPORT', desc: 'Site quantity & mix guidance' },
  ];

  const whyChoosePoints = [
    { title: 'All-in-One Material Yard', desc: 'Cement, blocks, sand, jelly, steel, slabs & rings.' },
    { title: 'Precision Block Dimensions', desc: 'Uniform edges reduce mortar waste and speed masonry.' },
    { title: 'Ready Bulk Inventory', desc: 'Continuous stock for residential & commercial builds.' },
    { title: 'Dedicated Site Support', desc: 'Guidance for contractors, engineers & homeowners.' },
    { title: 'Custom Bulk Quotations', desc: 'Volume pricing with staged delivery schedules.' },
    { title: 'Fleet Coordination', desc: 'Vehicle sizing matched to your site access.' },
  ];

  const visibleProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === projectFilter);

  const whatsappUrl = `https://wa.me/${companySettings.whatsapp.replace(/\D/g, '')}`;

  const previewCols = Math.min(12, Math.max(4, Math.round(quickLen / 6)));
  const previewRows = Math.min(6, Math.max(2, Math.round(quickHt / 3)));

  return (
    <div className="bg-[#FAF8F5] overflow-x-hidden">
      {/* =====================================================================
          SECTION 1: DRAMATIC DARK OBSIDIAN & GOLD ARCHITECTURAL HERO
      ====================================================================== */}
      <section className="relative bg-[#060D1C] text-white overflow-hidden pt-10 pb-20 lg:py-20">
        {/* Animated Blueprint Grid & Ambient Glowing Orbs */}
        <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-brand-blue/35 blur-[110px] pointer-events-none"
        />
        <motion.div
          animate={{ x: [0, -25, 0], y: [0, 25, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 right-0 w-[440px] h-[440px] rounded-full bg-brand-yellow/15 blur-[120px] pointer-events-none"
        />

        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT: Editorial Typography + Animated Stats */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-brand-yellow/35 text-brand-yellow text-[11px] font-bold uppercase tracking-[0.2em]"
              >
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                {companySettings.brandStatement} &bull; {companySettings.name}
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45 }}
                  className="space-y-4"
                >
                  <h1 className="font-serif font-bold text-4xl sm:text-5xl xl:text-[58px] leading-[1.06] tracking-tight">
                    <span className="block text-white">
                      {currentSlide.headline.split('.')[0]}.
                    </span>
                    <span className="block text-brand-yellow italic mt-1">
                      {currentSlide.headline.split('.')[1]
                        ? currentSlide.headline.split('.').slice(1).join('.').trim()
                        : 'Built to Endure.'}
                    </span>
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                    {currentSlide.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/shop"
                  className="btn-shine px-7 py-4 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-yellow hover:-translate-y-0.5 transition-all"
                >
                  Order Materials Online
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="px-7 py-4 rounded-xl bg-white/5 hover:bg-white/15 border border-white/20 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:-translate-y-0.5 transition-all"
                >
                  Request Bulk Quote
                </Link>
              </div>

              {/* Animated Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
                {HERO_STATS.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.08 }}
                    className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-brand-yellow/40 transition"
                  >
                    <div className="font-serif font-bold text-2xl text-brand-yellow">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-medium text-slate-300 mt-0.5">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* RIGHT: Interactive Floating Material Showcase Dock */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative bg-white/5 backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6 shadow-2xl"
              >
                {/* Top Interactive Material Selector Pills */}
                <div className="flex items-center justify-between gap-2 mb-4 overflow-x-auto pb-1">
                  <div className="flex items-center gap-1.5">
                    {heroFeaturedProducts.map((prod, idx) => (
                      <button
                        key={prod.id}
                        onClick={() => setHeroProductIdx(idx)}
                        className={`relative px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition ${
                          heroProductIdx === idx
                            ? 'text-brand-navy'
                            : 'text-slate-300 hover:text-white bg-white/5'
                        }`}
                      >
                        {heroProductIdx === idx && (
                          <motion.span
                            layoutId="hero-material-pill"
                            className="absolute inset-0 rounded-full bg-brand-yellow"
                            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                          />
                        )}
                        <span className="relative z-10">{prod.name.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Animated Material Preview Window */}
                {activeHeroProduct && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHeroProduct.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
                        <motion.img
                          initial={{ scale: 1.08 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.7 }}
                          src={
                            activeHeroProduct.images[0]?.imageUrl ||
                            '/images/hero-construction.jpg'
                          }
                          alt={activeHeroProduct.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#060D1C]/90 via-[#060D1C]/20 to-transparent" />
                        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-brand-yellow text-brand-navy text-[10px] font-extrabold uppercase tracking-wider">
                          Per {activeHeroProduct.measurementUnit}
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                          <div>
                            <h3 className="font-serif font-bold text-xl sm:text-2xl text-white">
                              {activeHeroProduct.name}
                            </h3>
                            <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
                              {activeHeroProduct.shortDescription}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            {activeHeroProduct.variants[0]?.price || activeHeroProduct.basePrice > 0 ? (
                              <div className="font-display font-extrabold text-xl text-brand-yellow">
                                {formatCurrency(
                                  activeHeroProduct.variants[0]?.price ?? activeHeroProduct.basePrice
                                )}
                              </div>
                            ) : (
                              <div className="text-xs font-bold text-brand-yellow">Quote Rate</div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <Link
                          to={`/products/${activeHeroProduct.slug}`}
                          className="flex-1 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-center text-xs font-bold uppercase tracking-wider text-white transition"
                        >
                          View Specifications
                        </Link>
                        <button
                          onClick={() =>
                            handleQuickAdd(
                              activeHeroProduct.id,
                              activeHeroProduct.variants[0]?.id,
                              activeHeroProduct.minOrderQty || 1
                            )
                          }
                          className="flex-1 py-3 px-4 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-extrabold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition shadow-yellow"
                        >
                          {addedId === activeHeroProduct.id ? (
                            <>
                              <Check className="w-4 h-4" /> Added to Cart
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-4 h-4" /> Quick Add
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: ELEVATED TRUST PILLARS + KINETIC MARQUEE
      ====================================================================== */}
      <section className="relative z-20 -mt-9 max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trustHighlights.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl border border-stone-200/90 shadow-card p-5 flex items-center gap-4 group hover:border-brand-yellow transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-navy text-brand-yellow flex items-center justify-center shrink-0 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xs tracking-wider uppercase text-brand-navy">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* KINETIC GOLD-ON-NAVY MARQUEE */}
      <div className="mt-10 bg-brand-navy text-white py-3.5 border-y border-brand-yellow/30 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.22em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span className="text-slate-100">{item}</span>
              <span className="w-2 h-2 rotate-45 bg-brand-yellow" />
            </span>
          ))}
        </div>
      </div>

      {/* =====================================================================
          SECTION 3: INTERACTIVE BENTO MATERIAL SHOWCASE
      ====================================================================== */}
      <section className="py-20 bg-architectural-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                <Layers className="w-4 h-4 text-brand-terracotta" /> Architectural Catalogue
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-brand-navy mt-1">
                Explore &amp; Order Construction Materials
              </h2>
            </div>

            {/* Filter Pills with layoutId */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'All Materials', slug: 'all' },
                { label: 'Cement', slug: 'cement' },
                { label: 'Blocks', slug: 'solid-blocks' },
                { label: 'AAC Blocks', slug: 'aac-blocks' },
                { label: 'Steel', slug: 'steel' },
              ].map((tab) => (
                <button
                  key={tab.slug}
                  onClick={() => setBentoFilter(tab.slug)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold transition ${
                    bentoFilter === tab.slug
                      ? 'text-brand-navy'
                      : 'text-slate-600 bg-white border border-stone-200 hover:border-brand-blue'
                  }`}
                >
                  {bentoFilter === tab.slug && (
                    <motion.span
                      layoutId="bento-filter-pill"
                      className="absolute inset-0 rounded-full bg-brand-yellow shadow-sm"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence>
              {bentoProducts.map((product, i) => {
                const isFeatured = bentoFilter === 'all' && (i === 0 || i === 1);
                const price = product.variants[0]?.price ?? product.basePrice;
                return (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.2) }}
                    whileHover={{ y: -6 }}
                    className={`group bg-white rounded-2xl border border-stone-200/90 shadow-card hover:shadow-card-hover hover:border-brand-blue/50 transition-all duration-300 flex flex-col overflow-hidden ${
                      isFeatured ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <Link
                      to={`/products/${product.slug}`}
                      className={`relative bg-stone-100 overflow-hidden block ${
                        isFeatured ? 'h-56 sm:h-64' : 'h-48'
                      }`}
                    >
                      <img
                        src={product.images[0]?.imageUrl || '/images/solid-blocks.jpg'}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-navy/85 backdrop-blur text-brand-yellow text-[10px] font-bold uppercase tracking-wider">
                        Per {product.measurementUnit}
                      </div>
                      {isFeatured && (
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-brand-yellow text-brand-navy text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
                          <Award className="w-3 h-3" /> Popular Choice
                        </div>
                      )}
                      <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                        <h3 className="font-serif font-bold text-lg sm:text-xl leading-tight">
                          {product.name}
                        </h3>
                        {price > 0 && (
                          <span className="font-display font-extrabold text-base text-brand-yellow">
                            {formatCurrency(price)}
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {product.shortDescription}
                      </p>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() =>
                            handleQuickAdd(
                              product.id,
                              product.variants[0]?.id,
                              product.minOrderQty || 1
                            )
                          }
                          className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-[11px] uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition ${
                            addedId === product.id
                              ? 'bg-emerald-600 text-white'
                              : 'bg-brand-navy hover:bg-brand-blue text-white'
                          }`}
                        >
                          {addedId === product.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Added
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-3.5 h-3.5 text-brand-yellow" /> Quick Add
                            </>
                          )}
                        </button>
                        <Link
                          to={`/products/${product.slug}`}
                          className="py-2.5 px-3.5 rounded-xl border border-stone-200 hover:border-brand-navy text-brand-navy font-bold text-[11px] uppercase tracking-wider inline-flex items-center gap-1 transition"
                        >
                          Specs <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: INTERACTIVE STRUCTURAL BUILDING EXPLORER
      ====================================================================== */}
      <BuildingExplorer />

      {/* =====================================================================
          SECTION 5: ABOUT SAKTHI MURUGAN
      ====================================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
              About {companySettings.name}
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-brand-navy leading-tight">
              Building Trust Through <span className="text-brand-blue italic">Quality</span> Materials.
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {companySettings.aboutStory}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {companySettings.aboutValues.map((v) => (
                <motion.div
                  key={v}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-stone-200/90 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span className="text-xs font-semibold text-brand-navy">{v}</span>
                </motion.div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="btn-shine px-6 py-3.5 rounded-xl bg-brand-navy hover:bg-brand-blue text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition"
              >
                Read Our Story <ArrowRight className="w-4 h-4 text-brand-yellow" />
              </Link>
              <Link
                to="/shop"
                className="px-6 py-3.5 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-xs uppercase tracking-wider transition"
              >
                Visit Online Shop
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 grid grid-cols-2 gap-4"
          >
            {[
              { src: '/images/solid-blocks.jpg', alt: 'Solid Blocks', offset: '' },
              { src: '/images/cement.jpg', alt: 'Cement', offset: 'mt-6' },
              { src: '/images/aac-blocks.jpg', alt: 'AAC Blocks', offset: '-mt-4' },
              { src: '/images/rcc-rings.jpg', alt: 'RCC Rings', offset: 'mt-2' },
            ].map((img) => (
              <motion.div
                key={img.alt}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`rounded-2xl overflow-hidden border border-stone-200 shadow-card bg-white ${img.offset}`}
              >
                <img src={img.src} alt={img.alt} className="w-full h-48 object-cover" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: MANUFACTURING & QUALITY TIMELINE
      ====================================================================== */}
      <section className="py-20 bg-[#060D1C] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow inline-flex items-center gap-1.5">
                <Factory className="w-4 h-4" /> Manufacturing &amp; Quality
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl mt-2">
                Quality Materials. Stronger Foundations.
              </h2>
            </div>
            <Link
              to="/manufacturing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs uppercase tracking-wider font-bold transition shrink-0"
            >
              View Manufacturing Page <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              {mfgStages.map((stage, idx) => (
                <button
                  key={stage.step}
                  onClick={() => setMfgStage(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                    mfgStage === idx
                      ? 'bg-brand-blue border-brand-yellow shadow-xl translate-x-2'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-display font-extrabold text-brand-yellow">
                      {stage.step}
                    </span>
                    <span className="font-display font-bold text-base text-white">{stage.title}</span>
                  </div>
                  {mfgStage === idx && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-xs text-slate-200 mt-1.5 leading-relaxed"
                    >
                      {stage.desc}
                    </motion.p>
                  )}
                </button>
              ))}
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-brand-blue-dark shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={mfgStages[mfgStage].step}
                    src={mfgStages[mfgStage].img}
                    alt={mfgStages[mfgStage].title}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="w-full h-72 sm:h-96 object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: WHY CHOOSE US
      ====================================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
            Why Choose Us
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-brand-navy mt-2">
            Built for Builders, Engineers &amp; Homeowners
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {whyChoosePoints.map((pt, i) => (
            <motion.div
              key={pt.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="p-6 rounded-2xl bg-white border border-stone-200 hover:border-brand-yellow shadow-sm hover:shadow-card transition-all"
            >
              <div className="text-2xl font-serif font-bold text-brand-yellow mb-2">
                0{i + 1}
              </div>
              <h3 className="font-display font-bold text-base text-brand-navy">{pt.title}</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{pt.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: PROJECTS & APPLICATIONS
      ====================================================================== */}
      <section className="py-20 bg-white border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                Our Projects &amp; Applications
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-brand-navy mt-1">
                Construction Applications
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-xs font-bold uppercase tracking-wider text-brand-blue hover:underline inline-flex items-center gap-1"
            >
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {['All', 'Residential Construction', 'Commercial Construction', 'Compound Wall Construction', 'Infrastructure'].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold transition ${
                    projectFilter === cat
                      ? 'text-brand-navy'
                      : 'bg-stone-100 text-brand-navy hover:bg-stone-200'
                  }`}
                >
                  {projectFilter === cat && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-full bg-brand-yellow shadow-sm"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleProjects.slice(0, 3).map((proj) => (
              <motion.div
                key={proj.id}
                layout
                whileHover={{ y: -6 }}
                className="group bg-[#FAF8F5] rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-card transition-all"
              >
                <Link to="/projects">
                  <div className="overflow-hidden h-52">
                    <img
                      src={proj.imageUrl}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                      {proj.category}
                    </span>
                    <h3 className="font-serif font-bold text-lg text-brand-navy mt-1">{proj.title}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: INTERACTIVE ANIMATED BLOCK WALL CALCULATOR
      ====================================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Resources &amp; Guides
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-brand-navy">
              Material Guides &amp; Smart Estimators
            </h2>
            <div className="space-y-3">
              {resources.slice(0, 3).map((r) => (
                <Link
                  key={r.id}
                  to="/resources"
                  className="block p-4 rounded-xl bg-white border border-stone-200 hover:border-brand-blue shadow-sm hover:shadow-card transition"
                >
                  <div className="font-bold text-sm text-brand-navy">{r.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{r.summary}</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#060D1C] rounded-3xl p-7 text-white shadow-2xl space-y-5 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
                  Interactive Wall Estimator
                </div>
                <h3 className="font-serif font-bold text-2xl mt-1">Live Masonry Builder</h3>
              </div>
              <Calculator className="w-7 h-7 text-brand-yellow" />
            </div>

            {/* Live Animated Wall Preview */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <div className="text-[10px] uppercase tracking-widest text-slate-300 mb-3 flex justify-between">
                <span>Live Block Stacking</span>
                <span className="text-brand-yellow font-bold">
                  {quickLen} ft &times; {quickHt} ft = {quickLen * quickHt} sq.ft
                </span>
              </div>
              <div className="flex flex-col gap-1 items-center justify-center py-2 min-h-[100px]">
                {Array.from({ length: previewRows }).map((_, rIdx) => (
                  <div
                    key={rIdx}
                    className={`flex gap-1 ${rIdx % 2 === 1 ? 'pl-3' : ''}`}
                  >
                    {Array.from({ length: previewCols }).map((__, cIdx) => (
                      <motion.div
                        key={`${rIdx}-${cIdx}`}
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.18, delay: (rIdx + cIdx) * 0.012 }}
                        className="w-5 h-2.5 rounded-[2px] bg-gradient-to-b from-amber-600 to-brand-terracotta border border-black/30 shadow-sm"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Wall Length</span>
                  <span className="text-brand-yellow">{quickLen} ft</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={quickLen}
                  onChange={(e) => setQuickLen(Number(e.target.value))}
                  className="w-full accent-brand-yellow cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Wall Height</span>
                  <span className="text-brand-yellow">{quickHt} ft</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={20}
                  value={quickHt}
                  onChange={(e) => setQuickHt(Number(e.target.value))}
                  className="w-full accent-brand-yellow cursor-pointer"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-300">Estimated Blocks &amp; Cement</div>
                <div className="text-2xl font-display font-extrabold text-brand-yellow">
                  ~{quickBlocks} Blocks{' '}
                  <span className="text-sm font-semibold text-white">
                    + {quickCementBags} Cement Bags
                  </span>
                </div>
              </div>
              <Link
                to="/resources"
                className="btn-shine px-4 py-2.5 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-extrabold text-xs uppercase shrink-0 transition"
              >
                All 5 Calculators
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: CONTACT AND ENQUIRY
      ====================================================================== */}
      <section className="py-20 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                Contact &amp; Enquiry
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-brand-navy">
                Let&apos;s Build Something Stronger Together.
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Reach out for product enquiries, bulk quotations, or site delivery coordination.
              </p>

              <div className="space-y-3 text-sm text-brand-navy pt-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-1" />
                  <span>{companySettings.address}</span>
                </div>
                <div className="flex items-center gap-2.5 font-bold">
                  <Phone className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>
                    {companySettings.phone}
                    {companySettings.secondaryPhone ? `, ${companySettings.secondaryPhone}` : ''}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
                </a>
                <a
                  href={companySettings.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-brand-navy font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition"
                >
                  <MapPin className="w-4 h-4 text-brand-blue" /> Google Maps
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-sm">
              {cSubmitted ? (
                <div className="text-center py-8 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="font-serif font-bold text-2xl text-brand-navy">
                    Enquiry Submitted!
                  </h3>
                  <p className="text-sm text-slate-600">
                    Thank you for contacting Sakthi Murugan. Our team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setCSubmitted(false)}
                    className="px-5 py-2.5 rounded-xl bg-brand-navy text-white font-bold text-xs uppercase"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={cName}
                    onChange={(e) => setCName(e.target.value)}
                    placeholder="Customer Name *"
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                  <input
                    required
                    value={cPhone}
                    onChange={(e) => setCPhone(e.target.value)}
                    placeholder="Mobile Number *"
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                  <input
                    type="email"
                    value={cEmail}
                    onChange={(e) => setCEmail(e.target.value)}
                    placeholder="Email Address"
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                  <input
                    value={cProduct}
                    onChange={(e) => setCProduct(e.target.value)}
                    placeholder="Product Interested In"
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                  <input
                    value={cQty}
                    onChange={(e) => setCQty(e.target.value)}
                    placeholder="Quantity Required"
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                  <input
                    value={cLocation}
                    onChange={(e) => setCLocation(e.target.value)}
                    placeholder="Delivery Location / City"
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                  <textarea
                    rows={3}
                    value={cMessage}
                    onChange={(e) => setCMessage(e.target.value)}
                    placeholder="Message or project requirements..."
                    className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="btn-shine px-7 py-3.5 rounded-xl bg-brand-navy hover:bg-brand-blue text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition shadow-sm"
                    >
                      <Send className="w-4 h-4 text-brand-yellow" /> Submit Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
