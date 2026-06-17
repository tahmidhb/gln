'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from './products-data';

export interface CartItem {
  id: string;
  slug: string;
  qty: number;
  price: number;
  name: string;
  brand: string;
  img: string;
}

interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  addToCart: (product: Product, qty?: number) => void;
  updateQty: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Load cart on client mount
  useEffect(() => {
    setIsMounted(true);
    const stored = localStorage.getItem('gln_cart');
    if (stored) {
      try {
        setCart(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse cart data', e);
      }
    }
  }, []);

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('gln_cart', JSON.stringify(newCart));
  };

  const addToCart = (product: Product, qty = 1) => {
    const newCart = [...cart];
    const existing = newCart.find((item) => item.id === product.id);

    const finalPrice = product.discountPercent
      ? Math.round(product.price * (1 - product.discountPercent / 100))
      : product.price;

    if (existing) {
      existing.qty += qty;
      existing.price = finalPrice;
    } else {
      newCart.push({
        id: product.id,
        slug: product.slug,
        qty,
        price: finalPrice,
        name: product.name,
        brand: product.brand,
        img: product.images[0].src,
      });
    }

    saveCart(newCart);
  };

  const updateQty = (id: string, delta: number) => {
    const newCart = cart
      .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
      .filter((item) => item.qty > 0);
    saveCart(newCart);
  };

  const removeFromCart = (id: string) => {
    const newCart = cart.filter((item) => item.id !== id);
    saveCart(newCart);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const cartCount = isMounted ? cart.reduce((total, item) => total + item.qty, 0) : 0;
  const subtotal = isMounted ? cart.reduce((total, item) => total + item.price * item.qty, 0) : 0;

  return (
    <CartContext.Provider
      value={{
        cart: isMounted ? cart : [],
        isCartOpen,
        setCartOpen,
        checkoutOpen,
        setCheckoutOpen,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        cartCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
