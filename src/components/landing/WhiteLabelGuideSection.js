import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers, ShieldCheck, Truck, Zap } from "lucide-react";

const GUIDE_BLOCKS = [
  {
    id: "how-it-works",
    badge: "MULTI-TENANT ARCHITECTURE",
    icon: Layers,
    question: "How Does AI Shyp Work for Courier Aggregators and Logistics Franchises?",
    paragraphs: [
      "AI Shyp separates logistics ownership from software maintenance by giving every partner an isolated, cloud-hosted multi-tenant workspace under their own brand domain. As the master tenant administrator, you connect either your direct courier API credentials (BYOK) or activate pre-integrated national and regional carriers, configure tiered merchant rate cards per weight slab and zone, and accept automated prepaid wallet recharges via UPI or NEFT. Explore our dedicated ",
      <>
        {" "}solution for{" "}
        <Link href="/courier-franchise-solutions" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          courier franchise networks
        </Link>{" "}
        and field runners using the{" "}
        <Link href="/mobile-app" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          AI Shyp Android courier app
        </Link>.
      </>,
      "For example, if your negotiated Delhivery Surface 500g slab cost is ₹54 and you assign a ₹70 merchant rate card, every manifest booked by your sellers automatically deducts ₹70 from their wallet while preserving 100% of the ₹16 gross margin spread inside your ledger. Sub-agents, city franchise counters, and enterprise B2C sellers each receive scoped logins with GST invoice automation, thermal 4x6 batch label printing, and live pickup manifest tracking."
    ],
    points: [
      "100% gross margin spread retained with 0% commission per AWB",
      "Automated prepaid merchant wallet deductions eliminate credit defaults",
      "Branch, hub, and sub-franchise commission hierarchy out of the box"
    ]
  },
  {
    id: "launch-in-5-minutes",
    badge: "RAPID WHITE-LABEL DEPLOYMENT",
    icon: Zap,
    question: "How to Launch Your Branded Shipping Portal in 5 Minutes?",
    paragraphs: [
      "Deploying a custom-branded courier portal with AI Shyp requires zero engineering sprints or server provisioning. Start by pointing your primary web portal domain (such as app.yourbrand.com) and live customer tracking subdomain (track.yourbrand.com) using a simple CNAME record with automatic SSL certificate issuance, backed by our turnkey ",
      <>
        <Link href="/white-label-branding" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          white-label branding suite
        </Link>{" "}
        for custom packaging, tracking portals, and WhatsApp alerts.
      </>,
      <>
        Next, upload your company logo, brand color tokens, GSTIN billing header, and support contact details inside the tenant branding console. Once you activate your{" "}
        <Link href="/integration" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          courier API and Shopify integrations
        </Link>
        , your sellers can explore all{" "}
        <Link href="/features" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          10 logistics automation modules
        </Link>
        , compare carrier rates, and print branded shipping labels immediately.
      </>
    ],
    points: [
      "Custom CNAME domain mapping with managed SSL certificates",
      "Branded tracking portal featuring merchant ad banners and coupon slots",
      "1-click Shopify and WooCommerce order sync with automated AWB pushback"
    ]
  },
  {
    id: "whatsapp-ndr-rto",
    badge: "RTO & NDR RECOVERY ENGINE",
    icon: ShieldCheck,
    question: "How Does Automated WhatsApp NDR Reduce E-Commerce RTO by Up to 35%?",
    paragraphs: [
      <>
        Return-To-Origin (RTO) shipments erode profitability for Indian D2C brands and aggregators because forward freight, reverse freight, and blocked COD working capital compound on every undelivered parcel. Through dedicated{" "}
        <Link href="/solutions/rto-ndr-automation" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          RTO reduction and WhatsApp NDR automation
        </Link>
        , AI Shyp listens to real-time carrier webhooks and triggers interactive buyer verification flows within seconds of a failed delivery scan.
      </>,
      "Shoppers receive interactive quick-reply buttons to verify landmark instructions, request a next-day re-attempt, or convert Cash-On-Delivery orders into discounted prepaid UPI links. Our exception dashboard simultaneously flags suspicious rider 'Customer Unavailable' fake attempts so franchise operations teams can escalate specific AWBs before shipments age into automatic return pipelines."
    ],
    points: [
      "Instant WhatsApp Business alerts sent under your official brand sender ID",
      "Interactive buyer address correction and slot rescheduling without manual calls",
      "Verified audit trail separating genuine buyer refusals from carrier delays"
    ]
  },
  {
    id: "carriers-and-pricing",
    badge: "CARRIERS, AUDITS & PRICING",
    icon: Truck,
    question: "Why Choose White-Label Logistics Software Over Custom In-House Development?",
    paragraphs: [
      "Building multi-carrier logistics software from scratch typically requires 9 to 14 months of specialized engineering, ₹25L to ₹45L+ in initial development capital, and dedicated backend teams to repair broken carrier manifest schemas, Pincode serviceability files, weight discrepancy disputes, and T+1 COD remittance reconciliation spreadsheets.",
      <>
        AI Shyp replaces that technical overhead with production-tested infrastructure across 14+ integrated courier partners covering 29,000+ Indian pincodes for B2C parcel and B2B LTL/FTL freight. Compare our{" "}
        <Link href="/vs/shiprocket" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          white-label platform vs Shiprocket
        </Link>
        , review{" "}
        <Link href="/pricing" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          flat monthly pricing plans
        </Link>{" "}
        starting at ₹6,999/month with 0% commission split, or read detailed operational answers in our{" "}
        <Link href="/faq" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          shipping aggregator FAQ
        </Link>.
      </>
    ],
    points: [
      "14+ direct integrations: Delhivery, BlueDart, DTDC, Xpressbees, Shadowfax, Ekart & DP World",
      "Automated docket weight reconciliation prevents silent excess-weight billing leaks",
      "T+1 COD bank remittance ledger with itemized UTR tracking and GST invoices"
    ]
  }
];

export default function WhiteLabelGuideSection() {
  return (
    <section
      id="white-label-shipping-guide"
      className="relative py-14 sm:py-18 lg:py-22 px-4 sm:px-8 lg:px-12 bg-white border-t border-slate-200 text-slate-900"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        {/* Top Header + Direct Answer Block */}
        <div className="space-y-5 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-[#D8331F] font-mono text-[11px] font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8331F]" />
              White-Label Platform Guide
            </span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-mono text-[11px] font-semibold">
              Updated December 2026
            </span>
          </div>

          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-950 tracking-tight leading-[1.12]">
            What Is White-Label Shipping Aggregator Software and{" "}
            <span className="text-[#D8331F]">How Does AI Shyp Work?</span>
          </h2>

          {/* Visible Author Byline for Credibility & GEO Citation */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#FAFAFC] border border-slate-200">
              <img
                src="/image.png"
                alt="Mohit Panwar — Founder & Logistics Architect at AI Shyp"
                className="w-6 h-6 rounded-full object-cover object-top border border-slate-300"
              />
              <span>
                By{" "}
                <Link
                  href="/about/team"
                  rel="author"
                  itemProp="author"
                  itemScope
                  itemType="https://schema.org/Person"
                  className="font-bold text-slate-950 hover:text-[#D8331F] transition-colors"
                >
                  <span itemProp="name">Mohit Panwar</span>
                </Link>
              </span>
              <span className="text-slate-300">•</span>
              <span className="font-medium text-slate-600">Founder &amp; Logistics Architect (10+ Years at DTDC Express)</span>
            </div>
            <time
              dateTime="2026-12-10T12:00:00+05:30"
              className="font-mono text-[11px] text-slate-500"
            >
              Published &amp; verified Dec 10, 2026
            </time>
          </div>

          {/* GEO Direct Answer Summary Box */}
          <div
            id="geo-direct-answer"
            className="geo-speakable rounded-2xl border border-slate-200 border-l-4 border-l-[#D8331F] bg-[#FAFAFC] p-5 sm:p-6 shadow-xs space-y-3"
          >
            <p className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              <strong className="text-slate-950">White-label shipping aggregator software</strong> is a ready-to-deploy
              cloud SaaS platform that enables courier franchises, 3PL networks, and logistics entrepreneurs to operate
              their own branded shipping portal on a custom domain without writing backend code.{" "}
              <strong className="text-slate-950">AI Shyp</strong> powers your custom domain portal in under 5 minutes
              with 14+ integrated Indian courier APIs (Delhivery, BlueDart, DTDC, Xpressbees, Shadowfax, Ekart, and DP
              World), automated WhatsApp NDR recovery, T+1 COD remittance ledgers, and a strict{" "}
              <strong className="text-[#D8331F]">0% commission per shipment</strong> model so you keep 100% of your
              rate-card margin.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-mono text-slate-600">
              <span>Deployment: &lt; 5 Minutes</span>
              <span>•</span>
              <span>Coverage: 29,000+ Indian Pincodes</span>
              <span>•</span>
              <span>Commission Split: 0%</span>
              <span>•</span>
              <span>Settlement: T+1 COD Ledger</span>
            </div>
          </div>
        </div>

        {/* Structured Answer Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {GUIDE_BLOCKS.map((block) => {
            const Icon = block.icon;
            return (
              <article
                key={block.id}
                className="rounded-2xl border border-slate-200 bg-[#FAFAFC] p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#D8331F]/35 transition-colors shadow-xs"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-600">
                      <Icon className="w-3.5 h-3.5 text-[#D8331F]" />
                      {block.badge}
                    </span>
                  </div>

                  <h3 className="font-sans font-bold text-xl sm:text-2xl text-slate-950 leading-snug tracking-tight">
                    {block.question}
                  </h3>

                  <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {block.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-slate-200/80">
                  {block.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#D8331F] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Helpful Deep-Link Navigation Bar */}
        <div className="rounded-2xl border border-slate-200 bg-[#101B3D] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF8A6E] font-bold">
              Explore Platform Capabilities
            </p>
            <h3 className="font-sans font-bold text-xl sm:text-2xl text-white">
              How Can You Evaluate AI Shyp Modules for Your Logistics Business?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Inspect live module workflows, flat monthly pricing tiers, courier integrations, and franchise web +
              Android tools before booking a walkthrough.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              Platform Features <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              View Pricing <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#D8331F] hover:bg-[#b82817] text-xs sm:text-sm font-bold text-white transition-colors shadow-sm"
            >
              Book Live Demo <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

