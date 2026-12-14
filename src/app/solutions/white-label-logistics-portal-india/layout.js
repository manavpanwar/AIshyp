import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "White-Label Logistics Portal India",
  description:
    "Launch your white-label logistics portal on a custom domain in 5 minutes with 14+ direct courier APIs, WhatsApp NDR automation, and 0% commission split.",
  path: "/solutions/white-label-logistics-portal-india",
  images: ["/og-banner.png"],
});

export default function WhiteLabelLogisticsPortalIndiaLayout({ children }) {
  return children;
}

