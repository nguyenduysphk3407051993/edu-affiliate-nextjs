import Image from 'next/image';

type ProductCardProps = {
  title: string;
  description: string;
  image: string;
  affiliateUrl: string;
};

export function ProductCard({ title, description, image, affiliateUrl }: ProductCardProps) {
  return (
    <article className="card">
      <Image src={image} alt={title} width={1200} height={800} style={{ width: '100%', height: 220, objectFit: 'cover' }} />
      <div className="card-body">
        <span className="badge">Shopee Affiliate</span>
        <h3>{title}</h3>
        <p style={{ marginBottom: 16 }}>{description}</p>
        <a className="btn btn-primary" href={affiliateUrl} target="_blank" rel="noreferrer noopener">
          Xem trên Shopee
        </a>
      </div>
    </article>
  );
}
