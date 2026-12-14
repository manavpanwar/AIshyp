import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Legal, Trust & Compliance Policies",
  description:
    "Read legal policies for the AI Shyp multi-carrier shipping SaaS, APIs, and mobile app, including Privacy Policy and Terms & Conditions.",
  path: "/legal",
  images: ["/og-banner.png"],
});

export default function LegalLayout({ children }) {
  return children;
}
