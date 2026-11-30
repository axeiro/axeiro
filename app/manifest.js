export default function manifest() {
  return {
    id: "/",

    name: "Axeiro — Technology, Products & Engineering Services",

    short_name: "Axeiro",

    description:
      "Axeiro is a technology and engineering company that builds proprietary products and provides end-to-end engineering services to businesses, including product development, cloud infrastructure, AI and automation, backend systems, real-time applications, dedicated engineering teams, technical consulting, and ongoing support.",

    start_url: "/",
    scope: "/",

    display: "standalone",
    orientation: "any",

    background_color: "#ffffff",
    theme_color: "#050914",

    lang: "en",
    dir: "ltr",

    categories: [
      "business",
      "productivity",
      "developer",
      "utilities",
    ],

    prefer_related_applications: false,

    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],

    shortcuts: [
      {
        name: "Engineering Services",
        short_name: "Engineering",
        description:
          "Explore our end-to-end technology and engineering services.",
        url: "/engineering",
      },
      {
        name: "Explore Products",
        short_name: "Products",
        description:
          "Discover Axeiro's proprietary technology products.",
        url: "/products",
      },
      {
        name: "About Axeiro",
        short_name: "About",
        description:
          "Learn about our company, vision, and engineering approach.",
        url: "/about",
      },
      {
        name: "Careers at Axeiro",
        short_name: "Careers",
        description:
          "Explore opportunities to build meaningful technology.",
        url: "/careers",
      },
      {
        name: "Contact Axeiro",
        short_name: "Contact",
        description:
          "Discuss your product, engineering, or business requirements.",
        url: "/contact",
      },
    ],
  };
}