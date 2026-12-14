import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "WhatsApp NDR & RTO Reduction Software",
  description:
    "Cut e-commerce Return-To-Origin (RTO) orders by up to 35% using automated interactive WhatsApp NDR workflows and live courier webhooks.",
  path: "/solutions/rto-ndr-automation",
  images: ["/reduceRto.png"],
});

export default function RtoNdrAutomationLayout({ children }) {
  return children;
}
