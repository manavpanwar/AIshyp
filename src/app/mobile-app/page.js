import Link from "next/link";
import AppIntegrationSection, { PLAY_STORE_URL } from "@/components/franchise/AppIntegrationSection";
import { getBreadcrumbSchema, SITE_NAME, SITE_URL } from "@/lib/seo";

export default function MobileAppPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Integrations", item: "/integration" },
    { name: "Android Mobile App", item: "/mobile-app" },
  ]);

  const mobileAppSchema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "AI Shyp Logistics App",
    operatingSystem: "ANDROID",
    applicationCategory: "BusinessApplication",
    downloadUrl: PLAY_STORE_URL,
    url: `${SITE_URL}/mobile-app`,
    softwareVersion: "Latest",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <main className="w-full bg-white text-slate-900 font-sans selection:bg-[#D8331F] selection:text-white pt-24 lg:pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(mobileAppSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 font-medium">
          <ol className="flex items-center justify-center gap-2">
            <li>
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/courier-franchise-solutions" className="hover:text-slate-900 transition-colors">
                Franchise Solutions
              </Link>
            </li>
            <li>/</li>
            <li className="text-[#D8331F] font-bold">Android Mobile App</li>
          </ol>
        </nav>
      </div>

      <AppIntegrationSection />
    </main>
  );
}

