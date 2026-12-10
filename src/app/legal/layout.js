import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Legal, Trust & Policies | AI Shyp Logistics OS & Mobile App",
  description:
    "Read legal policies for the AI Shyp multi-carrier shipping SaaS, APIs, and mobile app, including Privacy Policy, Terms, and Refund Policy.",
  path: "/legal",
  images: ["/AIship1.png"],
});

export default function LegalLayout({ children }) {
  return children;
}
