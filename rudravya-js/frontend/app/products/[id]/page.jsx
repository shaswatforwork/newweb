'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { useCartStore } from '@/store/cart';
import { formatRupeesFromPaise } from '@/lib/utils';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id;
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const add = useCartStore(s => s.add);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    apiFetch(`/products/${id}`)
      .then(setP)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading…</div>;
  if (!p) return <div>Not found.</div>;

  const img = p.images?.[0] || 'https://via.placeholder.com/800x600?text=Product';

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <img src={img} alt={p.title} className="w-full h-80 object-cover rounded-2xl card" />
      <div>
        <div className="text-sm text-slate-500">{p.category} • SKU: {p.sku}</div>
        <h1 className="text-3xl font-bold mt-1">{p.title}</h1>
        <div className="mt-2 text-xl font-semibold">{formatRupeesFromPaise(p.pricePaise)}</div>
        <p className="mt-4 text-slate-700">{p.description}</p>
        <div className="mt-6 flex gap-3">
          <button
            className="btn btn-primary"
            onClick={() => add({ productId: p.id, title: p.title, pricePaise: p.pricePaise, image: img }, 1)}
          >
            Add to Cart
          </button>
          <a href="/cart" className="btn btn-outline">Go to Cart</a>
        </div>
      </div>
    </div>
  );
}
