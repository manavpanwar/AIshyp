import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "AI Shyp Android App on Google Play | Docket Scanner & Pickup App",
  description:
    "Download the official AI Shyp Logistics App (com.tenantlogistics.app) on Google Play Store. Turn any Android phone into a sub-second docket barcode scanner, manage field pickups, and sync real time with your franchise dashboard.",
  path: "/mobile-app",
  images: ["/Franchise.png"],
});

export default function MobileAppLayout({ children }) {
  return children;
}

