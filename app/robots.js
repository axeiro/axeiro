export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/"],
    },
    sitemap: "https://axeiro.com/sitemap.xml",
    host: "https://axeiro.com",
  };
}