import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "White-Label Shipping SaaS Pricing (0% Split)",
  description:
    "Transparent white-label SaaS pricing: Starter ₹6,999/mo, Growth ₹11,999/mo, and Ultimate ₹19,999/mo with unlimited orders and 0% revenue share.",
  path: "/pricing",
  images: ["/og-banner.png"],
});

export default function PricingLayout({ children }) {
  return children;
}