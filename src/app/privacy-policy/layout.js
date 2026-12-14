import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy & DPDP Data Protection",
  description:
    "Review the AI Shyp Privacy Policy covering data protection, mobile app camera/GPS permissions, 256-bit encryption, and DPDP Act compliance.",
  path: "/privacy-policy",
  images: ["/og-banner.png"],
});

export default function PrivacyPolicyLayout({ children }) {
  return children;
}
