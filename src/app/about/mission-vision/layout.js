import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Mission & Vision | AI Shyp - Empowering Independent Logistics Businesses",
  description:
    "Explore AI Shyp's mission and vision to empower courier franchises and shipping brands with white-label technology and 14+ direct carrier APIs.",
  path: "/about/mission-vision",
  images: ["/AIship1.png"],
});

export default function MissionVisionLayout({ children }) {
  return children;
}
