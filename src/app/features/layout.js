import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Platform Features & 14+ Courier APIs",
  description:
    "Explore 10 core AI Shyp logistics modules: white-label portal, AI courier allocation, custom rate cards, WhatsApp NDR automation, and T+1 COD remittance.",
  path: "/features",
  images: ["/og-banner.png"],
});

export default function FeaturesLayout({ children }) {
  return children;
}
