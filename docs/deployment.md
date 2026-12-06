# Production Deployment & DevOps Strategy

## 1. Deployment Topology
- **Customer Storefront**: Built as optimized static assets via Vite, deployed to Cloudflare Pages, Vercel, or AWS S3 + CloudFront CDN.
- **Admin Dashboard**: Deployed as an authenticated, restricted single-page app.
- **Backend API**: Containerized with Docker, deployed on Node.js container environments (AWS ECS, Render, Railway, or DigitalOcean App Platform).
- **Database**: MongoDB Atlas in the Middle East region (AWS Bahrain / UAE) for minimal latency within Saudi Arabia.

## 2. Performance Optimizations
- **Edge Assets**: Images served in WebP/AVIF format via Cloudinary CDN transformations.
- **Bundle Splitting**: Dynamic `import()` for page routes in React Router.
- **Caching**: TanStack Query stale-while-revalidate client cache.
