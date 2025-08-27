'use client';

import { useAuthStore } from '@/store/auth';
import { useCartStore } from '@/store/cart';
import { apiFetch } from '@/lib/api';
import { authHeader } from '@/lib/auth';
import { formatRupeesFromPaise } from '@/lib/utils';
import { useState } from 'react';

export default function CheckoutPage() {
  const { user, token, initFromStorage: authInit } = useAuthStore();
  const { items, clear, initFromStorage: cartInit } = useCartStore();
  const [placing, setPlacing] = useState(false);

  if (typeof window !== 'undefined') {
    authInit();
    cartInit();
  }

  const totalPaise = items.reduce((sum, i) => sum + i.pricePaise * i.quantity, 0);

  async function placeOrder() {
    if (!user) return alert('Please login first.');
    if (items.length === 0) return alert('Cart empty.');

    setPlacing(true);
    try {
      const body = { items: items.map(i => ({ productId: i.productId, quantity: i.quantity })) };
      const res = await apiFetch('/orders', {
        method: 'POST',
        headers: { ...authHeader(token) },
        body: JSON.stringify(body)
      });
      clear();
      alert(`Order placed! Order #${res.order.id} (COD)`);
      window.location.href = '/products';
    } catch (e) {
      alert(e.message || 'Failed');
    } finally {
      setPlacing(false);
    }
  }

  if (!user) {
    return (
      <div>
        <h1 className="text-2xl font-semibold">Checkout</h1>
        <p className="mt-2">Please <a href="/login" className="underline">login</a> to continue.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Checkout (Cash on Delivery)</h1>
      <div>Total: <span className="font-semibold">{formatRupeesFromPaise(totalPaise)}</span></div>
      <button className="btn btn-primary" onClick={placeOrder} disabled={placing}>
        {placing ? 'Placing…' : 'Place Order'}
      </button>
    </div>
  );
}
