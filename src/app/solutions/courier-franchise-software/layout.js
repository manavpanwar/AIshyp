import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Courier Franchise Software & Logistics OS in India | AI Shyp",
  description:
    "Empower your courier franchise with white-label logistics software, 14+ courier APIs, sub-agent wallets, cash controls, and NDR automation.",
  path: "/solutions/courier-franchise-software",
  images: ["/Franchise.png"],
});

export default function CourierFranchiseSoftwareLayout({ children }) {
  return children;
}
