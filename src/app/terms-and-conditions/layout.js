import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms and Conditions | AI Shyp Logistics Software & Mobile App EULA",
  description:
    "Review Terms and Conditions for the AI Shyp multi-tenant logistics aggregator platform, 14+ carrier APIs, prepaid wallets, and mobile app EULA.",
  path: "/terms-and-conditions",
  images: ["/AIship1.png"],
});

export default function TermsAndConditionsLayout({ children }) {
  return children;
}
