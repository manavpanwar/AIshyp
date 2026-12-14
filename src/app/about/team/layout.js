import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Leadership & Engineering Team",
  description:
    "Meet Mohit Panwar (Founder & CEO with 10+ years at DTDC) and the core engineering squad behind AI Shyp, India's white-label courier platform OS.",
  path: "/about/team",
  images: ["/og-banner.png"],
});

export default function TeamLayout({ children }) {
  return children;
}
