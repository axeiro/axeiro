export default function sitemap() {
  const baseUrl = "https://axeiro.com";

  const routes = [
    // Main pages
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" },
    { path: "/engineering", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/careers", priority: 0.7, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },

    // Product pages
    { path: "/products/cloud", priority: 0.9, changeFrequency: "weekly" },
    { path: "/products/safety", priority: 0.9, changeFrequency: "weekly" },
    { path: "/products/electramart", priority: 0.8, changeFrequency: "weekly" },
    { path: "/products/algo", priority: 0.8, changeFrequency: "weekly" },
    { path: "/products/forge", priority: 0.8, changeFrequency: "weekly" },

    // Blog articles
    {
      path: "/blog/building-reliable-backend-systems",
      priority: 0.7,
      changeFrequency: "monthly",
    },
    {
      path: "/blog/cloud-infrastructure-for-growing-products",
      priority: 0.7,
      changeFrequency: "monthly",
    },
    {
      path: "/blog/edge-ai-and-real-world-safety",
      priority: 0.7,
      changeFrequency: "monthly",
    },
    {
      path: "/blog/designing-event-driven-systems",
      priority: 0.7,
      changeFrequency: "monthly",
    },
    {
      path: "/blog/practical-ai-automation",
      priority: 0.7,
      changeFrequency: "monthly",
    },

    // Legal pages
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" },
    { path: "/cookie-policy", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    changeFrequency,
    priority,
  }));
}