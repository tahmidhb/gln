import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MessageSquare } from 'lucide-react';

const shopLinks = [
  { label: 'Cleansers', href: '/#catalogue' },
  { label: 'Serums & Essences', href: '/#catalogue' },
  { label: 'Sunscreens', href: '/#catalogue' },
  { label: 'Lip Care', href: '/#catalogue' },
  { label: 'All Products', href: '/#catalogue' },
];

const learnLinks = [
  { label: 'AI Skin Analyzer', href: '/#analyzer' },
  { label: 'About GLN', href: '/#about' },
  { label: 'Customer Reviews', href: '/#reviews' },
  { label: 'FAQ', href: '/#faq' },
];

const supportLinks = [
  { label: 'WhatsApp Support', href: 'https://wa.me/8801700000000' },
  { label: 'Track My Order', href: '/account' },
  { label: 'Return Policy', href: '#' },
  { label: 'Batch Verification', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#e5e5e5]">
      {/* ── TOP: CTA STRIP ── */}
      <div className="bg-[#111111] py-12 px-4 sm:px-6 text-center">
        <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#999] mb-3">
          Bangladesh's #1 Authentic K-Beauty Store
        </p>
        <h2 className="text-white text-2xl sm:text-3xl font-bold mb-6 leading-tight">
          Glow Like Nothing.<br className="sm:hidden" />{' '}
          <span className="text-[#c9a97a]">Start Today.</span>
        </h2>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#111] text-[12px] font-bold tracking-[0.15em] uppercase px-8 py-3.5 rounded-full hover:bg-[#f0f0f0] transition-colors"
          >
            Shop All Products
          </Link>
          <a
            href="https://wa.me/8801700000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-white/30 text-white text-[12px] font-bold tracking-[0.15em] uppercase px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors"
          >
            <MessageSquare className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* ── MAIN FOOTER GRID ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Image
              src="/Weblogo.png"
              alt="Glow Like Nothing"
              width={140}
              height={44}
              className="h-10 w-auto object-contain mb-5"
            />
            <p className="text-[13px] text-[#555] leading-relaxed mb-6 max-w-[240px]">
              Bangladesh's boutique destination for 100% authentic K-Beauty and clinical skincare. Hand-selected. Batch-verified.
            </p>
            <div className="space-y-1 text-[12px] text-[#888]">
              <p>📍 Mohakhali Trade Center, Dhaka</p>
              <p>🕐 Support: 9 AM – 10 PM Daily</p>
            </div>
            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {['Facebook', 'Instagram', 'TikTok'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[11px] font-bold uppercase tracking-wider text-[#555] border border-[#e5e5e5] px-3 py-1.5 rounded-full hover:border-[#111] hover:text-[#111] transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Shop column */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#111] mb-5">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[13px] text-[#555] hover:text-[#111] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn column */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#111] mb-5">Learn</h4>
            <ul className="space-y-3">
              {learnLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[13px] text-[#555] hover:text-[#111] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support column */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#111] mb-5">Support</h4>
            <ul className="space-y-3">
              {supportLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-[13px] text-[#555] hover:text-[#111] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Delivery info */}
            <div className="mt-8 p-4 bg-[#f7f7f7] rounded-xl border border-[#e5e5e5]">
              <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#111] mb-2">Delivery</p>
              <p className="text-[12px] text-[#555] leading-relaxed">
                Inside Dhaka: ৳80 (1–2 days)<br />
                Nationwide: ৳130 (2–4 days)<br />
                Cash on Delivery available
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="border-t border-[#e5e5e5] px-4 sm:px-6">
        <div className="max-w-7xl mx-auto py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-[#888]">
            © 2026 Glow Like Nothing (GLN). All products 100% certified genuine.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms', 'Returns', 'Shipping'].map((l) => (
              <a key={l} href="#" className="text-[12px] text-[#888] hover:text-[#111] transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── WHATSAPP FLOAT ── */}
      <a
        href="https://wa.me/8801700000000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white text-[11px] font-bold tracking-[0.1em] uppercase flex items-center gap-2 px-5 py-3 rounded-full shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all"
      >
        <MessageSquare className="w-4 h-4" /> WhatsApp
      </a>
    </footer>
  );
}
