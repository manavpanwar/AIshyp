import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms, Conditions & Mobile App EULA",
  description:
    "Review Terms and Conditions for the AI Shyp multi-tenant logistics aggregator platform, 14+ carrier APIs, prepaid wallets, and mobile app EULA.",
  path: "/terms-and-conditions",
  images: ["/og-banner.png"],
});

export default function TermsAndConditionsLayout({ children }) {
  return children;
}
