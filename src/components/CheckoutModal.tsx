'use client';

import React, { useState, useEffect } from 'react';
import { useCart, CartItem } from '@/lib/CartContext';
import { APPS_SCRIPT_URL } from '@/lib/products-data';
import { Check, AlertCircle, Loader2, X, CreditCard, Smartphone } from 'lucide-react';

type CheckoutState = 'idle' | 'loading' | 'success' | 'failure';

interface CheckoutModalProps {
  onClose: () => void;
}

export default function CheckoutModal({ onClose }: CheckoutModalProps) {
  const { cart, subtotal, clearCart } = useCart();
  const [state, setState] = useState<CheckoutState>('idle');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [area, setArea] = useState('Inside Dhaka');
  const [payment, setPayment] = useState('COD');
  const [txId, setTxId] = useState('');
  const [orderId, setOrderId] = useState('');
  const [wantAccount, setWantAccount] = useState(false);

  // Promo Code States
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discountPercent: number } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promosList, setPromosList] = useState<{ code: string; discountPercent: number; isActive: boolean }[]>([]);

  // Load promos on mount
  useEffect(() => {
    fetch('/api/data')
      .then((res) => res.json())
      .then((data) => {
        if (data.promos) {
          setPromosList(data.promos);
        }
      })
      .catch((err) => console.error('Failed to load promos:', err));
  }, []);

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    const found = promosList.find(
      (p) => p.code.toLowerCase() === promoCode.trim().toLowerCase() && p.isActive
    );
    if (found) {
      setAppliedPromo(found);
      setPromoError('');
    } else {
      setPromoError('Invalid or expired promo code.');
      setAppliedPromo(null);
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode('');
    setPromoError('');
  };

  const delivery = area === 'Outside Dhaka' ? 130 : 80;
  const promoDiscount = appliedPromo ? Math.round(subtotal * (appliedPromo.discountPercent / 100)) : 0;
  const total = subtotal - promoDiscount + delivery;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('loading');

    const orderLines = cart.map((item) => ({
      productId: item.id,
      productName: item.name,
      brand: item.brand,
      qty: item.qty,
      price: item.price,
    }));

    const payload = {
      name,
      phone,
      address,
      area,
      productId: orderLines[0] ? orderLines[0].productId : '',
      quantity: orderLines[0] ? orderLines[0].qty : 1,
      cart: orderLines.map((line) => ({
        productId: line.productId,
        qty: line.qty,
      })),
      subtotal,
      promoCode: appliedPromo ? appliedPromo.code : 'None',
      promoDiscount,
      deliveryFee: delivery,
      totalBill: total,
      paymentMethod: payment,
      txId: txId || 'Pending',
      timestamp: new Date().toISOString(),
    };

    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
      const id = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
      
      // Save order to LocalStorage for user profile order log tracking
      try {
        const savedOrders = localStorage.getItem('gln_order_history');
        const allOrders = savedOrders ? JSON.parse(savedOrders) : [];
        const newOrderRecord = {
          id: id,
          date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
          total: total,
          status: 'Processing',
          phone: phone,
          items: cart.map(item => ({ name: item.name, qty: item.qty, price: item.price }))
        };
        allOrders.unshift(newOrderRecord);
        localStorage.setItem('gln_order_history', JSON.stringify(allOrders));
      } catch (storageErr) {
        console.warn('Failed to save order to local storage:', storageErr);
      }

      setOrderId(id);
      clearCart();
      setState('success');
    } catch (err) {
      console.error(err);
      setState('failure');
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-[#1a3628]/60 backdrop-blur-sm z-[70] transition-opacity duration-300"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-5">
        <div className="bg-[#faf7f2] rounded-t-2xl sm:rounded-lg max-w-lg w-full max-h-[92vh] sm:max-h-[90vh] overflow-y-auto p-5 sm:p-6 md:p-10 relative shadow-2xl border border-[#c9a97a]/20">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#8a8a8a] hover:text-[#1a3628] p-1 rounded-full hover:bg-[#faf7f2]/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {state === 'idle' && (
            <>
              <h2 className="font-serif text-2xl font-light text-[#1a3628] mb-1">Secure Checkout</h2>
              <p className="text-[10px] tracking-widest uppercase text-[#8a8a8a] mb-6 md:mb-8">
                Complete your order
              </p>
              <form onSubmit={submit} className="space-y-4 md:space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                      Full Name
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nusrat Jahan"
                      className="w-full border border-[#e8ddd0] rounded-sm px-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] focus:ring-1 focus:ring-[#7a9c8e] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                      Phone
                    </label>
                    <input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full border border-[#e8ddd0] rounded-sm px-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] focus:ring-1 focus:ring-[#7a9c8e] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                    Delivery Address
                  </label>
                  <input
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House, Road, Area, District"
                    className="w-full border border-[#e8ddd0] rounded-sm px-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] focus:ring-1 focus:ring-[#7a9c8e] transition-colors"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                      Delivery Area
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full border border-[#e8ddd0] rounded-sm px-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none cursor-pointer focus:border-[#7a9c8e] transition-colors"
                    >
                      <option>Inside Dhaka</option>
                      <option>Outside Dhaka</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                      Payment Method
                    </label>
                    <select
                      value={payment}
                      onChange={(e) => setPayment(e.target.value)}
                      className="w-full border border-[#e8ddd0] rounded-sm px-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none cursor-pointer focus:border-[#7a9c8e] transition-colors"
                    >
                      <option value="COD">Cash on Delivery</option>
                      <option value="bKash">bKash</option>
                      <option value="Nagad">Nagad</option>
                    </select>
                  </div>
                </div>

                {payment !== 'COD' && (
                  <div className="bg-[#f2ede6] border border-[#e8ddd0] rounded p-4 md:p-5 text-sm">
                    <p className="font-semibold text-[#1a3628] mb-3 flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-[#c9a97a]" /> {payment} Payment Instructions
                    </p>
                    <ol className="text-[#5a5a5a] font-light space-y-2 list-decimal pl-4">
                      <li>
                        Open {payment} → tap <strong>Send Money</strong>
                      </li>
                      <li>
                        Send ৳{total} to: <strong>01700-000000</strong> (Personal)
                      </li>
                      <li>Enter your Transaction ID below</li>
                    </ol>
                    <div className="mt-4">
                      <label className="text-[10px] font-bold tracking-widest uppercase text-[#1a3628] block mb-2">
                        Transaction ID
                      </label>
                      <input
                        value={txId}
                        onChange={(e) => setTxId(e.target.value)}
                        placeholder="TRx93051..."
                        required
                        className="w-full border border-[#e8ddd0] rounded-sm px-4 py-3 text-sm font-light outline-none focus:border-[#7a9c8e] bg-white transition-colors"
                      />
                    </div>
                  </div>
                )}

                {/* Promo Code Input Section */}
                <div className="border border-[#e8ddd0] rounded p-4 bg-white space-y-3">
                  <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block">
                    Have a Promo Code?
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. GLOW15"
                      value={promoCode}
                      onChange={(e) => {
                        setPromoCode(e.target.value.toUpperCase());
                        setPromoError('');
                      }}
                      className="flex-1 border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-light text-[#1a3628] outline-none uppercase focus:border-[#c9a97a] bg-white"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="bg-[#1a3628] text-[#faf7f2] text-[10px] font-bold tracking-wider uppercase px-4 py-2 rounded-sm hover:bg-[#2c5545] transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && <p className="text-[10px] text-red-600 font-medium">{promoError}</p>}
                  {appliedPromo && (
                    <div className="flex justify-between items-center bg-green-50 text-green-800 text-[10px] font-bold px-2.5 py-1.5 rounded border border-green-200">
                      <span>Code Applied: {appliedPromo.code} ({appliedPromo.discountPercent}% OFF)</span>
                      <button
                        type="button"
                        onClick={handleRemovePromo}
                        className="text-red-600 hover:text-red-850 uppercase text-[9px] font-bold tracking-wider cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                {/* Order summary */}
                <div className="bg-white border border-[#e8ddd0] rounded p-4 md:p-5 text-sm space-y-2">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-[#5a5a5a] font-light">
                      <span>
                        {item.name} × {item.qty}
                      </span>
                      <span>৳{(item.price * item.qty).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-[#5a5a5a] font-light border-t border-[#e8ddd0] pt-2">
                    <span>Delivery ({area})</span>
                    <span>৳{delivery}</span>
                  </div>
                  {appliedPromo && (
                    <div className="flex justify-between text-green-700 font-semibold border-t border-[#e8ddd0] pt-2">
                      <span>Discount ({appliedPromo.code})</span>
                      <span>-৳{promoDiscount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-[#1a3628] text-base border-t border-[#e8ddd0] pt-2">
                    <span>Grand Total</span>
                    <span>৳{total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Optional account creation */}
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={wantAccount}
                    onChange={(e) => setWantAccount(e.target.checked)}
                    className="mt-1 accent-[#1a3628] w-4 h-4 cursor-pointer"
                  />
                  <span className="text-xs text-[#5a5a5a] font-light leading-relaxed">
                    Create a free GLN account to save your routine, track orders, and get early access
                    to new products
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-[#1a3628] text-[#faf7f2] text-xs font-bold tracking-[0.2em] uppercase py-4 rounded-sm hover:bg-[#2c5545] transition-colors focus:ring-2 focus:ring-[#c9a97a]"
                >
                  Confirm Order
                </button>
              </form>
            </>
          )}

          {state === 'loading' && (
            <div className="text-center py-16 md:py-20">
              <Loader2 className="w-12 h-12 text-[#c9a97a] animate-spin mx-auto mb-6" />
              <div className="font-serif text-xl text-[#1a3628] mb-2">Processing your order…</div>
              <p className="text-xs text-[#8a8a8a] font-light">Logging to our secure order pipeline</p>
            </div>
          )}

          {state === 'success' && (
            <div className="text-center py-8 md:py-10">
              <div className="w-16 h-16 bg-[#7a9c8e]/15 rounded-full flex items-center justify-center text-[#1a3628] mx-auto mb-6">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl font-light text-[#1a3628] mb-3">Order Confirmed!</h3>
              <p className="text-xs text-[#8a8a8a] font-light max-w-xs mx-auto mb-6">
                Logged to our ERP. Payment will be verified and dispatched within 24 hours.
              </p>
              <div className="inline-block border border-dashed border-[#c9a97a] font-serif text-xl text-[#1a3628] px-8 py-3 rounded mb-8">
                {orderId}
              </div>
              <button
                onClick={onClose}
                className="w-full bg-[#1a3628] text-[#faf7f2] text-xs font-bold tracking-[0.2em] uppercase py-4 rounded-sm hover:bg-[#2c5545] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          )}

          {state === 'failure' && (
            <div className="text-center py-8 md:py-10">
              <div className="w-16 h-16 bg-[#c9a97a]/15 rounded-full flex items-center justify-center text-[#c9a97a] mx-auto mb-6">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-light text-[#1a3628] mb-3">Connection Issue</h3>
              <p className="text-xs text-[#8a8a8a] font-light max-w-xs mx-auto mb-8">
                ERP sync failed. Place your order directly via WhatsApp — we&apos;ll process it instantly.
              </p>
              <a
                href={`https://wa.me/8801700000000?text=Hi%20Glow%20Like%20Nothing!`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[#25D366] text-white text-xs font-bold tracking-widest uppercase py-4 rounded-sm mb-3 hover:bg-[#1ebe5d] transition-colors text-center"
              >
                💬 Complete on WhatsApp
              </a>
              <button
                onClick={() => setState('idle')}
                className="w-full border border-[#e8ddd0] text-[#1a3628] text-xs font-bold tracking-widest uppercase py-4 rounded-sm hover:bg-[#faf7f2] transition-colors"
              >
                ← Go Back
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
