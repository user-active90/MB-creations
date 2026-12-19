import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/components/CartProvider';
export const metadata: Metadata = { title: 'MB Creations | Skincare, Naturally', description: 'Thoughtful skincare essentials for your everyday ritual.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><CartProvider><Header /><CartDrawer />{children}<footer className="footer"><div className="container"><div className="brand">MB CREATIONS</div><p className="muted" style={{color:'#c8c0b4'}}>Thoughtful skincare. Everyday confidence.</p><small>© {new Date().getFullYear()} MB Creations. All rights reserved.</small></div></footer></CartProvider></body></html>; }
