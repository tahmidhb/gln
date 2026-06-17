'use client';

import React from 'react';
import Image from 'next/image';
import { useCart } from '@/lib/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    setCheckoutOpen,
    updateQty,
    removeFromCart,
    cartCount,
    subtotal,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1a3628]/50 backdrop-blur-sm z-50 transition-opacity duration-300"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[60] flex flex-col shadow-2xl transition-transform duration-500 transform translate-x-0 border-l border-[#e8ddd0]`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 md:p-7 border-b border-[#e8ddd0] bg-[#faf7f2]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1a3628]" />
            <span className="font-serif text-xl text-[#1a3628] font-light">
              Your Cart ({cartCount})
            </span>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="text-[#8a8a8a] hover:text-[#1a3628] p-1 rounded-full hover:bg-[#faf7f2] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-7 bg-[#faf7f2]/30">
          {cart.length === 0 ? (
            <div className="text-center py-20 flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-[#f2ede6] rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 text-[#8a8a8a] font-light" />
              </div>
              <h4 className="font-serif text-lg text-[#1a3628] mb-2">Your cart is empty</h4>
              <p className="text-xs text-[#8a8a8a] font-light max-w-xs mb-6">
                Browse the catalogue and add premium products to your skincare routine
              </p>
              <button
                onClick={() => setCartOpen(false)}
                className="bg-[#1a3628] text-white text-[10px] font-bold tracking-[0.15em] uppercase px-6 py-3.5 rounded-sm hover:bg-[#2c5545] transition-all"
              >
                Shop Our Catalogue
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#f2ede6]">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                  <div className="w-16 h-16 relative bg-[#f2ede6] rounded flex-shrink-0 overflow-hidden border border-[#e8ddd0]/50">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[9px] font-bold tracking-widest uppercase text-[#7a9c8e]">
                      {item.brand}
                    </div>
                    <h5 className="font-serif text-sm text-[#1a3628] mt-0.5 leading-snug truncate">
                      {item.name}
                    </h5>
                    <div className="text-sm font-semibold text-[#1a3628] mt-1">
                      ৳{(item.price * item.qty).toLocaleString()}
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#e8ddd0] rounded-sm bg-white">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-[#1a3628] hover:bg-[#f2ede6] transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-[#1a3628]">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#1a3628] hover:bg-[#f2ede6] transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[9px] font-bold tracking-widest uppercase text-[#8a8a8a] hover:text-red-600 transition-colors flex items-center gap-1.5 p-1"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 md:p-7 border-t border-[#e8ddd0] bg-white space-y-4 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-medium tracking-widest uppercase text-[#8a8a8a]">
                Subtotal
              </span>
              <span className="font-serif text-2xl text-[#1a3628]">
                ৳{subtotal.toLocaleString()}
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setCartOpen(false);
                  setCheckoutOpen(true);
                }}
                className="w-full bg-[#1a3628] text-[#faf7f2] text-xs font-bold tracking-[0.2em] uppercase py-4 rounded-sm hover:bg-[#2c5545] transition-colors flex items-center justify-center gap-2 group cursor-pointer"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => setCartOpen(false)}
                className="w-full border border-[#1a3628]/30 text-[#1a3628] text-xs font-bold tracking-[0.18em] uppercase py-3.5 rounded-sm hover:bg-[#faf7f2] transition-colors cursor-pointer"
              >
                Want to shop more?
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
