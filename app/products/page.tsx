import Link from 'next/link';
import { dbConnect } from '@/lib/db';
import Product from '@/models/Product';
import ProductCard from '@/components/ProductCard';
export const dynamic = 'force-dynamic';
const categories = ['All skincare', 'Face Wash', 'Serum', 'Moisturizer', 'Sunscreen', 'Toner', 'Face Mask', 'Eye & Lip Care', 'Body Care'];
export default async function Products({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const params = await searchParams;
  const selected = params.category || 'All skincare';
  let products: any[] = [];
  try {
    await dbConnect();
    const filter: any = {};
    if (params.q) filter.name = { $regex: params.q, $options: 'i' };
    if (selected !== 'All skincare') filter.category = selected;
    products = await Product.find(filter).sort({ featured: -1, name: 1 }).lean();
  } catch (error) { console.error('Could not load product catalogue', error); }
  return <main className="container products-page">
    <section className="products-hero"><span className="eyebrow">THE MBCREATIONS SKINCARE EDIT</span><h1>Care that feels like you.</h1><p>Thoughtful everyday essentials for your personal skincare ritual.</p></section>
    <section className="shop-section"><div className="shop-heading"><div><span className="eyebrow">FIND YOUR FAVOURITES</span><h2>Shop the collection</h2><p className="muted">{products.length} products in this collection</p></div></div>
      <form className="product-search"><input type="search" name="q" placeholder="Search face wash, serum, moisturizer..." defaultValue={params.q}/>{selected !== 'All skincare' && <input type="hidden" name="category" value={selected}/>}<button className="btn" type="submit">Search</button></form>
      <div className="category-list">{categories.map(category => <Link key={category} href={category === 'All skincare' ? '/products' : `/products?category=${encodeURIComponent(category)}`} className={`category-btn ${selected === category ? 'active' : ''}`}>{category}</Link>)}</div>
      {products.length ? <div className="products-grid">{products.map((product: any) => <ProductCard key={String(product._id)} product={{...product, _id: String(product._id)}}/>)}</div> : <div className="empty-products"><h3>No products found</h3><p>Try another search or choose a different category.</p><Link className="btn" href="/products">View all products</Link></div>}
    </section>
  </main>;
}
