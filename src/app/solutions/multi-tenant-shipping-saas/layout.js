import { buildPageMetadata } from "../../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Multi-Tenant Shipping SaaS Platform",
  description:
    "Scale your logistics network with multi-tenant sub-account management, isolated merchant wallets, RBAC, and dynamic carrier rate markups on your custom domain.",
  path: "/solutions/multi-tenant-shipping-saas",
  images: ["/og-banner.png"],
});

export default function MultiTenantShippingSaaSLayout({ children }) {
  return children;
}

