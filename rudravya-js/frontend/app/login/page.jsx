'use client';

import { useAuthStore } from '@/store/auth';
import { apiFetch } from '@/lib/api';
import { useState } from 'react';

export default function LoginPage() {
  const { setAuth } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      setAuth(res.token, res.user);
      window.location.href = '/products';
    } catch (e) {
      alert(e.message || 'Login failed');
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md mx-auto card p-6 space-y-3">
      <h1 className="text-xl font-semibold">Login</h1>
      <input className="w-full border border-slate-300 rounded-xl px-3 py-2" placeholder="Email"
        type="email" value={email} onChange={e => setEmail(e.target.value)} />
      <input className="w-full border border-slate-300 rounded-xl px-3 py-2" placeholder="Password"
        type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="btn btn-primary w-full">Login</button>
    </form>
  );
}
