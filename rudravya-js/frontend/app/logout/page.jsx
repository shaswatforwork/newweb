'use client';

import { useAuthStore } from '@/store/auth';
import { useEffect } from 'react';

export default function LogoutPage() {
  const { clear } = useAuthStore();
  useEffect(() => {
    clear();
    window.location.href = '/';
  }, [clear]);
  return <div>Logging out…</div>;
}
