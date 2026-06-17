'use client';

import React from 'react';
import { useCart } from '@/lib/CartContext';
import CheckoutModal from './CheckoutModal';

export default function GlobalCheckoutWrapper() {
  const { checkoutOpen, setCheckoutOpen } = useCart();

  if (!checkoutOpen) return null;

  return <CheckoutModal onClose={() => setCheckoutOpen(false)} />;
}
