import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "White-Label Branding & Marketing Suite for Courier Partners | AI Shyp",
  description:
    "Build a Tier-1 courier brand on your custom domain. Access custom packaging blueprints, fleet vinyl wraps, branded live tracking portals, WhatsApp alerts, merchant sales decks, and franchise partner video playbooks.",
  path: "/white-label-branding",
  images: ["/brand/banner.png"],
});

export default function WhiteLabelBrandingLayout({ children }) {
  return children;
}

