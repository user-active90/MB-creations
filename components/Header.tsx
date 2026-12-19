'use client';
import Link from 'next/link';
import { useCart } from './CartProvider';
export default function Header() {
  const { count, toggle } = useCart();
  return <header className="container nav">
    <Link className="brand" href="/">MB<span>CREATIONS</span></Link>
    <nav className="navlinks"><Link href="/">Home</Link><Link href="/products">Shop</Link><Link href="/products?category=Face%20Wash">Cleansers</Link><Link href="/products?category=Serum">Serums</Link><Link href="/products?category=Sunscreen">Sun care</Link></nav>
    <div className="nav-actions"><Link className="account-link" href="/admin/login">Account</Link><button className="cart-toggle" onClick={toggle} aria-label={`Open shopping bag, ${count} items`}>Bag <span>{count}</span></button></div>
  </header>;
}
