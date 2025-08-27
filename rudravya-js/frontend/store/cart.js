'use client';

import { create } from 'zustand';

function persist(items) {
  if (typeof window !== 'undefined') localStorage.setItem('cart', JSON.stringify(items));
}

export const useCartStore = create((set, get) => ({
  items: [],
  add: (item, qty = 1) => {
    const items = [...get().items];
    const idx = items.findIndex(i => i.productId === item.productId);
    if (idx >= 0) items[idx].quantity += qty;
    else items.push({ ...item, quantity: qty });
    persist(items);
    set({ items });
  },
  remove: (productId) => {
    const items = get().items.filter(i => i.productId !== productId);
    persist(items);
    set({ items });
  },
  updateQty: (productId, quantity) => {
    const items = get().items.map(i => i.productId === productId ? { ...i, quantity } : i);
    persist(items);
    set({ items });
  },
  clear: () => { persist([]); set({ items: [] }); },
  initFromStorage: () => {
    if (typeof window === 'undefined') return;
    const s = localStorage.getItem('cart');
    set({ items: s ? JSON.parse(s) : [] });
  }
}));
