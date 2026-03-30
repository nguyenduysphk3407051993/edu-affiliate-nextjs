import { posts } from '../../data/posts';
import { PostCard } from '../../components/PostCard';

export default function BlogPage() {
  return (
    <main className="container">
      <div className="page-head">
        <h1>Bài viết giáo dục</h1>
        <p>Tổng hợp mẹo học tập, tài liệu và chia sẻ hữu ích dành cho học sinh, phụ huynh và giáo viên.</p>
      </div>
      <section className="section">
        <div className="grid grid-3">
          {posts.map((post) => (
            <PostCard key={post.slug} title={post.title} excerpt={post.excerpt} category={post.category} />
          ))}
        </div>
      </section>
    </main>
  );
}
