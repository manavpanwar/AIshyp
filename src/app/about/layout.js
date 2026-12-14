import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us | White-Label Logistics OS",
  description:
    "Learn how AI Shyp empowers logistics brands and courier franchises in India with 14+ courier APIs and 100% white-label shipping software.",
  path: "/about",
  images: ["/og-banner.png"],
});

export default function AboutLayout({ children }) {
  return children;
}
