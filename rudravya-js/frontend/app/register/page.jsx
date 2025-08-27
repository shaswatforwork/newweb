'use client';

import { useAuthStore } from '@/store/auth';
import { apiFetch } from '@/lib/api';
import { useState } from 'react';

export default function RegisterPage() {
  const { setAuth } = useAuthStore();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [adminCode, setAdminCode] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, name, password, adminCode: adminCode || undefined })
      });
      setAuth(res.token, res.user);
      alert(res.user.isAdmin ? 'Registered as Admin' : 'Registered successfully');
      window.location.href = '/products';
    } catch (e) {
      alert(e.message || 'Registration failed');
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md mx-auto card p-6 space-y-3">
      <h1 className="text-xl font-semibold">Register</h1>
      <input className="w-full border border-slate-300 rounded-xl px-3 py-2" placeholder="Name"
        value={name} onChange={e => setName(e.target.value)} />
      <input className="w-full border border-slate-300 rounded-xl px-3 py-2" placeholder="Email"
        type="email" value={email} onChange={e => setEmail(e.target.value)} />
      <input className="w-full border border-slate-300 rounded-xl px-3 py-2" placeholder="Password"
        type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <input className="w-full border border-slate-300 rounded-xl px-3 py-2" placeholder="Admin Code (optional)"
        value={adminCode} onChange={e => setAdminCode(e.target.value)} />
      <button className="btn btn-primary w-full">Create account</button>
    </form>
  );
}
