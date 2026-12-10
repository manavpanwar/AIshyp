import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "White-Label Branding & Marketing Suite for Courier Partners | AI Shyp",
  description:
    "Build a Tier-1 courier brand on your custom domain with live tracking ad banners, branded WhatsApp alerts, custom packaging kits, and merchant pitch decks.",
  path: "/white-label-branding",
  images: ["/brand/banner.png"],
});

export default function WhiteLabelBrandingLayout({ children }) {
  return children;
}

