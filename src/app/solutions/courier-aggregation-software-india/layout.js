import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Courier Aggregation Software India",
  description:
    "Unify 14+ courier REST APIs including Delhivery, BlueDart, and DTDC into a single branded portal with smart allocation, WhatsApp NDR, and COD remittance.",
  path: "/solutions/courier-aggregation-software-india",
  images: ["/og-banner.png"],
});

export default function CourierAggregationSoftwareIndiaLayout({ children }) {
  return children;
}

