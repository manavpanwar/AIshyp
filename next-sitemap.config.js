/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://aishyp.com",
  generateRobotsTxt: true,
  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,
  exclude: [
    "/api/*",
    "/blog/create",
    "/app-integration",
    "/privacy",
    "/terms",
    "/refund",
    "/culture-at-aishyp",
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
};
