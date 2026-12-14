import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Culture, Values & Careers",
  description:
    "Explore life at AI Shyp: our high-ownership engineering culture, core values, team perks, and open career roles building India's white-label logistics OS.",
  path: "/culture",
  images: ["/og-banner.png"],
});

export default function CultureLayout({ children }) {
  return children;
}

