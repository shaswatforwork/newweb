'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import SearchBar from '@/components/SearchBar';

export default function ProductsPage() {
  const sp = useSearchParams();
  const q = sp.get('q') || '';
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiFetch(`/products?q=${encodeURIComponent(q)}&limit=12&page=1`)
      .then(setData)
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Products</h1>
        <SearchBar />
      </div>

      {loading && <div>Loading…</div>}
      {!loading && data && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
      {!loading && data && data.items.length === 0 && (
        <div className="text-slate-500">No products found.</div>
      )}
    </div>
  );
}
