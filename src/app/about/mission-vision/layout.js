import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Mission & Vision | Independent Logistics Tech",
  description:
    "Explore AI Shyp's mission and vision to empower courier franchises and shipping brands with white-label technology and 14+ direct carrier APIs.",
  path: "/about/mission-vision",
  images: ["/og-banner.png"],
});

export default function MissionVisionLayout({ children }) {
  return children;
}
