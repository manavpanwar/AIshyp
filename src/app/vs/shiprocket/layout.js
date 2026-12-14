import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Shiprocket Alternative | White-Label Shipping OS",
  description:
    "Compare AI Shyp white-label shipping software vs Shiprocket: 100% domain ownership, 0% revenue share, full margin retention, and direct APIs.",
  path: "/vs/shiprocket",
  images: ["/og-banner.png"],
});

export default function ShiprocketComparisonLayout({ children }) {
  return children;
}
