'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function SearchBar() {
  const params = useSearchParams();
  const q0 = params.get('q') || '';
  const [q, setQ] = useState(q0);
  const router = useRouter();

  useEffect(() => setQ(q0), [q0]);

  return (
    <div className="flex gap-2">
      <input
        className="w-full border border-slate-300 rounded-xl px-3 py-2"
        placeholder="Search Arduino, ESP32, sensors..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button
        onClick={() => router.push(`/products${q ? `?q=${encodeURIComponent(q)}` : ''}`)}
        className="btn btn-primary"
      >
        Search
      </button>
    </div>
  );
}
