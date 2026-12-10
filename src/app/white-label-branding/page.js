import Brandingpromotionpage from "@/components/landing/Brandingpromotionpage";
import { getBreadcrumbSchema, getLogisticsServiceSchema } from "@/lib/seo";

export default function WhiteLabelBrandingPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "White-Label Branding", item: "/white-label-branding" },
  ]);
  const serviceSchema = getLogisticsServiceSchema();

  return (
    <main className="w-full bg-[#FAFAFC] text-slate-900 font-sans selection:bg-[#D8331F] selection:text-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Brandingpromotionpage />
    </main>
  );
}

