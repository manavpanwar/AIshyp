import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "14+ Courier Partner APIs & Shopify Integration [Delhivery, BlueDart, DTDC]",
  description:
    "Connect 14+ courier partner APIs including Delhivery, BlueDart, and DTDC plus 1-click Shopify storefront sync with automated AWB tracking.",
  path: "/integration",
  images: ["/shopify.jpeg"],
});

export default function IntegrationLayout({ children }) {
  return children;
}
