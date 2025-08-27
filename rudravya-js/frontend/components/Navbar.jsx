'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/auth';
import { useCartStore } from '@/store/cart';

export default function Navbar() {
  const { user } = useAuthStore();
  const { items } = useCartStore();

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200">
      <nav className="container py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">RUDRAVYA</Link>
        <div className="flex items-center gap-4">
          <Link href="/products" className="hover:underline">Products</Link>
          {user?.isAdmin && <Link href="/admin/products" className="hover:underline">Admin</Link>}
          <Link href="/cart" className="hover:underline">Cart ({items.reduce((a, b) => a + b.quantity, 0)})</Link>
          {user ? (
            <>
              <span className="text-sm text-slate-600">Hi, {user.email}</span>
              <Link href="/logout" className="btn btn-outline">Logout</Link>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-outline">Login</Link>
              <Link href="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
