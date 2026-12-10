import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Logistics SaaS Features & Architecture | White-Label Portal [14+ Courier APIs]",
  description:
    "Explore 10 core AI Shyp logistics modules: white-label portal, AI courier allocation, custom rate cards, WhatsApp NDR automation, and T+1 COD remittance.",
  path: "/features",
  images: ["/aishiplogo.png"],
});

export default function FeaturesLayout({ children }) {
  return children;
}
