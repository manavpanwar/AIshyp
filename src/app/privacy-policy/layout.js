import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | AI Shyp Logistics Platform & Mobile App",
  description:
    "Review the AI Shyp Privacy Policy covering data protection, mobile app camera/GPS permissions, 256-bit encryption, and DPDP Act compliance.",
  path: "/privacy-policy",
  images: ["/AIship1.png"],
});

export default function PrivacyPolicyLayout({ children }) {
  return children;
}
