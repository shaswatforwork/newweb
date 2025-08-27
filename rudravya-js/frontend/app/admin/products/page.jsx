'use client';

import { useAuthStore } from '@/store/auth';
import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { authHeader } from '@/lib/auth';

export default function AdminProductsPage() {
  const { user, token, initFromStorage } = useAuthStore();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sku, setSku] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [priceRupees, setPriceRupees] = useState(0);
  const [stock, setStock] = useState(0);
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState(null);
  const [saving, setSaving] = useState(false);

  if (typeof window !== 'undefined') initFromStorage();

  useEffect(() => {
    if (!user) return;
    apiFetch('/products?limit=50&page=1').then((d) => setList(d.items)).finally(() => setLoading(false));
  }, [user]);

  if (!user?.isAdmin) return <div className="text-slate-600">Admin only. Please login as admin.</div>;

  async function uploadAll() {
    const urls = [];
    if (!files) return urls;
    for (const f of Array.from(files)) {
      const presign = await apiFetch(`/uploads/presign?filename=${encodeURIComponent(f.name)}&contentType=${encodeURIComponent(f.type || 'application/octet-stream')}`, {
        headers: { ...authHeader(token) }
      });
      await fetch(presign.uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': f.type || 'application/octet-stream' },
        body: f
      });
      urls.push(presign.publicUrl);
    }
    return urls;
  }

  async function createProduct(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const images = await uploadAll();
      const body = { sku, title, category, priceRupees: Number(priceRupees), stock: Number(stock), description, images };
      const p = await apiFetch('/products', {
        method: 'POST',
        headers: { ...authHeader(token) },
        body: JSON.stringify(body)
      });
      alert('Created product: ' + p.title);
      setList([p, ...list]);
      setSku(''); setTitle(''); setCategory(''); setPriceRupees(0); setStock(0); setDescription(''); document.getElementById('files').value = '';
    } catch (e) {
      alert(e.message || 'Failed');
    } finally {
      setSaving(false);
    }
  }

  async function removeProduct(id) {
    if (!confirm('Delete product?')) return;
    await apiFetch(`/products/${id}`, { method: 'DELETE', headers: { ...authHeader(token) } });
    setList(list.filter(x => x.id !== id));
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Admin — Products</h1>

      <form onSubmit={createProduct} className="card p-4 grid md:grid-cols-2 gap-3">
        <input className="border border-slate-300 rounded-xl px-3 py-2" placeholder="SKU" value={sku} onChange={e => setSku(e.target.value)} required />
        <input className="border border-slate-300 rounded-xl px-3 py-2" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
        <input className="border border-slate-300 rounded-xl px-3 py-2" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} required />
        <input className="border border-slate-300 rounded-xl px-3 py-2" placeholder="Price (₹)" type="number" value={priceRupees} onChange={e => setPriceRupees(parseInt(e.target.value || '0'))} required />
        <input className="border border-slate-300 rounded-xl px-3 py-2" placeholder="Stock" type="number" value={stock} onChange={e => setStock(parseInt(e.target.value || '0'))} required />
        <input id="files" className="border border-slate-300 rounded-xl px-3 py-2" type="file" multiple onChange={e => setFiles(e.target.files)} />
        <textarea className="md:col-span-2 border border-slate-300 rounded-xl px-3 py-2" placeholder="Description" rows="4" value={description} onChange={e => setDescription(e.target.value)} />
        <button className="btn btn-primary md:col-span-2" disabled={saving}>{saving ? 'Saving…' : 'Create Product'}</button>
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading && <div>Loading…</div>}
        {!loading && list.map(p => (
          <div key={p.id} className="card p-4">
            <img src={p.images?.[0] || 'https://via.placeholder.com/800x600'} className="w-full h-40 object-cover rounded-xl" alt={p.title} />
            <div className="mt-3">
              <div className="text-sm text-slate-500">{p.category} • {p.sku}</div>
              <div className="font-semibold">{p.title}</div>
            </div>
            <button className="btn btn-outline mt-3" onClick={() => removeProduct(p.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
