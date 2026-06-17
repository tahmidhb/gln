'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products, categories, Product } from '@/lib/products-data';
import { useCart } from '@/lib/CartContext';
import { SlidersHorizontal, ChevronDown, ShoppingBag, X, ChevronRight } from 'lucide-react';

const BRANDS = [...new Set(products.map(p => p.brand))].sort();
const MAX_PRICE = Math.max(...products.map(p => p.price));

export default function ShopPage() {
  const { addToCart } = useCart();

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('best-selling');
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [quickViewImg, setQuickViewImg] = useState(0);
  const [quickViewQty, setQuickViewQty] = useState(1);
  const [toast, setToast] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openSections, setOpenSections] = useState({ price: true, category: true, brand: true });
  const [toolbarStuck, setToolbarStuck] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);

  const showToast = () => { setToast('added'); setTimeout(() => setToast(null), 3000); };
  const toggle = (key: keyof typeof openSections) => setOpenSections(s => ({ ...s, [key]: !s[key] }));

  // Detect when toolbar scrolls past the top of viewport
  useEffect(() => {
    const sentinel = toolbarRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setToolbarStuck(!entry.isIntersecting),
      { threshold: 0, rootMargin: '0px 0px 0px 0px' }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategories.length > 0) list = list.filter(p => selectedCategories.includes(p.category));
    if (selectedBrands.length > 0) list = list.filter(p => selectedBrands.includes(p.brand));
    if (inStockOnly) list = list.filter(p => p.stock > 0);
    list = list.filter(p => p.price <= maxPrice);
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'newest') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    else list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    return list;
  }, [selectedCategories, selectedBrands, maxPrice, inStockOnly, sortBy]);

  const toggleCat = (k: string) => setSelectedCategories(p => p.includes(k) ? p.filter(c => c !== k) : [...p, k]);
  const toggleBrand = (b: string) => setSelectedBrands(p => p.includes(b) ? p.filter(x => x !== b) : [...p, b]);
  const clearAll = () => { setSelectedCategories([]); setSelectedBrands([]); setMaxPrice(MAX_PRICE); setInStockOnly(false); };
  const hasFilters = selectedCategories.length > 0 || selectedBrands.length > 0 || maxPrice < MAX_PRICE || inStockOnly;

  const TOOLBAR_HEIGHT = 49;
  const NAVBAR_HEIGHT = 68;
  // When stuck: toolbar is at top:0 covering navbar, so sidebar top = toolbar height only
  // When not stuck: sidebar top = navbar + toolbar
  const sidebarTop = toolbarStuck ? TOOLBAR_HEIGHT + 8 : NAVBAR_HEIGHT + TOOLBAR_HEIGHT;

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── HERO ── */}
      <div className="relative overflow-hidden" style={{ background: '#f0ede8', minHeight: 220 }}>
        <div className="absolute inset-0">
          <Image src="/shop-hero.png" alt="Skincare" fill className="object-cover object-right" priority sizes="100vw" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #f0ede8 45%, rgba(240,237,232,0.7) 65%, transparent 100%)' }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-20">
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] uppercase mb-4">
            <Link href="/" className="text-[#999] hover:text-[#111] transition-colors">Home</Link>
            <span className="text-[#ccc]">·</span>
            <Link href="/shop" className="text-[#999] hover:text-[#111] transition-colors">Collections</Link>
            <span className="text-[#ccc]">·</span>
            <span className="text-[#111]">Skincare</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-[#111] leading-none tracking-tight mb-5">Skincare</h1>
          <p className="text-[14px] text-[#555] max-w-sm leading-relaxed">Skincare essentials for healthy, glowing skin: cleansers, moisturizers, and treatments that love your skin as much as you do!</p>
        </div>
      </div>

      {/* Sentinel — invisible element that triggers "stuck" when it leaves viewport */}
      <div ref={toolbarRef} style={{ height: 1, marginBottom: -1 }} />

      {/* ── TOOLBAR ── */}
      <div style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: toolbarStuck ? 'rgba(255,255,255,0.97)' : 'white',
        backdropFilter: toolbarStuck ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: toolbarStuck ? 'blur(12px)' : 'none',
        borderBottom: '1px solid #f0f0f0',
        transition: 'background 0.3s ease, box-shadow 0.3s ease',
        boxShadow: toolbarStuck ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
      }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="flex items-center gap-2 text-[12px] font-bold tracking-[0.1em] uppercase text-[#111] hover:text-[#555] transition-colors">
              <SlidersHorizontal className="w-4 h-4" />
              {sidebarOpen ? 'Hide' : 'Show'} Filters
            </button>
            <span className="text-[#ddd]">·</span>
            <span className="text-[12px] text-[#888]">{filtered.length} products</span>
            {hasFilters && <button onClick={clearAll} className="text-[11px] text-[#888] hover:text-[#111] underline underline-offset-2 transition-colors hidden sm:block">Clear all</button>}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#999] hidden sm:block">Sort</span>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="text-[12px] font-bold text-[#111] bg-transparent border-0 outline-none cursor-pointer">
              <option value="best-selling">Best Selling</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price ↑</option>
              <option value="price-desc">Price ↓</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Gradient fade underneath toolbar when stuck */}
        {toolbarStuck && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            height: 64,
            pointerEvents: 'none',
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 100%)',
          }} />
        )}
      </div>

      {/* ── CATALOGUE LAYOUT ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex gap-10 items-start py-10">

          {/* ── SIDEBAR ── */}
          {sidebarOpen && (
            <div
              className="flex-shrink-0 w-52 scrollbar-hide overflow-y-auto"
              style={{
                position: 'sticky',
                top: sidebarTop,
                maxHeight: `calc(100vh - ${sidebarTop + 16}px)`,
                transition: 'top 0.3s ease',
              }}
            >
              <div className="flex items-center justify-between py-4 border-b border-[#f0f0f0]">
                <span className="text-[13px] text-[#111]">In stock</span>
                <button onClick={() => setInStockOnly(!inStockOnly)} style={{ width: 36, height: 18, borderRadius: 999, position: 'relative', backgroundColor: inStockOnly ? '#1a3628' : '#ddd', border: 'none', cursor: 'pointer', transition: 'background 0.25s' }}>
                  <span style={{ position: 'absolute', top: 2, left: inStockOnly ? 18 : 2, width: 14, height: 14, borderRadius: 999, background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: 'left 0.25s cubic-bezier(0.4,0,0.2,1)' }} />
                </button>
              </div>

              <div className="border-b border-[#f0f0f0] py-4">
                <button onClick={() => toggle('price')} className="flex items-center justify-between w-full mb-3 group">
                  <span className="text-[13px] text-[#111] group-hover:text-[#1a3628] transition-colors">Price</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#999] transition-transform duration-300" style={{ transform: openSections.price ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                </button>
                <div style={{ maxHeight: openSections.price ? 200 : 0, overflow: 'hidden', transition: 'max-height 0.35s cubic-bezier(0.4,0,0.2,1)', opacity: openSections.price ? 1 : 0 }}>
                  <input type="range" min={0} max={MAX_PRICE} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="w-full accent-black cursor-pointer mb-3" style={{ height: 2 }} />
                  <div className="flex gap-2">
                    <div className="flex-1 border border-[#e5e5e5] rounded-lg px-2.5 py-2"><div className="text-[9px] text-[#aaa] mb-0.5">Min</div><div className="text-[12px] font-semibold text-[#111]">৳0</div></div>
                    <div className="flex-1 border border-[#e5e5e5] rounded-lg px-2.5 py-2"><div className="text-[9px] text-[#aaa] mb-0.5">Max</div><div className="text-[12px] font-semibold text-[#111]">৳{maxPrice.toLocaleString()}</div></div>
                  </div>
                </div>
              </div>

              <div className="border-b border-[#f0f0f0] py-4">
                <button onClick={() => toggle('category')} className="flex items-center justify-between w-full mb-3 group">
                  <span className="text-[13px] text-[#111] group-hover:text-[#1a3628] transition-colors">Category</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#999] transition-transform duration-300" style={{ transform: openSections.category ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                </button>
                <div style={{ maxHeight: openSections.category ? 400 : 0, overflow: 'hidden', transition: 'max-height 0.35s cubic-bezier(0.4,0,0.2,1)', opacity: openSections.category ? 1 : 0 }}>
                  <div className="space-y-2.5 pb-1">
                    {categories.filter(c => c.key !== 'all').map(cat => {
                      const count = products.filter(p => p.category === cat.key).length;
                      return (
                        <label key={cat.key} className="flex items-center gap-2.5 cursor-pointer group">
                          <input type="checkbox" checked={selectedCategories.includes(cat.key)} onChange={() => toggleCat(cat.key)} className="w-3.5 h-3.5 rounded accent-black cursor-pointer" />
                          <span className="text-[12px] text-[#555] group-hover:text-[#111] transition-colors flex-1">{cat.label}</span>
                          <span className="text-[11px] text-[#ccc]">{count}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="py-4">
                <button onClick={() => toggle('brand')} className="flex items-center justify-between w-full mb-3 group">
                  <span className="text-[13px] text-[#111] group-hover:text-[#1a3628] transition-colors">Brands</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#999] transition-transform duration-300" style={{ transform: openSections.brand ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                </button>
                <div style={{ maxHeight: openSections.brand ? 600 : 0, overflow: 'hidden', transition: 'max-height 0.4s cubic-bezier(0.4,0,0.2,1)', opacity: openSections.brand ? 1 : 0 }}>
                  <div className="space-y-2.5 pb-1">
                    {BRANDS.map(brand => {
                      const count = products.filter(p => p.brand === brand).length;
                      return (
                        <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
                          <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => toggleBrand(brand)} className="w-3.5 h-3.5 rounded accent-black cursor-pointer" />
                          <span className="text-[12px] text-[#555] group-hover:text-[#111] transition-colors flex-1">{brand}</span>
                          <span className="text-[11px] text-[#ccc]">{count}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── PRODUCT GRID ── */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="py-32 text-center">
                <ShoppingBag className="w-10 h-10 text-[#ddd] mx-auto mb-4" />
                <p className="text-[#888] text-sm mb-4">No products match your filters.</p>
                <button onClick={clearAll} className="text-[12px] font-bold underline text-[#111]">Clear filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-12">
                {filtered.map(p => {
                  const finalPrice = p.discountPercent ? Math.round(p.price * (1 - p.discountPercent / 100)) : p.price;
                  return (
                    <div key={p.id} className="group flex flex-col">
                      <Link href={`/products/${p.slug}`} className="block relative rounded-2xl overflow-hidden mb-4 flex-shrink-0" style={{ aspectRatio: '4/5', background: '#f0ede8' }}>
                        <Image src={p.images[0].src} alt={p.name} fill className="object-cover object-center transition-opacity duration-500 group-hover:opacity-0" sizes="(max-width: 640px) 50vw, 33vw" />
                        {p.images[1] && <Image src={p.images[1].src} alt={p.name} fill className="object-cover object-center transition-opacity duration-500 opacity-0 group-hover:opacity-100" sizes="(max-width: 640px) 50vw, 33vw" />}
                        {p.discountPercent && <span className="absolute top-3 left-3 text-[10px] font-bold text-[#111] bg-white/90 px-2.5 py-1 rounded-full">{p.discountPercent}% Off</span>}
                        {p.isBestSeller && !p.discountPercent && <span className="absolute top-3 left-3 text-[10px] font-bold text-white bg-[#111] px-2.5 py-1 rounded-full">Best Seller</span>}
                        <div className="absolute bottom-3 left-3 flex items-center bg-white rounded-full px-1.5 py-1.5 shadow-md opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                          <button onClick={e => { e.preventDefault(); setQuickView(p); setQuickViewImg(0); setQuickViewQty(1); }} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#f5f5f5] transition-colors">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                          </button>
                          <div className="w-px h-5 bg-[#e5e5e5]" />
                          <button onClick={e => { e.preventDefault(); addToCart(p, 1); showToast(); }} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#f5f5f5] transition-colors">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                          </button>
                        </div>
                      </Link>
                      <div className="flex items-center gap-1 mb-1.5">
                        <Link href="/" className="text-[9px] text-[#aaa] hover:text-[#1a3628] transition-colors">Home</Link>
                        <span className="text-[9px] text-[#ccc]">·</span>
                        <Link href="/shop" className="text-[9px] text-[#aaa] hover:text-[#1a3628] transition-colors">Collections</Link>
                        <span className="text-[9px] text-[#ccc]">·</span>
                        <span className="text-[9px] text-[#888] capitalize">{p.category}</span>
                      </div>
                      <Link href={`/products/${p.slug}`} className="block text-[15px] sm:text-[16px] font-bold text-[#111] leading-snug mb-1 hover:text-[#1a3628] transition-colors line-clamp-2">{p.name}</Link>
                      <p className="text-[12px] font-semibold text-[#1a3628]/60 uppercase tracking-wider mb-2.5">{p.brand}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        <span className="text-[10px] font-semibold text-[#1a3628] border border-[#1a3628]/20 bg-[#1a3628]/5 px-3 py-1 rounded-full capitalize">{p.category}</span>
                        {p.tags.slice(0, 1).map(tag => <span key={tag} className="text-[10px] font-semibold text-[#555] border border-[#e0e0e0] px-3 py-1 rounded-full">{tag}</span>)}
                      </div>
                      <div className="border-t border-[#ebebeb] pt-3 flex items-center justify-between mt-auto">
                        <div>
                          {p.discountPercent ? (
                            <div className="flex items-baseline gap-2">
                              <span className="text-[18px] font-extrabold text-[#1a3628]">৳{finalPrice.toLocaleString()}</span>
                              <span className="text-[13px] text-[#bbb] line-through">৳{p.price.toLocaleString()}</span>
                            </div>
                          ) : <span className="text-[18px] font-extrabold text-[#1a3628]">৳{finalPrice.toLocaleString()}</span>}
                        </div>
                        <button onClick={() => addToCart(p, 1)} className="text-[11px] font-extrabold tracking-[0.08em] uppercase bg-[#1a3628] text-white px-5 py-2.5 rounded-full hover:bg-[#0f2119] transition-colors cursor-pointer">Buy It</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── TOAST ── */}
      <div style={{ position: 'fixed', top: 80, right: 16, zIndex: 200, transform: toast ? 'translateY(0)' : 'translateY(-20px)', opacity: toast ? 1 : 0, transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)', pointerEvents: toast ? 'auto' : 'none' }}>
        <div className="flex items-center gap-3 bg-white rounded-full shadow-xl px-4 py-3 border border-[#f0f0f0]">
          <div className="w-6 h-6 rounded-full border-2 border-[#1a3628] flex items-center justify-center flex-shrink-0">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1a3628" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span className="text-[13px] font-semibold text-[#111] whitespace-nowrap">1 product added to cart</span>
          <button onClick={() => setToast(null)} className="ml-1 text-[#aaa] hover:text-[#111] transition-colors"><X className="w-3.5 h-3.5" /></button>
        </div>
      </div>

      {/* ── QUICK VIEW ── */}
      {quickView && <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" style={{ zIndex: 150 }} onClick={() => setQuickView(null)} />}
      <div style={{ position: 'fixed', top: 16, right: quickView ? 16 : -500, bottom: 16, width: 440, maxWidth: 'calc(100vw - 32px)', zIndex: 160, background: 'white', borderRadius: 20, boxShadow: '0 24px 80px rgba(0,0,0,0.18)', transition: 'right 0.4s cubic-bezier(0.4,0,0.2,1)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {quickView && (
          <>
            <div className="flex items-start justify-between px-6 py-5 flex-shrink-0">
              <div><h3 className="text-[18px] font-extrabold text-[#111]">Quick view</h3><p className="text-[11px] text-[#aaa] mt-0.5">Taxes and shipping calculated at checkout</p></div>
              <button onClick={() => setQuickView(null)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f5f5f5] transition-colors mt-0.5"><X className="w-4 h-4 text-[#111]" /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 pb-4">
              <div className="relative rounded-2xl overflow-hidden mb-3" style={{ aspectRatio: '1/1', background: '#f0ede8' }}>
                <Image src={quickView.images[quickViewImg]?.src || quickView.images[0].src} alt={quickView.name} fill className="object-cover object-center" sizes="440px" />
              </div>
              <div className="flex gap-2 mb-5">
                {quickView.images.slice(0, 4).map((img, i) => (
                  <button key={i} onClick={() => setQuickViewImg(i)} className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0" style={{ border: quickViewImg === i ? '2px solid #1a3628' : '2px solid #f0f0f0', background: '#f0ede8' }}>
                    <Image src={img.src} alt="" fill className="object-cover" sizes="56px" />
                  </button>
                ))}
              </div>
              <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#999] mb-1">{quickView.brand}</p>
              <h2 className="text-[19px] font-extrabold text-[#111] leading-snug mb-3">{quickView.name}</h2>
              <div className="flex items-baseline gap-2 mb-5">
                <span className="text-[20px] font-extrabold text-[#1a3628]">৳{(quickView.discountPercent ? Math.round(quickView.price * (1 - quickView.discountPercent / 100)) : quickView.price).toLocaleString()}</span>
                {quickView.discountPercent && <span className="text-[14px] text-[#bbb] line-through font-normal">৳{quickView.price.toLocaleString()}</span>}
              </div>
              <div className="flex gap-2 mb-5">
                <div className="flex items-center border border-[#e5e5e5] rounded-full overflow-hidden">
                  <button onClick={() => setQuickViewQty(q => Math.max(1, q - 1))} className="w-10 h-11 flex items-center justify-center text-[#111] hover:bg-[#f5f5f5] transition-colors text-lg font-light">−</button>
                  <span className="w-8 text-center text-[13px] font-bold text-[#111]">{quickViewQty}</span>
                  <button onClick={() => setQuickViewQty(q => q + 1)} className="w-10 h-11 flex items-center justify-center text-[#111] hover:bg-[#f5f5f5] transition-colors text-lg font-light">+</button>
                </div>
                <button onClick={() => { addToCart(quickView, quickViewQty); setQuickView(null); }} className="flex-1 border border-[#e5e5e5] text-[#111] text-[12px] font-bold tracking-[0.08em] uppercase rounded-full hover:bg-[#f5f5f5] transition-colors">Add to cart</button>
              </div>
              <button onClick={() => { addToCart(quickView, quickViewQty); setQuickView(null); }} className="w-full bg-[#1a3628] text-white text-[12px] font-bold tracking-[0.1em] uppercase py-4 rounded-full hover:bg-[#0f2119] transition-colors mb-6">Buy it now</button>
              {quickView.description && <div className="mb-5"><h4 className="text-[14px] font-bold text-[#111] mb-2">Product specs</h4><p className="text-[13px] text-[#666] leading-relaxed">{quickView.description}</p></div>}
              {[{ label: 'Key Ingredients', value: quickView.active }, { label: 'Skin Type Compatibility', value: quickView.skinTypes?.join(', ') }, { label: 'Volume & Origin', value: `${quickView.volume} · ${quickView.origin}` }].map(item => (
                <div key={item.label} className="border border-[#f0f0f0] rounded-xl px-4 py-3.5 mb-2">
                  <div className="flex items-center justify-between"><span className="text-[13px] font-semibold text-[#111]">{item.label}</span><span className="text-[12px] text-[#888]">{item.value}</span></div>
                </div>
              ))}
              <div className="h-4" />
            </div>
            <div className="px-6 py-4 border-t border-[#f0f0f0] flex-shrink-0">
              <Link href={`/products/${quickView.slug}`} onClick={() => setQuickView(null)} className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1a3628] hover:text-[#0f2119] transition-colors underline underline-offset-2">
                View full details <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </>
        )}
      </div>

    </div>
  );
}
