'use client';

import { useCartStore } from '@/store/cart';
import { formatRupeesFromPaise } from '@/lib/utils';

export default function CartPage() {
  const { items, updateQty, remove, initFromStorage } = useCartStore();
  if (typeof window !== 'undefined') initFromStorage();

  const totalPaise = items.reduce((sum, i) => sum + i.pricePaise * i.quantity, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Your Cart</h1>
      {items.length === 0 && <div className="text-slate-500">Your cart is empty.</div>}
      {items.length > 0 && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.map(i => (
              <div key={i.productId} className="card p-4 flex gap-4 items-center">
                <img src={i.image} alt={i.title} className="w-20 h-20 object-cover rounded-lg" />
                <div className="flex-1">
                  <div className="font-medium">{i.title}</div>
                  <div className="text-sm text-slate-600">{formatRupeesFromPaise(i.pricePaise)}</div>
                </div>
                <input
                  type="number"
                  min={1}
                  className="w-20 border border-slate-300 rounded-lg px-2 py-1"
                  value={i.quantity}
                  onChange={(e) => updateQty(i.productId, Math.max(1, parseInt(e.target.value || '1')))}
                />
                <button className="btn btn-outline" onClick={() => remove(i.productId)}>Remove</button>
              </div>
            ))}
          </div>
          <aside className="card p-4 space-y-2 h-fit">
            <div className="font-semibold">Summary</div>
            <div className="flex justify-between">
              <span>Total</span>
              <span className="font-semibold">{formatRupeesFromPaise(totalPaise)}</span>
            </div>
            <a href="/checkout" className="btn btn-primary w-full mt-2">Checkout (COD)</a>
          </aside>
        </div>
      )}
    </div>
  );
}
