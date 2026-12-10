import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "White Label Shipping Software & Courier Aggregator SaaS | AI Shyp",
  description:
    "Deploy white-label shipping aggregator software on your domain in 5 mins with 14+ courier APIs, 100% margin spread, and automated WhatsApp NDR.",
  path: "/solutions/white-label-shipping-software",
  images: ["/aishiplogo.png"],
});

export default function WhiteLabelShippingSoftwareLayout({ children }) {
  return children;
}
