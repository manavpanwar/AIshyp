import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Android App on Google Play | Docket Scanner",
  description:
    "Download the AI Shyp Logistics App (com.tenantlogistics.app) on Google Play for camera barcode docket scanning, synced counter bookings, and field pickup.",
  path: "/mobile-app",
  images: ["/Franchise.png"],
});

export default function MobileAppLayout({ children }) {
  return children;
}

