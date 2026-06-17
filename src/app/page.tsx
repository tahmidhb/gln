'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products, categories, ingredients, Product } from '@/lib/products-data';
import { useCart } from '@/lib/CartContext';
import { 
  Star, ArrowRight, ShieldCheck, ShoppingCart, Sparkles, RefreshCw, 
  Truck, Sun, Droplet, Layers, Leaf, Heart, Beaker, HelpCircle, 
  MessageSquare, Upload, Scan, Check, Activity, AlertCircle, X, ChevronRight
} from 'lucide-react';

const HERO_WORDS = ['Nothing.', 'Radiant.', 'Confident.', 'Yourself.'];

const COMMUNITY_REVIEWS = [
  { text: '"Snail Mucin essence টা সত্যিই অবিশ্বাস্য। মাত্র দুই সপ্তাহে আমার acne scars অনেক ফেকাশে হয়ে গেছে।"', name: 'Nusrat Jahan', loc: 'Uttara, Dhaka', type: 'Oily Skin' },
  { text: '"The Ordinary Niacinamide has transformed my skin. Pores are visibly smaller and my oily T-zone is controlled."', name: 'Tanvir Rahman', loc: 'Dhanmondi, Dhaka', type: 'Acne-Prone Skin' },
  { text: '"Biore sunscreen is weightless — no white cast, no sticky feeling. gln is my go-to for authentic skincare."', name: 'Sadia Islam', loc: 'Gulshan, Dhaka', type: 'Combination Skin' },
  { text: '"Axis-Y serum has faded my sunspots completely. It leaves such a healthy, dewy finish. Perfect purchase!"', name: 'Rezwana Kabir', loc: 'Banani, Dhaka', type: 'Dry Skin' },
  { text: '"WishCare lip balm holds SPF50 and keeps lips soft. Faded my lip darkness in weeks!"', name: 'Tasmia Jahan', loc: 'Gulshan, Dhaka', type: 'Dry Lips' },
  { text: '"Laneige Lip Sleeping Mask delivers baby soft lips overnight. Absolute luxury experience."', name: 'Nabila Karim', loc: 'Gulshan, Dhaka', type: 'Dry Lips' },
  { text: '"Genuine K-Beauty products. Batch code verified successfully. Delivery within 24 hours in Dhaka."', name: 'Zeeshan Khan', loc: 'Banani, Dhaka', type: 'Combination Skin' },
  { text: '"Dot & Key Watermelon sunscreen leaves a juicy dewy finish. Love it under my daily makeup!"', name: 'Rimi Das', loc: 'Chattogram', type: 'Normal Skin' },
  { text: '"3W Clinic sunscreen is very moisturizing and budget-friendly. GLN delivery service is top notch!"', name: 'Rubaiya Islam', loc: 'Gulshan, Dhaka', type: 'Dry Skin' },
  { text: '"Their customer service advised me on the right products for my reactive sensitive skin. Highly expert!"', name: 'Lamia Islam', loc: 'Gulshan, Dhaka', type: 'Sensitive Skin' }
];

const renderIcon = (iconName: string, className = "w-4 h-4") => {
  switch (iconName) {
    case 'all':
      return <Sparkles className={className} />;
    case 'sun':
      return <Sun className={className} />;
    case 'droplet':
      return <Droplet className={className} />;
    case 'pipette':
      return <Droplet className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'beaker':
      return <Beaker className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'sprout':
      return <Leaf className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'flask':
      return <Beaker className={className} />;
    case 'hexagon':
      return <Layers className={className} />;
    case 'citrus':
      return <Sun className={className} />;
    default:
      return null;
  }
};

export default function HomePage() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [heroWordIndex, setHeroWordIndex] = useState(0);
  const [heroWordVisible, setHeroWordVisible] = useState(true);

  // Cycling hero word
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroWordVisible(false);
      setTimeout(() => {
        setHeroWordIndex((i) => (i + 1) % HERO_WORDS.length);
        setHeroWordVisible(true);
      }, 400);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Dynamic Content States loaded from database API
  const [dynamicProducts, setDynamicProducts] = useState<Product[]>(products);
  const [activePromos, setActivePromos] = useState<any[]>([]);

  // AI Skin Analyzer states
  const [analyzerStep, setAnalyzerStep] = useState(0); // 0: intro, 1: inputs, 2: scanning, 3: report
  const [analyzerName, setAnalyzerName] = useState('');
  const [analyzerPhone, setAnalyzerPhone] = useState('');
  const [analyzerSkinType, setAnalyzerSkinType] = useState('Oily');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [scanProgressText, setScanProgressText] = useState('Initializing scan...');
  const [analyzerReport, setAnalyzerReport] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load dynamic data on mount
  useEffect(() => {
    fetch('/api/data')
      .then((res) => res.json())
      .then((data) => {
        if (data.products) setDynamicProducts(data.products);
        if (data.promos) setActivePromos(data.promos.filter((p: any) => p.isActive));
      })
      .catch((err) => {
        console.error('Failed to load dynamic data, using local fallback:', err);
      });
  }, []);

  // Filtered Products (Categories only, search bar is removed)
  const filtered = dynamicProducts.filter((p) => {
    return activeCategory === 'all' || p.category === activeCategory;
  });

  // Uploader Handlers
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const startScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !analyzerName || !analyzerPhone) {
      alert('Please fill out all details and upload an image.');
      return;
    }
    
    setAnalyzerStep(2); // Scanning phase

    const steps = [
      'Locating facial architecture & identifying mapping zones...',
      'Measuring sebum secretions in the forehead & T-zone...',
      'Evaluating cellular water retention & skin flaking...',
      'Analyzing capillary dilation, redness & skin sensitivity...',
      'Consulting GLN Skincare database to construct routine...'
    ];

    for (let i = 0; i < steps.length; i++) {
      setScanProgressText(steps[i]);
      await new Promise((resolve) => setTimeout(resolve, 800));
    }

    // Call API route to process skin analysis
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('name', analyzerName);
    formData.append('phone', analyzerPhone);
    formData.append('skinType', analyzerSkinType);

    try {
      const res = await fetch('/api/analyze-skin', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        setAnalyzerReport(data.analysis);
        setAnalyzerStep(3); // Report phase
      } else {
        alert('Holographic Scan failed. Please upload a smaller size JPG/PNG image.');
        setAnalyzerStep(1);
      }
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Error contacting AI Analysis server. Using fallback analysis.');
      setAnalyzerStep(1);
    }
  };

  const resetAnalyzer = () => {
    setAnalyzerStep(1);
    setSelectedFile(null);
    setPreviewUrl(null);
    setAnalyzerReport(null);
  };

  return (
    <div className="min-h-screen bg-[#f8f6f1] font-sans antialiased text-[#111111]">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative w-full h-screen max-h-[920px] min-h-[640px] overflow-hidden bg-[#0d0d0b]">

        {/* Background image */}
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: "url('/hero-new.png')" }}
        />

        {/* Gradient layers */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(110deg, rgba(8,8,7,0.92) 0%, rgba(8,8,7,0.66) 36%, rgba(8,8,7,0.18) 66%, rgba(8,8,7,0.04) 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.52) 0%, transparent 34%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 20%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 80% at 15% 50%, rgba(201,169,122,0.18) 0%, transparent 70%)' }} />

        {/* Full layout — split into left content + right empty (face) */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-between py-10 lg:py-14">

          {/* TOP ROW: empty spacer */}
          <div />

          {/* MIDDLE: main headline block */}
          <div className="max-w-xl lg:max-w-2xl">

            {/* Headline */}
            <h1 className="font-extrabold tracking-tight text-white mb-6" style={{ lineHeight: 1.0 }}>
              <span className="block text-[clamp(2.8rem,7vw,5.5rem)]">Simply,</span>
              <span className="block text-[clamp(2.8rem,7vw,5.5rem)]">Glow Like</span>
              <span className="block text-[clamp(2.2rem,5.8vw,4.6rem)]">
                <span
                  style={{
                    background: 'linear-gradient(135deg, #ffffff 0%, #d4d4d4 40%, #888 80%, #555 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    opacity: heroWordVisible ? 1 : 0,
                    transform: heroWordVisible ? 'translateY(0px)' : 'translateY(12px)',
                    display: 'inline-block',
                    transition: 'opacity 0.4s ease, transform 0.4s ease',
                  }}
                >
                  {HERO_WORDS[heroWordIndex]}
                </span>
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-[15px] text-white/65 leading-relaxed mb-10 max-w-[390px]">
              Premium sourced. World renowned brands. Shopped at your doorstep in clicks.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 items-center">
              <Link
                href="/#catalogue"
                className="inline-flex items-center gap-2 bg-white text-[#111] text-[12px] font-bold tracking-[0.16em] uppercase px-8 py-4 rounded-full hover:bg-[#f4efe7] transition-all shadow-2xl hover:shadow-white/20 hover:-translate-y-0.5"
              >
                Shop Now →
              </Link>
              <Link
                href="/#analyzer"
                className="inline-flex items-center gap-2 border border-white/30 text-white text-[12px] font-bold tracking-[0.16em] uppercase px-8 py-4 rounded-full hover:bg-white/10 hover:border-white/60 transition-all backdrop-blur-sm"
              >
                Skin Analyzer
              </Link>
            </div>
          </div>

          {/* BOTTOM ROW: stats */}
          <div className="flex items-center gap-8 sm:gap-12 border-t border-white/10 pt-6">
            {[
              { num: '200+', label: 'Products' },
              { num: '15+', label: 'Brands' },
              { num: '5,000+', label: 'Happy Customers' },
              { num: '24hr', label: 'Dispatch' },
            ].map((s) => (
              <div key={s.label} className="hidden sm:block">
                <div className="text-white font-extrabold text-xl">{s.num}</div>
                <div className="text-white/40 text-[11px] font-medium tracking-wider uppercase mt-0.5">{s.label}</div>
              </div>
            ))}
            {/* Mobile: just 2 stats */}
            {[
              { num: '200+', label: 'Products' },
              { num: '5,000+', label: 'Customers' },
            ].map((s) => (
              <div key={s.label + 'm'} className="sm:hidden">
                <div className="text-white font-extrabold text-lg">{s.num}</div>
                <div className="text-white/40 text-[10px] font-medium tracking-wider uppercase mt-0.5">{s.label}</div>
              </div>
            ))}
            {/* Scroll hint */}
            <div className="ml-auto hidden lg:flex items-center gap-2 text-white/30 text-[11px] font-medium tracking-widest uppercase">
              <span>Scroll</span>
              <div className="flex flex-col gap-1">
                <div className="w-px h-6 bg-white/20 mx-auto" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── SHOP BY CATEGORY ── */}
      <section className="bg-[#11100e] py-20 sm:py-28 overflow-hidden">

        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold tracking-[0.32em] uppercase text-[#c9a97a] mb-4">Collections</p>
            <h2 className="text-4xl sm:text-6xl font-semibold text-white leading-none tracking-tight">
              Shop by<br />Category.
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border border-white/20 text-white text-[12px] font-bold tracking-[0.15em] uppercase px-6 py-3 rounded-full hover:bg-white hover:text-[#111] transition-all duration-300 self-start sm:self-auto"
          >
            All Products →
          </Link>
        </div>

        {/* Horizontal scroll cards */}
        <div className="relative">
          <div
            className="pointer-events-none absolute left-0 top-0 bottom-2 w-40 sm:w-56 z-20"
            style={{
              background:
                'linear-gradient(to right, #11100e 0%, rgba(17,16,14,0.92) 22%, rgba(17,16,14,0.55) 58%, rgba(17,16,14,0) 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute right-0 top-0 bottom-2 w-40 sm:w-56 z-20"
            style={{
              background:
                'linear-gradient(to left, #11100e 0%, rgba(17,16,14,0.92) 22%, rgba(17,16,14,0.55) 58%, rgba(17,16,14,0) 100%)',
            }}
          />
          <div className="flex gap-3 sm:gap-4 px-6 sm:px-10 lg:px-16 overflow-x-auto scrollbar-hide pb-2" style={{ scrollSnapType: 'x mandatory' }}>
          {[
            { key: 'essence', img: '/images/categories/Essence.png', label: 'Essences', sub: 'Deep hydration layers' },
            { key: 'serum', img: '/cat-serum.png', label: 'Serums', sub: 'Targeted actives' },
            { key: 'sunscreen', img: '/cat-sunscreen.png', label: 'Sunscreens', sub: 'SPF50+ K-Beauty' },
            { key: 'toner', img: '/images/categories/Toner.png', label: 'Toners', sub: 'Balance & prep' },
            { key: 'cleanser', img: '/cat-cleanser.png', label: 'Cleansers', sub: 'Gentle daily cleanse' },
            { key: 'lip', img: '/cat-lip.png', label: 'Lip Care', sub: 'Treatment & moisture' },
          ].map((cat) => (
            <Link
              key={cat.key}
              href="/shop"
              className="group relative flex-shrink-0 rounded-[28px] overflow-hidden cursor-pointer focus:outline-none shadow-[0_24px_70px_rgba(0,0,0,0.22)]"
              style={{ width: 'clamp(220px, 28vw, 340px)', height: 'clamp(300px, 38vw, 480px)', scrollSnapAlign: 'start' }}
            >
              <Image
                src={cat.img}
                alt={cat.label}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="340px"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-left">
                <h3 className="text-xl font-extrabold text-white mb-1 leading-tight">{cat.label}</h3>
                <p className="text-[12px] text-white/50 mb-4">{cat.sub}</p>
                <div className="inline-flex items-center gap-2 bg-white text-[#111] text-[11px] font-bold tracking-[0.1em] uppercase px-4 py-2 rounded-full group-hover:bg-white/90 transition-colors">
                  Shop <span className="group-hover:translate-x-0.5 transition-transform inline-block">→</span>
                </div>
              </div>
            </Link>
          ))}
          </div>
        </div>

        {/* Scroll hint on mobile */}
        <p className="text-center text-[10px] tracking-widest uppercase text-white/20 mt-6 sm:hidden">Swipe to explore →</p>

      </section>

      {/* ── BRAND LOGOS SCROLL ── */}
      <section className="bg-[#11100e] py-12 overflow-hidden border-t border-white/10">
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 sm:w-48 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #0a0a0a 0%, transparent 100%)' }} />
          <div className="absolute right-0 top-0 bottom-0 w-32 sm:w-48 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #0a0a0a 0%, transparent 100%)' }} />
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, d) => (
              <div key={d} className="inline-flex items-center gap-14 mx-7 flex-shrink-0">
                {[
                  { src: '/brand-cosrx.png', alt: 'COSRX', h: 'h-5' },
                  { src: '/brand-laneige.png', alt: 'Laneige', h: 'h-6' },
                  { src: '/brand-cerave.png', alt: 'CeraVe', h: 'h-7' },
                  { src: '/brand-ordinary.png', alt: 'The Ordinary', h: 'h-10' },
                  { src: '/brand-laroche.png', alt: 'La Roche-Posay', h: 'h-9' },
                  { src: '/brand-bioderma.png', alt: 'Bioderma', h: 'h-5' },
                  { src: '/brand-biore.png', alt: 'Bioré', h: 'h-7' },
                  { src: '/brand-sulwhasoo.png', alt: 'Sulwhasoo', h: 'h-6' },
                  { src: '/brand-shiseido.png', alt: 'Shiseido', h: 'h-6' },
                  { src: '/brand-skii.png', alt: 'SK-II', h: 'h-8' },
                  { src: '/brand-minimalist.png', alt: 'Minimalist', h: 'h-5' },
                  { src: '/brand-avene.png', alt: 'Avène', h: 'h-7' },
                  { src: '/brand-skinceuticals.png', alt: 'SkinCeuticals', h: 'h-5' },
                  { src: '/brand-hadalabo.png', alt: 'Hada Labo', h: 'h-8' },
                  { src: '/brand-dhc.png', alt: 'DHC', h: 'h-8' },
                  { src: '/brand-caudalie.png', alt: 'Caudalie', h: 'h-6' },
                  { src: '/brand-drunkelephant.png', alt: 'Drunk Elephant', h: 'h-5' },
                ].map((b) => (
                  <img
                    key={b.alt + d}
                    src={b.src}
                    alt={b.alt}
                    className={`${b.h} w-auto object-contain grayscale brightness-0 invert opacity-20 hover:opacity-60 transition-all duration-500 flex-shrink-0`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ── PRODUCTS CATALOGUE ── */}
      <section id="catalogue" className="py-20 sm:py-28 px-4 sm:px-6 bg-[#f8f6f1] scroll-mt-20">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#e6ded1]">
            <div>
              <p className="text-[10px] font-bold tracking-[0.32em] uppercase text-[#9c7a4f] mb-3">Our Products</p>
              <h2 className="text-4xl sm:text-5xl font-semibold text-[#111] leading-tight tracking-tight">
                The Complete Catalogue.
              </h2>
            </div>
            <a
              href="https://wa.me/8801700000000?text=Hi%20GLN!%20I%20am%20looking%20for%20a%20product%20not%20listed%20on%20your%20site."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#e5e5e5] text-[#111] text-[12px] font-bold tracking-[0.12em] uppercase px-6 py-3 rounded-full hover:bg-[#111] hover:text-white hover:border-[#111] transition-all duration-200 self-start md:self-auto whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" /> Can&apos;t find a product?
            </a>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`text-[11px] font-bold tracking-[0.08em] uppercase px-5 py-2.5 rounded-full border transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  activeCategory === cat.key
                    ? 'bg-[#111] text-white border-[#111]'
                    : 'bg-white text-[#666] border-[#e5e5e5] hover:border-[#111] hover:text-[#111]'
                }`}
              >
                {renderIcon(cat.icon, "w-3.5 h-3.5")} {cat.label}
              </button>
            ))}
          </div>

          {/* Product grid + sidebar */}
          <div className="flex flex-col lg:flex-row gap-8 items-start">

            {/* Product grid */}
            <div className="flex-1 w-full">
              {filtered.length === 0 ? (
                <div className="py-20 text-center">
                  <HelpCircle className="w-10 h-10 text-[#ccc] mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-[#111] mb-2">No products found</h4>
                  <p className="text-sm text-[#888] mb-6">Let us know what you need and we&apos;ll source it.</p>
                  <a href="https://wa.me/8801700000000" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white text-[11px] font-bold tracking-wider uppercase px-6 py-3 rounded-full hover:bg-[#1ebe5d] transition-colors">
                    <MessageSquare className="w-4 h-4" /> Request via WhatsApp
                  </a>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                  {filtered.map((p) => {
                    const finalPrice = p.discountPercent ? Math.round(p.price * (1 - p.discountPercent / 100)) : p.price;
                    return (
                      <div
                        key={p.id}
                        className="bg-white group border border-[#e8dfd2] hover:border-[#d8c9b8] rounded-[24px] overflow-hidden flex flex-col hover:shadow-[0_24px_70px_rgba(26,54,40,0.08)] hover:-translate-y-1 transition-all duration-300"
                        onMouseEnter={() => setHoveredProduct(p.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                      >
                        <Link href={`/products/${p.slug}`} className="block relative aspect-square overflow-hidden bg-[#f0ede8] rounded-t-[24px]">
                          <Image src={p.images[0].src} alt={p.name} fill
                            className={`object-cover transition-all duration-700 ${hoveredProduct === p.id ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
                            sizes="(max-width: 768px) 50vw, 25vw" />
                          <Image src={p.images[hoveredProduct === p.id ? 3 : 0]?.src || p.images[0].src} alt={p.name} fill
                            className={`object-cover transition-all duration-700 ${hoveredProduct === p.id ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                            sizes="(max-width: 768px) 50vw, 25vw" />
                          {p.isBestSeller && <span className="absolute top-3 left-3 bg-[#111] text-white text-[8px] font-bold tracking-widest uppercase px-2 py-1 rounded-full">Best Seller</span>}
                          {p.isNew && !p.isBestSeller && <span className="absolute top-3 left-3 bg-[#111] text-white text-[8px] font-bold tracking-widest uppercase px-2 py-1 rounded-full">New</span>}
                          {p.discountPercent
                            ? <span className="absolute top-3 right-3 bg-red-500 text-white text-[8px] font-bold tracking-widest uppercase px-2 py-1 rounded-full">-{p.discountPercent}%</span>
                            : <span className="absolute top-3 right-3 bg-white text-[#888] text-[8px] font-bold tracking-widest uppercase px-2 py-1 rounded-full border border-[#f0f0f0]">{p.origin}</span>
                          }
                        </Link>
                        <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-[#999]">{p.brand}</span>
                              <div className="flex items-center gap-0.5">
                                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                <span className="text-[10px] font-bold text-[#111]">{p.rating}</span>
                              </div>
                            </div>
                            <Link href={`/products/${p.slug}`} className="text-[14px] font-semibold text-[#111] leading-snug block hover:text-[#1a3628] transition-colors line-clamp-2 mb-1">{p.name}</Link>
                            <p className="text-[11px] text-[#aaa] truncate">{p.active} · {p.volume}</p>
                          </div>
                          <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#f5f5f5]">
                            <div>
                              {p.discountPercent ? (
                                <>
                                  <div className="text-[10px] line-through text-[#bbb]">৳{p.price.toLocaleString()}</div>
                                  <div className="text-[14px] font-extrabold text-red-500">৳{finalPrice.toLocaleString()}</div>
                                </>
                              ) : (
                                <div className="text-[15px] font-extrabold text-[#1a3628]">৳{p.price.toLocaleString()}</div>
                              )}
                            </div>
                            <button onClick={() => addToCart(p, 1)}
                              className="text-[10px] font-bold tracking-[0.12em] uppercase bg-[#1a3628] text-white px-4 py-2.5 rounded-full hover:bg-[#10231a] transition-colors cursor-pointer">
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-24 space-y-4">
              <div className="border border-[#e8dfd2] bg-white rounded-[24px] p-5 space-y-4 shadow-[0_18px_50px_rgba(26,54,40,0.04)]">
                <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#111] pb-3 border-b border-[#f0f0f0]">GLN Promise</h4>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-4 h-4 text-[#111]" />
                  </div>
                  <div>
                    <p className="text-[12px] font-bold text-[#111] mb-0.5">100% Authentic</p>
                    <p className="text-[11px] text-[#888] leading-relaxed">Sourced directly from authorized distributors. Zero grey market products.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                    <Truck className="w-4 h-4 text-[#111]" />
                  </div>
                  <div>
                    <p className="text-[12px] font-bold text-[#111] mb-0.5">Fast Delivery</p>
                    <p className="text-[11px] text-[#888] leading-relaxed">Dhaka: ৳80 · 1-2 days<br />Nationwide: ৳130 · 2-4 days</p>
                  </div>
                </div>
              </div>
              {activePromos.length > 0 && (
                <div className="border border-[#f0f0f0] rounded-2xl p-5">
                  <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#111] mb-3">Active Promos</h4>
                  <div className="space-y-2">
                    {activePromos.map((pr) => (
                      <div key={pr.code} className="flex justify-between items-center bg-[#f7f7f7] px-3 py-2 rounded-xl">
                        <span className="font-mono text-[12px] font-bold text-[#111]">{pr.code}</span>
                        <span className="text-[11px] font-bold text-green-600">{pr.discountPercent}% OFF</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <a href="https://wa.me/8801700000000" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white text-[11px] font-bold tracking-[0.12em] uppercase py-3.5 rounded-full hover:bg-[#1ebe5d] transition-colors">
                <MessageSquare className="w-4 h-4" /> WhatsApp Support
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── BEAUTICIAN'S FAVOURITE ── */}
      <section className="bg-[#efe8dc] py-20 sm:py-28 px-4 sm:px-6 border-t border-[#e0d5c5]">
        <div className="max-w-7xl mx-auto">

          {/* Header row */}
          <div className="flex items-center justify-between mb-10 sm:mb-14">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#111] tracking-tight">
                Beautician&apos;s Favourite
              </h2>
            </div>
            <button
              onClick={() => { setActiveCategory('all'); document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="text-[12px] font-semibold text-[#555] hover:text-[#111] transition-colors flex items-center gap-1 underline underline-offset-2"
            >
              View all →
            </button>
          </div>

          {/* Product row — horizontal scroll on mobile, 4-col on desktop */}
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible">
            {dynamicProducts.filter(p => p.isBestSeller).slice(0, 4).map((p) => {
              const finalPrice = p.discountPercent ? Math.round(p.price * (1 - p.discountPercent / 100)) : p.price;
              return (
                <div key={p.id} className="flex-shrink-0 w-[260px] sm:w-auto group">
                  {/* Image */}
                  <Link href={`/products/${p.slug}`} className="block relative rounded-[24px] overflow-hidden bg-[#eeecea] mb-4 shadow-[0_18px_50px_rgba(26,54,40,0.08)]" style={{ aspectRatio: '3/4' }}>
                    <Image
                      src={p.images[0].src}
                      alt={p.name}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 260px, 25vw"
                    />
                    {p.discountPercent && (
                      <span className="absolute top-4 left-4 bg-[#111] text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">
                        {p.discountPercent}% Off
                      </span>
                    )}
                  </Link>

                  {/* Info */}
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#999] mb-1">{p.category}</p>
                    <Link href={`/products/${p.slug}`} className="text-[15px] font-semibold text-[#111] leading-snug block hover:text-[#555] transition-colors mb-1">{p.name}</Link>
                    <p className="text-[12px] text-[#888] mb-3">{p.brand}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-[15px] font-bold text-[#111]">৳{finalPrice.toLocaleString()}</span>
                      {p.discountPercent && (
                        <span className="text-[13px] text-[#aaa] line-through">৳{p.price.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── GLN AI SKIN ANALYZER (USP) ───────────────────────────────────────── */}
      <section id="analyzer" className="bg-[#f8f6f1] lg:bg-[#1a3628] py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden scroll-mt-10 border-y border-[#e8ddd0]/50 lg:border-y-0">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#c9a97a]/6 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-52 h-52 rounded-full bg-[#c9a97a]/4 translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#c9a97a] mb-3 animate-pulse">
            ❖ GLN AI Diagnostics Lab
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#1a3628] lg:text-[#faf7f2] leading-tight mb-4">
            GLN Holographic <em className="italic text-[#c9a97a]">Skin Analyzer</em>
          </h2>
          <p className="text-xs sm:text-sm text-[#5a5a5a] lg:text-[#faf7f2]/60 font-light leading-relaxed mb-8 sm:mb-14 max-w-lg mx-auto">
            Upload a clear close-up picture of your face or target skin area. Our clinical diagnostics simulator scans hydration, sebum levels, redness, and yields product matches.
          </p>

          {/* Step 0: Intro Page */}
          {analyzerStep === 0 && (
            <div className="bg-[#faf7f2] border border-[#e8ddd0] rounded-lg p-8 md:p-12 text-center max-w-xl mx-auto">
              <Scan className="w-12 h-12 text-[#c9a97a] mx-auto mb-4 animate-pulse" />
              <h3 className="font-serif text-2xl font-light text-[#1a3628] mb-4">Interactive AI Assessment</h3>
              <p className="text-xs text-[#8a8a8a] font-light leading-relaxed mb-8">
                Take or upload a high-resolution selfie. Your image will be securely processed and saved inside our clinical research logs to analyze pore clogging, flaking, and redness.
              </p>
              <button
                onClick={() => setAnalyzerStep(1)}
                className="bg-[#c9a97a] hover:bg-[#b8916a] text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-5 rounded-sm transition-colors cursor-pointer shadow-md"
              >
                Start AI Analysis
              </button>
            </div>
          )}

          {/* Step 1: Upload Form */}
          {analyzerStep === 1 && (
            <div className="bg-[#faf7f2] lg:bg-[#faf7f2]/5 border border-[#e8ddd0] lg:border-[#faf7f2]/10 rounded-lg p-5 sm:p-6 md:p-10 backdrop-blur-md text-left max-w-xl mx-auto">
              <h3 className="font-serif text-lg sm:text-xl font-light text-[#1a3628] lg:text-[#faf7f2] mb-4 sm:mb-6 border-b border-[#e8ddd0]/30 pb-3">
                Analysis Registration &amp; Upload
              </h3>
              
              <form onSubmit={startScan} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-[9px] font-bold tracking-widest uppercase text-[#1a3628] lg:text-[#faf7f2] block mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Nusrat Jahan"
                      value={analyzerName}
                      onChange={(e) => setAnalyzerName(e.target.value)}
                      className="w-full border border-[#e8ddd0] rounded-sm px-4 py-2.5 text-xs sm:text-sm font-light text-[#1a3628] outline-none bg-white focus:border-[#c9a97a]"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold tracking-widest uppercase text-[#1a3628] lg:text-[#faf7f2] block mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="017xxxxxxxx"
                      value={analyzerPhone}
                      onChange={(e) => setAnalyzerPhone(e.target.value)}
                      className="w-full border border-[#e8ddd0] rounded-sm px-4 py-2.5 text-xs sm:text-sm font-light text-[#1a3628] outline-none bg-white focus:border-[#c9a97a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[9px] font-bold tracking-widest uppercase text-[#1a3628] lg:text-[#faf7f2] block mb-1.5">
                    Select Suspected Skin Type
                  </label>
                  <select
                    value={analyzerSkinType}
                    onChange={(e) => setAnalyzerSkinType(e.target.value)}
                    className="w-full border border-[#e8ddd0] rounded-sm px-4 py-2.5 text-xs sm:text-sm font-light text-[#1a3628] outline-none bg-white focus:border-[#c9a97a] cursor-pointer"
                  >
                    <option value="Oily">Oily & Shiny (Large pores, acne-prone)</option>
                    <option value="Dry">Dry & Tight (Dehydrated, flaky)</option>
                    <option value="Combination">Combination (Oily T-zone, dry cheeks)</option>
                    <option value="Sensitive">Sensitive & Reactive (Redness, barrier damage)</option>
                  </select>
                </div>

                {/* Upload Area */}
                <div>
                  <label className="text-[9px] font-bold tracking-widest uppercase text-[#1a3628] lg:text-[#faf7f2] block mb-1.5">
                    Skin Image Upload
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div
                    onClick={triggerFileInput}
                    className="border-2 border-dashed border-[#e8ddd0] hover:border-[#c9a97a] rounded p-6 text-center cursor-pointer bg-white transition-colors flex flex-col items-center justify-center gap-2"
                  >
                    {previewUrl ? (
                      <div className="relative w-32 h-32 rounded overflow-hidden shadow">
                        <Image src={previewUrl} alt="Preview" fill className="object-cover" />
                      </div>
                    ) : (
                      <>
                        <Upload className="w-8 h-8 text-[#c9a97a]" />
                        <span className="text-xs text-[#1a3628] font-semibold">Select Facial Photo</span>
                        <span className="text-[9px] text-[#8a8a8a] font-light">Supports JPEG, PNG (max 5MB)</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex gap-4 pt-3">
                  <button
                    type="button"
                    onClick={() => setAnalyzerStep(0)}
                    className="flex-1 border border-[#e8ddd0] text-[#1a3628] lg:text-[#faf7f2] text-[10px] font-bold uppercase tracking-wider py-3.5 hover:bg-white/5 transition-colors text-center"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#c9a97a] text-white text-[10px] font-bold uppercase tracking-wider py-3.5 hover:bg-[#b8916a] transition-colors"
                  >
                    Analyze Skin Now
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Holographic Scanning Animation */}
          {analyzerStep === 2 && previewUrl && (
            <div className="bg-[#faf7f2] border border-[#e8ddd0] rounded-lg p-8 md:p-12 text-center max-w-md mx-auto space-y-6">
              <h3 className="font-serif text-xl font-light text-[#1a3628] mb-2">Simulated AI Scanning</h3>
              
              {/* Image Scanner Box */}
              <div className="relative w-64 h-64 mx-auto rounded-lg overflow-hidden shadow-lg border border-[#e8ddd0] bg-black">
                <Image src={previewUrl} alt="Scan preview" fill className="object-cover opacity-90" />
                
                {/* Holographic Glowing Scan Line */}
                <div className="absolute left-0 w-full h-[3px] bg-green-500 shadow-[0_0_12px_#22c55e] animate-scan" style={{
                  animation: 'scan 2s ease-in-out infinite'
                }} />
                
                <div className="absolute inset-0 bg-green-500/10 mix-blend-overlay pointer-events-none" />
              </div>

              {/* Progress Text */}
              <div className="space-y-2">
                <div className="flex justify-center items-center gap-2 text-xs font-bold text-green-700">
                  <Activity className="w-4 h-4 animate-pulse" /> {scanProgressText}
                </div>
                <p className="text-[10px] text-[#8a8a8a] font-light">
                  Please hold while our analyzer logs your data.
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Diagnostic Custom Report */}
          {analyzerStep === 3 && analyzerReport && (
            <div className="bg-[#faf7f2] border border-[#e8ddd0] rounded-lg p-6 md:p-10 text-left max-w-2xl mx-auto shadow-xl space-y-8 animate-fade-in">
              <div className="flex justify-between items-start border-b border-[#e8ddd0] pb-4">
                <div>
                  <span className="text-[9px] font-bold tracking-widest text-[#c9a97a] uppercase block mb-1">
                    Analysis Reference: {analyzerReport.id}
                  </span>
                  <h3 className="font-serif text-2xl font-light text-[#1a3628]">
                    Clinical Diagnostics Report
                  </h3>
                </div>
                <span className="text-xs bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full uppercase">
                  Verified Analysis
                </span>
              </div>

              {/* Patient Details & Image */}
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="relative w-36 h-36 rounded-lg overflow-hidden border border-[#e8ddd0] flex-shrink-0">
                  <Image src={analyzerReport.imageUrl} alt="Skin Analyzed Area" fill className="object-cover" />
                </div>
                
                <div className="space-y-2 text-xs text-[#5a5a5a]">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    <span className="font-bold text-[#1a3628]">Patient Name:</span>
                    <span>{analyzerReport.name}</span>
                    <span className="font-bold text-[#1a3628]">Contact Phone:</span>
                    <span>{analyzerReport.phone}</span>
                    <span className="font-bold text-[#1a3628]">Identified Skin Type:</span>
                    <span className="text-[#c9a97a] font-semibold">{analyzerReport.result.skinType}</span>
                    <span className="font-bold text-[#1a3628]">Primary Concern:</span>
                    <span className="text-red-700 font-semibold">{analyzerReport.result.concern}</span>
                  </div>
                </div>
              </div>

              {/* Analysis Scores (Hydration, Sebum, Redness) */}
              <div className="grid grid-cols-3 gap-4 border-t border-b border-[#e8ddd0]/55 py-6 my-2 text-center">
                <div className="space-y-1">
                  <div className="text-[10px] font-bold tracking-widest text-[#8a8a8a] uppercase">Hydration</div>
                  <div className={`text-2xl font-extrabold ${analyzerReport.result.hydration > 40 ? 'text-green-700' : 'text-red-650'}`}>
                    {analyzerReport.result.hydration}%
                  </div>
                  <div className="text-[9px] text-[#8a8a8a] font-light">
                    {analyzerReport.result.hydration > 40 ? 'Normal Level' : 'Critically Dry'}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-bold tracking-widest text-[#8a8a8a] uppercase">Sebum Score</div>
                  <div className={`text-2xl font-extrabold ${analyzerReport.result.sebum < 65 ? 'text-green-700' : 'text-red-650'}`}>
                    {analyzerReport.result.sebum}%
                  </div>
                  <div className="text-[9px] text-[#8a8a8a] font-light">
                    {analyzerReport.result.sebum < 65 ? 'Balanced Sebum' : 'Hyperactive Flow'}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-bold tracking-widest text-[#8a8a8a] uppercase">Redness Dermal</div>
                  <div className={`text-2xl font-extrabold ${analyzerReport.result.redness < 50 ? 'text-green-700' : 'text-red-650'}`}>
                    {analyzerReport.result.redness}%
                  </div>
                  <div className="text-[9px] text-[#8a8a8a] font-light">
                    {analyzerReport.result.redness < 50 ? 'Healthy Dermis' : 'Sensitive Flareups'}
                  </div>
                </div>
              </div>

              {/* Routine Recommendations */}
              <div>
                <h4 className="font-serif text-lg text-[#1a3628] mb-4 font-semibold">
                  Custom Recommended Skincare Routine
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {analyzerReport.result.recommendedIds.map((pId: string, idx: number) => {
                    const recProd = dynamicProducts.find(p => p.id === pId);
                    if (!recProd) return null;
                    const finalPrice = recProd.discountPercent 
                      ? Math.round(recProd.price * (1 - recProd.discountPercent / 100))
                      : recProd.price;
                    return (
                      <div key={recProd.id} className="bg-white rounded border border-[#e8ddd0] p-4 flex flex-col justify-between text-left shadow-xs">
                        <div>
                          <div className="text-[8px] font-bold tracking-widest text-[#c9a97a] uppercase mb-1.5">
                            {['STEP 1 - CLEANSE', 'STEP 2 - TREAT', 'STEP 3 - PROTECT'][idx]}
                          </div>
                          <div className="relative aspect-square w-full mb-3 rounded bg-[#faf7f2] overflow-hidden border border-[#e8ddd0]/30">
                            <Image src={recProd.images[0].src} alt={recProd.name} fill className="object-cover" sizes="120px" />
                          </div>
                          <div className="text-[8px] font-bold tracking-widest text-[#7a9c8e] uppercase">{recProd.brand}</div>
                          <h5 className="font-serif text-xs font-semibold text-[#1a3628] leading-snug mt-1 truncate">{recProd.name}</h5>
                        </div>
                        <div className="border-t border-[#f2ede6] pt-2 mt-3 flex items-center justify-between">
                          <span className="font-serif text-sm text-[#1a3628] font-bold">৳{finalPrice.toLocaleString()}</span>
                          <button
                            onClick={() => addToCart(recProd, 1)}
                            className="text-[8px] bg-[#1a3628] text-[#faf7f2] font-bold px-2 py-1 uppercase rounded-xs hover:bg-[#2c5545] cursor-pointer"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between bg-white border border-[#e8ddd0] rounded p-6 gap-4">
                  <div>
                    <div className="text-[10px] tracking-widest uppercase text-[#8a8a8a] mb-1">
                      Complete Routine Total
                    </div>
                    <div className="font-serif text-2xl text-[#1a3628] font-bold">
                      ৳{analyzerReport.result.recommendedIds.reduce((sum: number, pId: string) => {
                        const rec = dynamicProducts.find(p => p.id === pId);
                        if (!rec) return sum;
                        const p = rec.discountPercent ? Math.round(rec.price * (1 - rec.discountPercent / 100)) : rec.price;
                        return sum + p;
                      }, 0).toLocaleString()}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      analyzerReport.result.recommendedIds.forEach((pId: string) => {
                        const rec = dynamicProducts.find(p => p.id === pId);
                        if (rec) addToCart(rec, 1);
                      });
                    }}
                    className="bg-[#c9a97a] hover:bg-[#b8916a] text-white text-xs font-bold tracking-[0.18em] uppercase px-8 py-4 rounded-sm transition-colors cursor-pointer shadow"
                  >
                    Add Routine to Cart
                  </button>
                </div>
              </div>

              <div className="flex justify-center border-t border-[#e8ddd0] pt-6">
                <button
                  onClick={resetAnalyzer}
                  className="text-xs text-[#1a3628]/50 hover:text-[#1a3628] tracking-widest uppercase transition-colors"
                >
                  ← Scan Another Area / Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────────────────── */}
      <section id="about" className="bg-[#f8f6f1] py-20 sm:py-28 px-4 sm:px-6 scroll-mt-10 border-b border-[#e8ddd0]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#7a9c8e] mb-3">
            Simple Process
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1a3628] mb-10 sm:mb-16">
            How to <em className="italic text-[#c9a97a]">Order</em>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
            {[
              [
                '01',
                'Browse & Select',
                'Explore our authentic catalogue or run our AI Skin Scan to build your custom routine. Filter products by category or brand.'
              ],
              [
                '02',
                'Choose Payment',
                'Add items to your cart, fill in delivery details and select Cash on Delivery, bKash, or Nagad. Fast checkout.'
              ],
              [
                '03',
                'Glow Delivered',
                'Dispatched within 24 hours via reliable courier. Inside Dhaka: 1–2 days. Outside Dhaka: 2–4 days. Fully tracked shipment.'
              ]
            ].map(([num, title, desc]) => (
              <div key={num} className="relative pl-5 sm:pl-6 border-l-2 border-[#c9a97a]/30">
                <div className="font-serif text-4xl sm:text-5xl text-[#e8ddd0] leading-none mb-3 sm:mb-4 font-light">
                  {num}
                </div>
                <h4 className="font-serif text-base sm:text-lg text-[#1a3628] mb-2 sm:mb-3">{title}</h4>
                <p className="text-xs sm:text-sm text-[#8a8a8a] font-light leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY REVIEWS ──────────────────────────────────────────────── */}
      <section id="reviews" className="bg-[#efe8dc] py-20 sm:py-28 px-4 sm:px-6 scroll-mt-10 overflow-hidden">
        <div className="max-w-7xl mx-auto mb-10 sm:mb-16">
          <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#7a9c8e] mb-3">
            Community Feedback
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1a3628]">
            What Our Customers <em className="italic text-[#c9a97a]">Say</em>
          </h2>
        </div>

        {/* Scrolling rows of cards */}
        <div className="relative w-full flex flex-col gap-6 select-none overflow-hidden">
          
          {/* Row 1 - Left to Right */}
          <div className="flex animate-marquee whitespace-nowrap gap-4 sm:gap-6 py-2">
            {COMMUNITY_REVIEWS.map((r, i) => (
              <div
                key={i}
                className="inline-block bg-white p-5 sm:p-8 rounded-lg shadow-sm border border-[#e8ddd0]/30 min-w-[240px] sm:min-w-[300px] max-w-[280px] sm:max-w-[320px] whitespace-normal flex-shrink-0"
              >
                <div className="flex text-yellow-500 mb-4 gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="font-serif text-sm italic text-[#1a3628] leading-relaxed mb-6">
                  {r.text}
                </p>
                <div className="flex items-center justify-between border-t border-[#f2ede6] pt-4">
                  <div>
                    <div className="text-xs font-bold text-[#1a3628]">{r.name}</div>
                    <div className="text-[10px] text-[#8a8a8a] font-light mt-0.5">{r.loc}</div>
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider bg-[#f2ede6] px-2 py-1 text-[#1a3628] rounded-xs">
                    {r.type}
                  </span>
                </div>
              </div>
            ))}
          {/* Row 1 repeat */}
            {COMMUNITY_REVIEWS.map((r, i) => (
              <div
                key={`r1-dup-${i}`}
                className="inline-block bg-white p-5 sm:p-8 rounded-lg shadow-sm border border-[#e8ddd0]/30 min-w-[240px] sm:min-w-[300px] max-w-[280px] sm:max-w-[320px] whitespace-normal flex-shrink-0"
              >
                <div className="flex text-yellow-500 mb-4 gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="font-serif text-sm italic text-[#1a3628] leading-relaxed mb-6">
                  {r.text}
                </p>
                <div className="flex items-center justify-between border-t border-[#f2ede6] pt-4">
                  <div>
                    <div className="text-xs font-bold text-[#1a3628]">{r.name}</div>
                    <div className="text-[10px] text-[#8a8a8a] font-light mt-0.5">{r.loc}</div>
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider bg-[#f2ede6] px-2 py-1 text-[#1a3628] rounded-xs">
                    {r.type}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── FAQ SECTION ──────────────────────────────────────────────────── */}
      <FaqSection />

    </div>
  );
}

// ─── FAQ SECTION ───────────────────────────────────────────────────────────
function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  
  const faqs = [
    [
      'Are all products 100% genuine and authentic?',
      'Yes, absolutely. Every single product in the Glow Like Nothing collection is sourced exclusively from authorized global distributors. Items are shipped in their original retail packaging, sealed with official manufacturer batch verification codes. We enforce a zero-tolerance policy against grey-market or replica goods.'
    ],
    [
      'How does the bKash or Nagad payment transfer work?',
      'Simply choose bKash or Nagad at checkout. You will be provided with our official personal wallet number. Transfer the exact BDT order bill via the "Send Money" option. Once sent, paste the Transaction ID (TxID) in the input. Our verification agents process transactions within 1-2 hours.'
    ],
    [
      'What are the shipping charges and delivery timelines?',
      'Inside Dhaka, we charge ৳80 flat for delivery using premier couriers. Deliveries are dispatched within 24 hours and take 1-2 business days. Outside Dhaka, shipping is ৳130 flat, taking 2-4 business days. You will receive a direct delivery update.'
    ],
    [
      'Can I return a product if it does not suit my skin?',
      'To maintain strict hygiene guidelines for skincare formulas, we accept returns only on completely sealed, unopened products in their original packaging within 7 days of delivery. We recommend performing a skin patch test before full application.'
    ]
  ];

  return (
    <section id="faq" className="bg-white py-24 px-6 scroll-mt-10 border-b border-[#e8ddd0]/50">
      <div className="max-w-2xl mx-auto">
        <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#7a9c8e] mb-4">
          Got Questions?
        </div>
        <h2 className="font-serif text-4xl font-light text-[#1a3628] mb-14">
          Frequently <em className="italic text-[#c9a97a]">Asked</em>
        </h2>
        
        <div className="divide-y divide-[#e8ddd0]">
          {faqs.map(([q, a], i) => (
            <div key={i} className="py-2">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center py-6 text-left gap-6 group focus:outline-none"
              >
                <span className="font-serif text-lg font-light text-[#1a3628] group-hover:text-[#c9a97a] transition-colors">
                  {q}
                </span>
                <span
                  className={`text-[#c9a97a] text-2xl font-light flex-shrink-0 transition-transform duration-300 ${
                    open === i ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>
              {open === i && (
                <p className="text-xs sm:text-sm text-[#8a8a8a] font-light leading-relaxed pb-6 animate-fade-in">
                  {a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
