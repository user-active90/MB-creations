'use client';
import Link from 'next/link';
import ProductActions from './ProductActions';
type Product = { _id: string; name: string; slug: string; description: string; price: number; category: string; image: string; stock: number; featured?: boolean };
export default function ProductCard({ product }: { product: Product }) {
  return <article className="shop-product-card">
    <Link href={`/products/${product.slug}`} className="shop-product-link">
      <div className="shop-product-image"><img src={product.image} alt={product.name}/>{product.featured && <span className="featured-label">MBC FAVOURITE</span>}</div>
      <div className="shop-product-info"><span className="product-category">{product.category}</span><h3>{product.name}</h3><p className="product-description">{product.description}</p><div className="product-price">Rs. {product.price.toLocaleString('en-PK')}</div></div>
    </Link>
    <div className="product-card-action"><ProductActions product={{ _id: String(product._id), name: product.name, price: product.price, image: product.image }} disabled={product.stock < 1}/></div>
  </article>;
}
