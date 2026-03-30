import { products } from '../../data/products';
import { ProductCard } from '../../components/ProductCard';

export default function ProductsPage() {
  return (
    <main className="container">
      <div className="page-head">
        <h1>Gợi ý sản phẩm học tập</h1>
        <p>Những sản phẩm học đường hữu ích được chọn lọc để gắn link Shopee Affiliate một cách tự nhiên và dễ theo dõi.</p>
      </div>
      <section className="section">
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
      </section>
    </main>
  );
}
