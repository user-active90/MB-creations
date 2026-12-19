'use client';
import Link from 'next/link';
import { useCart } from './CartProvider';
export default function CartDrawer() {
  const { items, isOpen, close, remove, setQty } = useCart();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (!isOpen) return null;
  return <div className="cart-overlay" onClick={close} role="presentation">
    <aside className="cart-drawer" onClick={e => e.stopPropagation()} aria-label="Shopping cart" aria-modal="true" role="dialog">
      <div className="cart-drawer-head"><div><span className="eyebrow">MBCREATIONS</span><h2>Your shopping bag ({items.reduce((n, i) => n + i.quantity, 0)})</h2></div><button className="cart-close" onClick={close} aria-label="Close cart">×</button></div>
      {!items.length ? <div className="cart-empty"><div className="cart-empty-icon">♡</div><h3>Your bag is waiting</h3><p className="muted">Add a skincare favourite to get started.</p><Link className="btn" href="/products" onClick={close}>Explore products</Link></div> : <>
        <div className="cart-drawer-items">{items.map(item => <div className="cart-drawer-item" key={item._id}>
          <img src={item.image} alt={item.name}/><div className="cart-drawer-item-info"><Link href={`/products`} onClick={close}>{item.name}</Link><b>Rs. {item.price.toLocaleString('en-PK')}</b>
            <div className="qty-control"><button onClick={() => setQty(item._id, item.quantity - 1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => setQty(item._id, item.quantity + 1)} aria-label="Increase quantity">+</button><button className="remove-item" onClick={() => remove(item._id)}>Remove</button></div>
          </div>
        </div>)}</div>
        <div className="cart-drawer-footer"><div className="cart-subtotal"><span>Subtotal</span><strong>Rs. {total.toLocaleString('en-PK')}</strong></div><p className="muted">Shipping and final order confirmation are calculated at checkout.</p><Link className="btn cart-checkout" href="/cart" onClick={close}>Go to checkout</Link><button className="continue-shopping" onClick={close}>Continue shopping</button></div>
      </>}
    </aside>
  </div>;
}
