export default function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return [
    { url: `${siteUrl}/`, changefreq: 'weekly', priority: 1.0 },
    { url: `${siteUrl}/products`, changefreq: 'daily', priority: 0.9 },
    { url: `${siteUrl}/cart`, changefreq: 'weekly', priority: 0.6 },
    { url: `${siteUrl}/checkout`, changefreq: 'weekly', priority: 0.6 },
    { url: `${siteUrl}/login`, changefreq: 'monthly', priority: 0.3 },
    { url: `${siteUrl}/register`, changefreq: 'monthly', priority: 0.3 }
  ];
}
