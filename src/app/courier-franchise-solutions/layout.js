import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Smart Digital Solutions for Courier Franchise Partners | AI Shyp",
  description:
    "Manage courier franchise operations with AI Shyp web software: instant booking, custom rate cards, digital e-receipts, and live multi-carrier tracking.",
  path: "/courier-franchise-solutions",
  images: ["/Franchise.png"],
});

export default function CourierFranchiseSolutionsLayout({ children }) {
  return children;
}
