import Link from "next/link";
import FAQ from "../../components/FAQ";
import { buildFaqSchema, faqItems } from "../../data/faq";
import { buildPageMetadata, getBreadcrumbSchema } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "FAQ - Shipping Aggregator, Courier Franchise, RTO, NDR",
  description:
    "Find answers on shipping aggregators, courier franchise setup, RTO reduction, WhatsApp NDR automation, e-commerce logistics, and T+1 COD payouts.",
  path: "/faq",
  images: ["/support.png"],
});

export default function FAQPage() {
  const faqSchema = buildFaqSchema(faqItems);
  const faqBreadcrumbSchema = getBreadcrumbSchema([
    { name: "Frequently Asked Questions", item: "/faq" },
  ]);

  return (
    <main className="bg-[#F4F6F9] text-slate-900 pt-32 pb-24 px-6 sm:px-12 lg:px-20 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqBreadcrumbSchema) }}
      />

      {/* Semantic AI Summary for Answer Engine Extraction */}
      <div className="sr-only" itemScope itemType="https://schema.org/FAQPage">
        <span itemProp="name">AIShyp Shipping &amp; Logistics Frequently Asked Questions</span>
        <span itemProp="description">
          Verified answers on how white-label shipping aggregator software works, courier franchise investment and margins, RTO reduction strategies, automated WhatsApp NDR recovery, multi-courier API integrations (Delhivery, BlueDart, DTDC), and T+1 COD remittances.
        </span>
      </div>

      <FAQ
        items={faqItems}
        asH1={true}
        subtitle="Search and explore full answers on shipping aggregator software, courier franchise operations, NDR automation, API integration, and delivery optimization."
        showSearch={true}
        showCategoryFilter={true}
        showCta={true}
        showExploreMore={false}
      />

      <section className="max-w-7xl mx-auto mt-16 pt-12 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-2 shadow-xs">
          <h2 className="font-sans font-extrabold text-xl text-slate-950">
            How Does White-Label Aggregator Onboarding Work?
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Point your{" "}
            <Link href="/white-label-branding" className="text-[#D8331F] font-semibold underline underline-offset-4">
              custom domain portal
            </Link>
            , activate{" "}
            <Link href="/integration" className="text-[#D8331F] font-semibold underline underline-offset-4">
              14+ direct courier partner APIs
            </Link>
            , set custom merchant rate cards, and launch{" "}
            <Link href="/courier-franchise-solutions" className="text-[#D8331F] font-semibold underline underline-offset-4">
              courier franchise operations
            </Link>{" "}
            with 0% commission split.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-2 shadow-xs">
          <h2 className="font-sans font-extrabold text-xl text-slate-950">
            Need a Custom Platform Walkthrough?
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Review our{" "}
            <Link href="/pricing" className="text-[#D8331F] font-semibold underline underline-offset-4">
              flat-fee SaaS pricing plans
            </Link>{" "}
            and{" "}
            <Link href="/solutions/rto-ndr-automation" className="text-[#D8331F] font-semibold underline underline-offset-4">
              WhatsApp NDR automation
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-[#D8331F] font-semibold underline underline-offset-4">
              book a live engineering walkthrough
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
