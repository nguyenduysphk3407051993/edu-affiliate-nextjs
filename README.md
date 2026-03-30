# Edu Affiliate Next.js

Website giáo dục xây bằng Next.js, không dùng database, deploy bằng Docker, phù hợp để viết bài chia sẻ học tập và gắn link Shopee Affiliate.

## Tính năng
- Next.js App Router
- Dữ liệu local bằng TypeScript
- Trang chủ, blog, trang sản phẩm affiliate, trang giới thiệu
- Dockerfile + docker-compose để deploy nhanh

## Chạy local
```bash
npm install
npm run dev
```

## Build production
```bash
npm run build
npm run start
```

## Chạy bằng Docker
```bash
docker compose up --build -d
```

## Cấu trúc
- `app/`: các trang Next.js
- `components/`: component giao diện
- `data/`: dữ liệu local cho bài viết và sản phẩm

## Gợi ý mở rộng
- đổi dữ liệu local sang MDX
- thêm tracking click affiliate
- thêm trang chi tiết cho từng bài viết/sản phẩm
- tối ưu SEO nâng cao
