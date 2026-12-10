import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "AI Shyp vs Shiprocket: White-Label Shipping Software Comparison",
  description:
    "Compare AI Shyp white-label shipping software vs Shiprocket: 100% domain ownership, 0% revenue share, full margin retention, and direct APIs.",
  path: "/vs/shiprocket",
  images: ["/aishiplogo.png"],
});

export default function ShiprocketComparisonLayout({ children }) {
  return children;
}
