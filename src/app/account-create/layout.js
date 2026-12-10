import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Launch Your Branded White-Label Shipping Portal | AI Shyp",
  description:
    "Create your multi-tenant white-label shipping aggregator portal on your subdomain in minutes with 14+ courier APIs and 0% commission split.",
  path: "/account-create",
  images: ["/aishiplogo.png"],
});

export default function AccountCreateLayout({ children }) {
  return children;
}

