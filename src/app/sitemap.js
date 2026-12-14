import { SITE_URL, LAST_UPDATED_ISO } from "../lib/seo";
import { getUnifiedBlogs } from "../lib/blogs";
import { getAllSuccessStories } from "../data/successStories";
import { encyclopediaTopics } from "../data/encyclopedia";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const defaultModified = new Date(LAST_UPDATED_ISO);

  const staticRoutes = [
    { path: "/", changeFrequency: "daily", priority: 1.0 },
    { path: "/features", changeFrequency: "weekly", priority: 0.9 },
    { path: "/pricing", changeFrequency: "weekly", priority: 0.9 },
    { path: "/integration", changeFrequency: "weekly", priority: 0.9 },
    { path: "/account-create", changeFrequency: "weekly", priority: 0.9 },
    { path: "/white-label-branding", changeFrequency: "weekly", priority: 0.9 },
    { path: "/courier-franchise-solutions", changeFrequency: "weekly", priority: 0.9 },
    { path: "/mobile-app", changeFrequency: "weekly", priority: 0.85 },
    { path: "/success-stories", changeFrequency: "weekly", priority: 0.85 },
    { path: "/blog", changeFrequency: "daily", priority: 0.85 },
    { path: "/encyclopedia", changeFrequency: "weekly", priority: 0.8 },
    { path: "/faq", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/about/mission-vision", changeFrequency: "monthly", priority: 0.75 },
    { path: "/about/team", changeFrequency: "monthly", priority: 0.75 },
    { path: "/culture", changeFrequency: "monthly", priority: 0.75 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/solutions/white-label-logistics-portal-india", changeFrequency: "weekly", priority: 0.95 },
    { path: "/solutions/courier-aggregation-software-india", changeFrequency: "weekly", priority: 0.95 },
    { path: "/solutions/multi-tenant-shipping-saas", changeFrequency: "weekly", priority: 0.95 },
    { path: "/solutions/white-label-shipping-software", changeFrequency: "weekly", priority: 0.9 },
    { path: "/solutions/courier-franchise-software", changeFrequency: "weekly", priority: 0.9 },
    { path: "/solutions/rto-ndr-automation", changeFrequency: "weekly", priority: 0.9 },
    { path: "/vs/shiprocket", changeFrequency: "weekly", priority: 0.9 },
    { path: "/privacy-policy", changeFrequency: "monthly", priority: 0.5 },
    { path: "/terms-and-conditions", changeFrequency: "monthly", priority: 0.5 },
  ].map((route) => ({
    url: route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified: defaultModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const storyRoutes = getAllSuccessStories().map((story) => ({
    url: `${SITE_URL}/success-stories/${story.slug}`,
    lastModified: defaultModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogs = await getUnifiedBlogs();
  const blogRoutes = blogs.map((blog) => ({
    url: `${SITE_URL}/blog/${blog.slug}`,
    lastModified: blog.publishedDate ? new Date(blog.publishedDate) : defaultModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const encyclopediaRoutes = encyclopediaTopics.map((topic) => ({
    url: `${SITE_URL}/encyclopedia/${topic.slug}`,
    lastModified: defaultModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...storyRoutes, ...blogRoutes, ...encyclopediaRoutes];
}

