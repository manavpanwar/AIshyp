import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact AI Shyp Platform Engineering & Onboarding Squad",
  description:
    "Contact AI Shyp logistics specialists to deploy your custom domain white-label shipping aggregator portal in under 24 hours via phone or email.",
  path: "/contact",
  images: ["/aishiplogo.png"],
});

export default function ContactLayout({ children }) {
  return children;
}
