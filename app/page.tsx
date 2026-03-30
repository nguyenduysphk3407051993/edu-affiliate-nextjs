import Link from 'next/link';
import { siteConfig } from '../data/site';
import { posts } from '../data/posts';
import { products } from '../data/products';
import { PostCard } from '../components/PostCard';
import { ProductCard } from '../components/ProductCard';

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <div className="hero-box">
            <h1>{siteConfig.heroTitle}</h1>
            <p>{siteConfig.heroDescription}</p>
            <div className="actions">
              <Link href="/blog" className="btn btn-primary">{siteConfig.ctaPrimary}</Link>
              <Link href="/san-pham" className="btn btn-secondary">{siteConfig.ctaSecondary}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Bài viết nổi bật</h2>
          <div className="grid grid-3">
            {posts.map((post) => (
              <PostCard key={post.slug} title={post.title} excerpt={post.excerpt} category={post.category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Sản phẩm học tập gợi ý</h2>
          <div className="grid grid-3">
            {products.map((product) => (
              <ProductCard
                key={product.slug}
                title={product.title}
                description={product.description}
                image={product.image}
                affiliateUrl={product.affiliateUrl}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
