import Link from 'next/link';
import { siteConfig } from '../data/site';

export function Header() {
  return (
    <header className="header">
      <div className="container nav">
        <Link href="/" className="logo">
          {siteConfig.name}
        </Link>
        <nav className="menu">
          <Link href="/">Trang chủ</Link>
          <Link href="/blog">Bài viết</Link>
          <Link href="/san-pham">Sản phẩm</Link>
          <Link href="/gioi-thieu">Giới thiệu</Link>
        </nav>
      </div>
    </header>
  );
}
