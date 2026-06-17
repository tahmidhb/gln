'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product, getRelatedProducts } from '@/lib/products-data';
import { useCart } from '@/lib/CartContext';
import { Star, ShieldCheck, Truck, RefreshCw, Play, ArrowLeft, Heart, MessageSquare, AlertTriangle, Sun, Droplet, Sparkles, Leaf, Layers, Beaker, Check } from 'lucide-react';

interface ProductPageClientProps {
  product: Product;
}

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

export default function ProductPageClient({ product: staticProduct }: ProductPageClientProps) {
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product>(staticProduct);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeStep, setActiveStep] = useState(0);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [reviewsList, setReviewsList] = useState(staticProduct.reviews || []);
  const [relatedList, setRelatedList] = useState<Product[]>([]);
  
  // Review form states
  const [newRating, setNewRating] = useState(5);
  const [newName, setNewName] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newLoc, setNewLoc] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Fetch dynamic overrides from local database JSON
  useEffect(() => {
    fetch('/api/data')
      .then((res) => res.json())
      .then((data) => {
        if (data.products) {
          const found = data.products.find((p: any) => p.id === staticProduct.id);
          if (found) {
            setProduct(found);
            if (found.reviews) setReviewsList(found.reviews);
          }
          const rel = data.products.filter((p: any) => staticProduct.relatedProducts.includes(p.id));
          setRelatedList(rel);
        }
      })
      .catch((err) => console.error('Failed to load dynamic product overrides:', err));
  }, [staticProduct.id, staticProduct.relatedProducts]);

  // Fallback to static relations if dynamic ones haven't loaded yet
  const related = relatedList.length > 0 ? relatedList : getRelatedProducts(staticProduct);

  const handleAddToCart = () => {
    addToCart(product, qty);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    const newRev = {
      id: 'R-NEW-' + Math.floor(1000 + Math.random() * 9000),
      name: newName,
      rating: newRating,
      location: newLoc || 'Dhaka',
      date: 'Today',
      skinType: product.skinTypes[0] + ' Skin',
      comment: newComment,
    };

    setReviewsList([newRev, ...reviewsList]);
    setNewName('');
    setNewComment('');
    setNewLoc('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 5000);
  };

  return (
    <main className="min-h-screen bg-[#faf7f2] pb-24 text-[#1c1c1c]">
      
      {/* BREADCRUMB */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-[#8a8a8a] tracking-widest uppercase font-semibold overflow-hidden">
        <Link href="/" className="hover:text-[#1a3628] transition-colors flex items-center gap-1 shrink-0">
          <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Home
        </Link>
        <span>/</span>
        <Link href="/#catalogue" className="hover:text-[#1a3628] transition-colors shrink-0">Catalogue</Link>
        <span>/</span>
        <span className="text-[#1a3628] font-bold truncate min-w-0">{product.name}</span>
      </nav>

      {/* MOBILE SUGGESTIONS (Displayed in the upper section on mobile) */}
      <div className="lg:hidden px-4 mb-6">
        <div className="bg-white border border-[#e8ddd0] rounded p-4">
          <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#7a9c8e] mb-3">
            Suggested Routine Pairings
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="flex items-center gap-2 min-w-[190px] border border-[#f2ede6] rounded p-1.5 bg-[#faf7f2]/40"
              >
                <div className="relative w-10 h-10 rounded overflow-hidden flex-shrink-0 bg-[#f2ede6]">
                  <Image src={p.images[0].src} alt={p.name} fill className="object-cover" sizes="40px" />
                </div>
                <div className="min-w-0">
                  <div className="text-[8px] font-bold tracking-wider text-[#7a9c8e] uppercase truncate">{p.brand}</div>
                  <h4 className="text-[11px] text-[#1a3628] leading-tight font-light truncate">{p.name}</h4>
                  <div className="text-[10px] font-semibold text-[#1a3628]">৳{p.price.toLocaleString()}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 3-COLUMN DESKTOP HERO LAYOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* COLUMN 1: ROUTINE SUGGESTIONS (Desktop Left Side, upper portion) */}
        <div className="hidden lg:flex lg:col-span-3 flex-col gap-4 sticky top-28 bg-white border border-[#e8ddd0] rounded-lg p-6 shadow-sm">
          <div className="border-b border-[#f2ede6] pb-3 mb-1">
            <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#7a9c8e] mb-1">
              Complete Your Routine
            </h3>
            <p className="text-[11px] text-[#8a8a8a] font-light">
              Suggested products for optimal results:
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="group flex gap-3 items-center hover:bg-[#faf7f2] p-2 rounded transition-all border border-transparent hover:border-[#e8ddd0]/60"
              >
                <div className="relative w-14 h-14 rounded overflow-hidden flex-shrink-0 bg-[#f2ede6] border border-[#e8ddd0]/30">
                  <Image
                    src={p.images[0].src}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[8px] font-bold tracking-widest text-[#7a9c8e] uppercase">
                    {p.brand}
                  </div>
                  <h4 className="font-serif text-xs text-[#1a3628] font-light leading-snug group-hover:text-[#c9a97a] transition-colors truncate">
                    {p.name}
                  </h4>
                  <div className="text-xs font-semibold text-[#1a3628] mt-0.5">
                    ৳{p.price.toLocaleString()}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* COLUMN 2: GALLERY (Middle Section, shifted to right) */}
        <div className="col-span-1 lg:col-span-5 flex flex-col-reverse sm:flex-col md:flex-row gap-3 sm:gap-4">
          {/* Thumbnail strip */}
          <div className="flex md:flex-col gap-2 sm:gap-3 order-1 md:order-1 flex-nowrap overflow-x-auto pb-1 md:pb-0 md:overflow-visible">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded border-2 overflow-hidden transition-all duration-200 cursor-pointer flex-shrink-0 ${
                  activeImg === i ? 'border-[#c9a97a] scale-105' : 'border-transparent hover:border-[#e8ddd0]'
                }`}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="56px" />
              </button>
            ))}
          </div>

          {/* Main image */}
          <div className="relative flex-1 aspect-square min-h-[260px] sm:min-h-[320px] bg-[#f2ede6] rounded overflow-hidden order-2 md:order-2 border border-[#e8ddd0]">
            <Image
              src={product.images[activeImg].src}
              alt={product.images[activeImg].alt}
              fill
              className="object-cover transition-opacity duration-500"
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            {/* Type badge */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs text-[9px] font-bold tracking-widest uppercase text-[#7a9c8e] px-2.5 py-1.5 rounded-sm shadow-xs border border-[#e8ddd0]/50">
              {product.images[activeImg].type === 'hero' ? 'Editorial' :
               product.images[activeImg].type === 'packaging' ? 'Packaging' :
               product.images[activeImg].type === 'texture' ? 'Texture' : 'Model Shot'}
            </div>
            {product.isBestSeller && (
              <div className="absolute top-4 right-4 bg-[#1a3628] text-[#faf7f2] text-[9px] font-bold tracking-widest uppercase px-2.5 py-1.5 rounded-sm">
                Best Seller
              </div>
            )}
            {product.isNew && (
              <div className="absolute top-4 right-4 bg-[#c9a97a] text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1.5 rounded-sm">
                New
              </div>
            )}
          </div>
        </div>

        {/* COLUMN 3: PRODUCT INFO (Right Section) */}
        <div className="col-span-1 lg:col-span-4 flex flex-col">
          <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#7a9c8e] mb-2">
            {product.brand} · {product.brandCountry}
          </div>
          
          <h1 className="font-serif text-3xl md:text-4xl font-light text-[#1a3628] leading-tight mb-2">
            {product.name}
          </h1>

          {/* Rating Display */}
          <div className="flex items-center gap-1.5 mb-4">
            <div className="flex text-yellow-500 gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-yellow-500' : 'text-[#e8ddd0]'}`} />
              ))}
            </div>
            <span className="text-xs font-semibold text-[#1a3628]">{product.rating}</span>
            <span className="text-xs text-[#8a8a8a]">({product.reviewCount} verified reviews)</span>
          </div>

          <div className="text-xs text-[#8a8a8a] font-light mb-6 leading-relaxed border-b border-[#e8ddd0] pb-4">
            Active: <span className="font-semibold text-[#1a3628]">{product.active}</span> · Volume: <span className="font-semibold text-[#1a3628]">{product.volume}</span>
          </div>

          {/* Order Count Trust Indicator */}
          <div className="bg-[#faf7f2] border border-[#c9a97a]/25 rounded p-3 mb-6 flex items-center justify-between text-xs">
            <span className="text-[#1a3628] font-light">Community Trust Status:</span>
            <span className="text-[#c9a97a] font-bold tracking-wide uppercase flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#c9a97a]" /> {product.orderCount} orders placed
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            {product.discountPercent ? (
              <>
                <span className="font-serif text-3xl text-red-655 font-bold">
                  ৳{Math.round(product.price * (1 - product.discountPercent / 100)).toLocaleString()}
                </span>
                <span className="text-sm line-through text-[#8a8a8a]">
                  ৳{product.price.toLocaleString()}
                </span>
                <span className="text-[9px] font-bold text-white bg-red-650 tracking-widest uppercase px-2.5 py-1 rounded-sm">
                  {product.discountPercent}% OFF
                </span>
              </>
            ) : (
              <span className="font-serif text-3xl text-[#1a3628] font-medium">৳{product.price.toLocaleString()}</span>
            )}
            <span className="text-[9px] font-bold text-[#7a9c8e] tracking-widest uppercase bg-[#f2ede6] px-2.5 py-1 rounded-sm border border-[#e8ddd0]/50">
              {product.badge}
            </span>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#5a5a5a] leading-relaxed font-light mb-6 border-l-2 border-[#c9a97a]/40 pl-4">
            {product.longDescription}
          </p>

          {/* Skin types */}
          <div className="mb-6">
            <div className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#8a8a8a] mb-2.5">Target Skin Type</div>
            <div className="flex flex-wrap gap-1.5">
              {product.skinTypes.map((t) => (
                <span key={t} className="text-[10px] font-semibold text-[#1a3628] bg-[#f2ede6] border border-[#e8ddd0] px-2.5 py-1.5 rounded-sm">
                  {t} Skin
                </span>
              ))}
            </div>
          </div>

          {/* Qty + Add to Cart */}
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center border border-[#e8ddd0] rounded-sm bg-white">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-10 h-11 flex items-center justify-center text-[#1a3628] hover:bg-[#f2ede6] transition-colors font-semibold"
              >−</button>
              <span className="w-10 text-center text-xs font-bold text-[#1a3628] border-x border-[#e8ddd0]">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="w-10 h-11 flex items-center justify-center text-[#1a3628] hover:bg-[#f2ede6] transition-colors font-semibold"
              >+</button>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-[#1a3628] hover:bg-[#2c5545] text-white text-xs font-bold tracking-[0.2em] uppercase py-3.5 rounded-sm transition-all shadow-md focus:ring-2 focus:ring-[#c9a97a] cursor-pointer"
            >
              Add to Cart — ৳{( (product.discountPercent ? Math.round(product.price * (1 - product.discountPercent / 100)) : product.price) * qty ).toLocaleString()}
            </button>
          </div>

          {/* WhatsApp Direct Order */}
          <a
            href={`https://wa.me/8801700000000?text=Hi%20Glow%20Like%20Nothing!%20I'd%20like%20to%20order%20${encodeURIComponent(product.name)}%20x${qty}.%20Price:%20৳${(product.discountPercent ? Math.round(product.price * (1 - product.discountPercent / 100)) : product.price)*qty}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-center border border-[#1a3628] text-[#1a3628] rounded-sm hover:bg-[#1a3628] hover:text-[#faf7f2] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-current" /> Order Directly on WhatsApp
          </a>

          {/* Trust Signals */}
          <div className="mt-8 pt-8 border-t border-[#e8ddd0] grid grid-cols-3 gap-2 text-center">
            {[
              { icon: <ShieldCheck className="w-5 h-5 mx-auto text-[#7a9c8e] mb-1" />, text: '100% Authentic', sub: 'Authorized import' },
              { icon: <Truck className="w-5 h-5 mx-auto text-[#7a9c8e] mb-1" />, text: 'Cash on Delivery', sub: 'Nationwide shipping' },
              { icon: <RefreshCw className="w-5 h-5 mx-auto text-[#7a9c8e] mb-1" />, text: '7-Day Return', sub: 'Sealed & genuine' },
            ].map((t, idx) => (
              <div key={idx}>
                {t.icon}
                <div className="text-[10px] font-bold text-[#1a3628] mb-0.5">{t.text}</div>
                <div className="text-[9px] text-[#8a8a8a] font-light leading-tight">{t.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INGREDIENTS SECTION ("What's Inside" - Monochromatic Icons) */}
      <section className="bg-[#f2ede6] py-20 px-6 border-y border-[#e8ddd0]">
        <div className="max-w-6xl mx-auto">
          <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#7a9c8e] mb-4">Active Formula</div>
          <h2 className="font-serif text-3xl font-light text-[#1a3628] mb-12">
            What&apos;s <em className="italic text-[#c9a97a]">Inside</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {product.ingredients.map((ing) => (
              <div key={ing.name} className="bg-white rounded border border-[#e8ddd0]/60 p-8 flex flex-col gap-4 shadow-xs">
                <div className="w-10 h-10 rounded-full bg-[#f2ede6] flex items-center justify-center text-[#1a3628]">
                  {renderIcon(ing.icon, "w-5 h-5 text-[#1a3628]")}
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#1a3628] mb-1">{ing.name}</h4>
                  <div className="text-xs text-[#7a9c8e] font-bold tracking-wider uppercase mb-3">{ing.benefit}</div>
                  <p className="text-xs sm:text-sm text-[#5a5a5a] font-light leading-relaxed">{ing.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO USE */}
      <section className="py-20 px-6 bg-white border-b border-[#e8ddd0]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#7a9c8e] mb-4">Application Guide</div>
            <h2 className="font-serif text-3xl font-light text-[#1a3628]">
              How to <em className="italic text-[#c9a97a]">Apply</em>
            </h2>
            <p className="text-xs sm:text-sm text-[#8a8a8a] font-light mt-3 leading-relaxed">
              Follow this step-by-step professional ritual for optimal absorption and results:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Left Column: Interactive Steps */}
            <div className="col-span-1 lg:col-span-7 flex flex-col gap-4">
              {product.steps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-5 md:p-6 border rounded-sm transition-all duration-300 cursor-pointer focus:outline-none flex gap-4 ${
                    activeStep === idx
                      ? 'border-[#c9a97a] bg-[#faf7f2] shadow-sm'
                      : 'border-[#e8ddd0] bg-white hover:border-[#7a9c8e]'
                  }`}
                >
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${
                    activeStep === idx ? 'bg-[#c9a97a] text-white border-[#c9a97a]' : 'bg-[#f2ede6] text-[#1a3628] border-[#e8ddd0]'
                  }`}>
                    0{step.step}
                  </span>
                  <div className="flex-1">
                    <h4 className="font-serif text-base text-[#1a3628] font-light tracking-wide">{step.title}</h4>
                    <p className="text-xs text-[#8a8a8a] font-light leading-relaxed mt-1">{step.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Right Column: Model Images demonstrating steps */}
            <div className="col-span-1 lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[340px] aspect-[3/4] rounded bg-[#f2ede6] overflow-hidden shadow-md border border-[#e8ddd0]">
                <Image
                  src={product.steps[activeStep]?.image || product.images[0].src}
                  alt={`Model demonstrating step ${activeStep + 1}`}
                  fill
                  className="object-cover object-top transition-all duration-500"
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
              </div>
              <span className="text-[10px] text-[#8a8a8a] tracking-wider uppercase mt-4">
                Demonstrated on relatably toned fair/light brown model
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS & PRECAUTION CHECK (PATCH TEST) */}
      <section className="bg-white py-20 px-6 border-b border-[#e8ddd0]/50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left: Product Benefits */}
          <div>
            <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#7a9c8e] mb-4">Efficacy</div>
            <h3 className="font-serif text-2xl font-light text-[#1a3628] mb-6">
              Functionalities & <em className="italic text-[#c9a97a]">Benefits</em>
            </h3>
            <ul className="space-y-4">
              {product.benefits.map((b, i) => (
                <li key={i} className="flex gap-3 text-xs sm:text-sm text-[#5a5a5a] font-light leading-relaxed">
                  <span className="text-[#c9a97a] font-semibold">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Side Effects & Conversational Patch Test */}
          <div className="bg-[#faf7f2] border border-[#e8ddd0] rounded p-6 md:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#c9a97a] mb-4 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-[#c9a97a]" /> Skin Precaution Check
              </div>
              <h3 className="font-serif text-xl font-light text-[#1a3628] mb-4">
                Patch testing guidelines
              </h3>
              <p className="text-xs sm:text-sm text-[#5a5a5a] leading-relaxed font-light italic font-serif">
                &ldquo;{product.patchTest}&rdquo;
              </p>
            </div>
            
            {product.sideEffects && (
              <div className="mt-6 pt-6 border-t border-[#e8ddd0] text-xs text-[#8a8a8a] font-light">
                <span className="font-bold text-[#1a3628] block mb-1">Potential Side Effects:</span>
                {product.sideEffects}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* LAZY LOADED YOUTUBE & UGC VIDEO APPLICATION SECTION */}
      <section className="bg-white py-20 px-6 border-b border-[#e8ddd0]/50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#7a9c8e] mb-4">Application Video</div>
          <h2 className="font-serif text-3xl font-light text-[#1a3628] mb-6">
            UGC Tutorials & <em className="italic text-[#c9a97a]">Reviews</em>
          </h2>
          <p className="text-xs sm:text-sm text-[#8a8a8a] font-light mb-10 max-w-lg mx-auto">
            Learn directly from skincare experts and user-generated tutorials on applying this formula correctly:
          </p>

          {/* Storage efficient YouTube embed player */}
          {!videoLoaded ? (
            <div
              onClick={() => setVideoLoaded(true)}
              className="relative aspect-video max-w-2xl mx-auto bg-[#f2ede6] lg:bg-[#1a3628]/95 cursor-pointer rounded overflow-hidden group border border-[#c9a97a]/25 shadow-md flex items-center justify-center"
            >
              <Image
                src={`https://img.youtube.com/vi/${product.youtubeId}/maxresdefault.jpg`}
                alt="YouTube Tutorial Thumbnail"
                fill
                className="object-cover opacity-85 lg:opacity-75 group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#faf7f2]/20 lg:bg-[#1a3628]/35 group-hover:opacity-0 transition-opacity" />
              <div className="w-16 h-16 rounded-full bg-[#1a3628] lg:bg-white/90 backdrop-blur-xs flex items-center justify-center text-white lg:text-[#1a3628] group-hover:scale-110 group-hover:bg-[#c9a97a] lg:group-hover:bg-white transition-all shadow-lg relative z-10">
                <Play className="w-6 h-6 fill-current translate-x-0.5" />
              </div>
            </div>
          ) : (
            <div className="relative aspect-video max-w-2xl mx-auto rounded overflow-hidden border border-[#e8ddd0] shadow-md bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${product.youtubeId}?autoplay=1`}
                title="YouTube review tutorial"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          )}
        </div>
      </section>

      {/* PRODUCT FEEDBACK SECTION */}
      <section className="bg-[#faf7f2] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#7a9c8e] mb-4">Verified Feedback</div>
          <h2 className="font-serif text-3xl font-light text-[#1a3628] mb-12">
            Product <em className="italic text-[#c9a97a]">Reviews</em>
          </h2>

          <div className="space-y-6 mb-16">
            {reviewsList.map((rev) => (
              <div key={rev.id} className="bg-white border border-[#e8ddd0]/70 p-6 rounded shadow-xs relative">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex gap-2 items-center">
                    <span className="text-xs font-bold text-[#1a3628]">{rev.name}</span>
                    <span className="text-[9px] text-[#8a8a8a] bg-[#faf7f2] px-2 py-0.5 border border-[#e8ddd0] rounded-xs">
                      {rev.skinType}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#8a8a8a] font-light">{rev.date}</span>
                </div>
                
                <div className="flex text-yellow-500 mb-3 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-yellow-500' : 'text-[#e8ddd0]'}`} />
                  ))}
                </div>
                
                <p className="text-xs sm:text-sm text-[#5a5a5a] leading-relaxed font-light">
                  {rev.comment}
                </p>

                <div className="absolute bottom-6 right-6 text-[9px] text-[#8a8a8a] font-medium tracking-wide uppercase">
                  📍 {rev.location}
                </div>
              </div>
            ))}
          </div>

          {/* Add a star rating form */}
          <div className="bg-white border border-[#e8ddd0] rounded p-6 md:p-8 shadow-xs">
            <h3 className="font-serif text-xl text-[#1a3628] font-light mb-1">
              Add Your Feedback
            </h3>
            <p className="text-[10px] tracking-widest uppercase text-[#8a8a8a] mb-6">
              Share your skincare results
            </p>

            {reviewSubmitted ? (
              <div className="bg-[#7a9c8e]/15 border border-[#7a9c8e]/40 text-[#1a3628] text-xs p-4 rounded mb-6 font-semibold flex items-center gap-2">
                <Check className="w-4 h-4 text-[#1a3628]" /> Thank you! Your review has been submitted and is pending verification.
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs text-[#1a3628] font-bold uppercase tracking-wider">Star Rating:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="p-1 focus:outline-none cursor-pointer text-yellow-500"
                      >
                        <Star className={`w-5 h-5 ${star <= newRating ? 'fill-yellow-500' : 'text-[#e8ddd0]'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-bold tracking-widest uppercase text-[#1a3628] block mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Nusrat Jahan"
                      className="w-full border border-[#e8ddd0] rounded-sm px-4 py-2.5 text-xs sm:text-sm font-light text-[#1a3628] outline-none focus:border-[#7a9c8e] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold tracking-widest uppercase text-[#1a3628] block mb-1.5">
                      Location
                    </label>
                    <input
                      type="text"
                      required
                      value={newLoc}
                      onChange={(e) => setNewLoc(e.target.value)}
                      placeholder="Uttara, Dhaka"
                      className="w-full border border-[#e8ddd0] rounded-sm px-4 py-2.5 text-xs sm:text-sm font-light text-[#1a3628] outline-none focus:border-[#7a9c8e] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[9px] font-bold tracking-widest uppercase text-[#1a3628] block mb-1.5">
                    Your Feedback
                  </label>
                  <textarea
                    required
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={4}
                    placeholder="Write details about the product texture, fragrance, absorption and your skin changes..."
                    className="w-full border border-[#e8ddd0] rounded-sm px-4 py-3 text-xs sm:text-sm font-light text-[#1a3628] outline-none focus:border-[#7a9c8e] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#1a3628] hover:bg-[#2c5545] text-white text-[10px] font-bold tracking-[0.18em] uppercase px-8 py-3.5 rounded-sm transition-colors cursor-pointer"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </main>
  );
}
