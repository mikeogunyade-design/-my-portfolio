export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(process.env.NEXT_PUBLIC_SITE_URL
      ? { sitemap: process.env.NEXT_PUBLIC_SITE_URL + "/sitemap.xml" }
      : {}),
  };
}
