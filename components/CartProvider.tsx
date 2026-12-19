'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Item = { _id: string; name: string; price: number; image: string; quantity: number };
type Cart = {
  items: Item[]; add: (p: Omit<Item, 'quantity'>) => void; remove: (id: string) => void;
  setQty: (id: string, q: number) => void; clear: () => void; count: number;
  isOpen: boolean; open: () => void; close: () => void; toggle: () => void;
};
const C = createContext<Cart | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem('mbc-cart') || '[]')); } catch { setItems([]); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem('mbc-cart', JSON.stringify(items)); }, [items, ready]);
  const value = useMemo<Cart>(() => ({
    items,
    add: (p) => { setItems(old => old.some(x => x._id === p._id) ? old.map(x => x._id === p._id ? { ...x, quantity: x.quantity + 1 } : x) : [...old, { ...p, quantity: 1 }]); setIsOpen(true); },
    remove: (id) => setItems(old => old.filter(x => x._id !== id)),
    setQty: (id, q) => setItems(old => q <= 0 ? old.filter(x => x._id !== id) : old.map(x => x._id === id ? { ...x, quantity: Math.min(20, q) } : x)),
    clear: () => setItems([]), count: items.reduce((n, x) => n + x.quantity, 0),
    isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false), toggle: () => setIsOpen(v => !v),
  }), [items, isOpen]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export function useCart() { const c = useContext(C); if (!c) throw new Error('CartProvider missing'); return c; }
