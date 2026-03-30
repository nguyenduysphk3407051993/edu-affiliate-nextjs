type PostCardProps = {
  title: string;
  excerpt: string;
  category: string;
};

export function PostCard({ title, excerpt, category }: PostCardProps) {
  return (
    <article className="card">
      <div className="card-body">
        <span className="badge">{category}</span>
        <h3>{title}</h3>
        <p>{excerpt}</p>
      </div>
    </article>
  );
}
