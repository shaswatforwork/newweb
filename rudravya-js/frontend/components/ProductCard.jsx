'use client';

import Link from 'next/link';
import { formatRupeesFromPaise } from '@/lib/utils';

export default function ProductCard({ product }) {
  const img = product.images?.[0] || 'https://via.placeholder.com/800x600?text=Product';
  return (
    <Link href={`/products/${product.id}`} className="card p-4 hover:shadow-md transition">
      <img src={img} alt={product.title} className="w-full h-40 object-cover rounded-xl" />
      <div className="mt-3">
        <div className="text-sm text-slate-500">{product.category}</div>
        <h3 className="font-semibold">{product.title}</h3>
        <div className="mt-1 font-medium">{formatRupeesFromPaise(product.pricePaise)}</div>
      </div>
    </Link>
  );
}
