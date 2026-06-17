'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/CartContext';
import { ShoppingBag, User, Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const { cartCount, setCartOpen } = useCart();
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { label: 'Cleansers', href: '/#catalogue', desc: 'BHA, AHA & gentle foam' },
    { label: 'Serums & Essences', href: '/#catalogue', desc: 'Targeted actives' },
    { label: 'Sunscreens', href: '/#catalogue', desc: 'SPF50+ K-Beauty picks' },
    { label: 'Lip Care', href: '/#catalogue', desc: 'Treatment & moisture' },
  ];

  return (
    <>
      {/* ── ANNOUNCEMENT BAR ── */}
      <div className="bg-[#111111] text-white text-center py-2.5 px-4">
        <p className="text-[11px] font-semibold tracking-[0.15em] uppercase">
          Free delivery inside Dhaka on orders over ৳1,500 &nbsp;·&nbsp; Cash on Delivery Nationwide
        </p>
      </div>

      {/* ── MAIN NAV ── */}
      <nav
        className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
          navScrolled ? 'shadow-[0_1px_0_0_#e5e5e5]' : 'border-b border-[#e5e5e5]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-[68px] gap-4">

            {/* LEFT: Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <Image
                src="/Weblogo.png"
                alt="Glow Like Nothing"
                width={130}
                height={40}
                className="h-9 w-auto object-contain"
                priority
              />
            </Link>

            {/* CENTER: Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {/* Shop dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setShopDropdownOpen(true)}
                onMouseLeave={() => setShopDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 text-[13px] font-semibold tracking-wide text-[#111111] hover:text-black px-3 py-2 rounded-md hover:bg-[#f5f5f5] transition-colors">
                  Shop <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${shopDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {shopDropdownOpen && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-[#e5e5e5] rounded-xl shadow-xl py-2 z-50">
                    <div className="px-3 py-1.5 mb-1">
                      <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#999]">Categories</span>
                    </div>
                    {categories.map((cat) => (
                      <Link
                        key={cat.label}
                        href={cat.href}
                        className="flex flex-col px-4 py-2.5 hover:bg-[#f5f5f5] transition-colors"
                      >
                        <span className="text-[13px] font-semibold text-[#111]">{cat.label}</span>
                        <span className="text-[11px] text-[#888] mt-0.5">{cat.desc}</span>
                      </Link>
                    ))}
                    <div className="border-t border-[#f0f0f0] mt-1 pt-1">
                      <Link href="/shop" className="flex items-center gap-2 px-4 py-2.5 hover:bg-[#f5f5f5] transition-colors">
                        <span className="text-[13px] font-bold text-[#111]">All Products →</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link href="/#analyzer" className="text-[13px] font-semibold tracking-wide text-[#111111] px-3 py-2 rounded-md hover:bg-[#f5f5f5] transition-colors">
                Skin Quiz
              </Link>
              <Link href="/#about" className="text-[13px] font-semibold tracking-wide text-[#111111] px-3 py-2 rounded-md hover:bg-[#f5f5f5] transition-colors">
                About
              </Link>
              <Link href="/#reviews" className="text-[13px] font-semibold tracking-wide text-[#111111] px-3 py-2 rounded-md hover:bg-[#f5f5f5] transition-colors">
                Reviews
              </Link>
            </div>

            {/* RIGHT: Actions */}
            <div className="flex items-center gap-2">
              {/* Get Started CTA - desktop */}
              <Link
                href="/shop"
                className="hidden md:inline-flex items-center gap-1.5 bg-[#111111] text-white text-[12px] font-bold tracking-[0.12em] uppercase px-5 py-2.5 rounded-full hover:bg-black transition-colors"
              >
                Shop Now
              </Link>

              {/* Account */}
              <Link
                href="/account"
                className="text-[#111] hover:text-black p-2 rounded-full hover:bg-[#f5f5f5] transition-colors hidden md:flex"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Cart */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative text-[#111] hover:text-black p-2 rounded-full hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#111111] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-[#111] p-2 rounded-full hover:bg-[#f5f5f5] transition-colors"
                aria-label="Open Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* ── MOBILE MENU ── */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="border-t border-[#e5e5e5] px-4 py-4 bg-white space-y-1">
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#999] px-2 mb-3">Shop by Category</div>
            {categories.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-2 py-3 rounded-lg hover:bg-[#f5f5f5] transition-colors"
              >
                <div>
                  <div className="text-[14px] font-semibold text-[#111]">{cat.label}</div>
                  <div className="text-[11px] text-[#888]">{cat.desc}</div>
                </div>
                <span className="text-[#888] text-lg">›</span>
              </Link>
            ))}
            <div className="pt-3 border-t border-[#f0f0f0] space-y-2">
              <Link href="/#analyzer" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2.5 text-[14px] font-semibold text-[#111] hover:text-black">
                Skin Quiz
              </Link>
              <Link href="/#about" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2.5 text-[14px] font-semibold text-[#111] hover:text-black">
                About Us
              </Link>
              <Link href="/#reviews" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2.5 text-[14px] font-semibold text-[#111] hover:text-black">
                Reviews
              </Link>
              <Link href="/account" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2.5 text-[14px] font-semibold text-[#111] hover:text-black">
                My Account
              </Link>
            </div>
            <div className="pt-3">
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center bg-[#111111] text-white text-[12px] font-bold tracking-[0.15em] uppercase py-3.5 rounded-full hover:bg-black transition-colors"
              >
                Shop All Products
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
