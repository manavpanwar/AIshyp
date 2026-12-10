import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers, ShieldCheck, Truck, Zap } from "lucide-react";

const GUIDE_BLOCKS = [
  {
    id: "how-it-works",
    badge: "MULTI-TENANT ARCHITECTURE",
    icon: Layers,
    question: "How Does AI Shyp Work for Courier Aggregators and Logistics Franchises?",
    paragraphs: [
      <>
        AI Shyp separates logistics ownership from software maintenance by giving every partner an isolated, cloud-hosted multi-tenant workspace under their own brand domain. As the master tenant administrator of your{" "}
        <Link href="/solutions/white-label-shipping-software" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          white-label shipping software
        </Link>
        , you connect either your direct courier API credentials (BYOK) or activate pre-integrated national and regional carriers, configure tiered merchant rate cards per weight slab and zone, and accept automated prepaid wallet recharges via UPI or NEFT. Explore our dedicated{" "}
        <Link href="/solutions/courier-franchise-software" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          courier franchise software
        </Link>{" "}
        and field scanner tools powered by the{" "}
        <Link href="/mobile-app" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          AI Shyp Android courier app
        </Link>.
      </>,
      <>
        For example, as seen in how{" "}
        <Link href="/success-stories/easyshipping-courier-management" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          Easyshipping automated T+1 COD remittance
        </Link>
        , if your negotiated Delhivery Surface 500g slab cost is ₹54 and you assign a ₹70 merchant rate card, every manifest booked by your sellers automatically deducts ₹70 from their wallet while preserving 100% of the ₹16 gross margin spread inside your ledger. Learn more about the{" "}
        <Link href="/encyclopedia/shipping-aggregator-platform-meaning" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          shipping aggregator platform model
        </Link>{" "}
        behind multi-branch rate cards and sub-agent hierarchies.
      </>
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
      <>
        Deploying a custom-branded courier portal with AI Shyp requires zero engineering sprints or server provisioning. Start by pointing your primary web portal domain (such as app.yourbrand.com) and custom{" "}
        <Link href="/encyclopedia/branded-tracking-page" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          branded tracking page
        </Link>{" "}
        subdomain (track.yourbrand.com) using a simple CNAME record with automatic SSL certificate issuance, backed by our turnkey{" "}
        <Link href="/white-label-branding" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          white-label branding suite
        </Link>.
      </>,
      <>
        Next, upload your company logo, brand color tokens, GSTIN billing header, and support contact details inside the tenant branding console. Once you connect your{" "}
        <Link href="/encyclopedia/courier-api-integration" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          courier API integrations
        </Link>{" "}
        and Shopify/WooCommerce plugins, your sellers can explore all{" "}
        <Link href="/features" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          10 logistics automation modules
        </Link>{" "}
        immediately—aligned with{" "}
        <Link href="/about/mission-vision" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          our mission for independent logistics brands
        </Link>.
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
        High{" "}
        <Link href="/encyclopedia/rto-in-ecommerce-shipping" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          RTO in ecommerce shipping
        </Link>{" "}
        erodes profitability for Indian D2C brands and aggregators because forward freight, reverse freight, and blocked COD working capital compound on every undelivered parcel. Through automated{" "}
        <Link href="/encyclopedia/ndr-in-logistics" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          NDR workflow automation
        </Link>
        , AI Shyp ingests real-time carrier exception webhooks and triggers interactive WhatsApp buyer verification flows within seconds of a failed delivery scan.
      </>,
      <>
        As proven in how{" "}
        <Link href="/success-stories/ship2fast-courier-automation" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          Ship2Fast cut RTO by 48.4%
        </Link>
        , shoppers receive quick-reply buttons to confirm landmarks, reschedule attempts, or switch COD to prepaid UPI while your operations team escalates suspicious rider remarks inside our{" "}
        <Link href="/solutions/rto-ndr-automation" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          RTO &amp; NDR automation engine
        </Link>.
      </>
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
        AI Shyp replaces that technical overhead with production-tested infrastructure built by{" "}
        <Link href="/about/team" className="text-[#D8331F] font-semibold underline underline-offset-4 hover:text-[#b82817]">
          our logistics engineering team
        </Link>{" "}
        across 14+ courier partners and 29,000+ Indian pincodes. Compare our{" "}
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
      className="relative py-16 sm:py-20 px-4 sm:px-8 lg:px-12 bg-white border-t border-slate-200 text-slate-900"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        {/* Centered Header + Author Byline */}
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-[#D8331F] font-mono text-[11px] font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8331F]" />
              White-Label Platform Guide
            </span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-mono text-[11px] font-semibold">
              Updated December 2026
            </span>
          </div>

          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-slate-950 tracking-tight leading-[1.14]">
            What Is White-Label Shipping Aggregator Software and{" "}
            <span className="text-[#D8331F]">How Does AI Shyp Work?</span>
          </h2>

          {/* Visible Author Byline for Credibility & GEO Citation */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-600">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAFAFC] border border-slate-200 shadow-2xs">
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
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="font-medium text-slate-600">Founder &amp; Logistics Architect (10+ Years at DTDC Express)</span>
            </div>
            <time
              dateTime="2026-12-10T12:00:00+05:30"
              className="font-mono text-[11px] text-slate-500"
            >
              Published &amp; verified Dec 10, 2026
            </time>
          </div>
        </div>

        {/* Full-Width Balanced GEO Direct Answer Card */}
        <div
          id="geo-direct-answer"
          className="geo-speakable relative rounded-3xl border border-slate-200 bg-[#FAFAFC] p-6 sm:p-8 lg:p-10 shadow-xs overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D8331F] via-[#FF8A6E] to-[#101B3D]" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-block font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#D8331F]">
                Direct Platform Overview
              </span>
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
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-2xs">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Deployment
                </span>
                <span className="block font-sans font-extrabold text-lg sm:text-xl text-slate-950 mt-0.5">
                  &lt; 5 Minutes
                </span>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-2xs">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Coverage
                </span>
                <span className="block font-sans font-extrabold text-lg sm:text-xl text-slate-950 mt-0.5">
                  29,000+ Pins
                </span>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-2xs">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Commission Split
                </span>
                <span className="block font-sans font-extrabold text-lg sm:text-xl text-[#D8331F] mt-0.5">
                  0% Fee
                </span>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-2xs">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Settlement
                </span>
                <span className="block font-sans font-extrabold text-lg sm:text-xl text-slate-950 mt-0.5">
                  T+1 COD Ledger
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Structured Answer Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {GUIDE_BLOCKS.map((block) => {
            const Icon = block.icon;
            return (
              <article
                key={block.id}
                className="rounded-2xl border border-slate-200 bg-[#FAFAFC] p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-[#D8331F]/35 transition-colors shadow-xs"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-600">
                      <Icon className="w-3.5 h-3.5 text-[#D8331F]" />
                      {block.badge}
                    </span>
                  </div>

                  <h3 className="font-sans font-bold text-lg sm:text-xl text-slate-950 leading-snug tracking-tight">
                    {block.question}
                  </h3>

                  <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                    {block.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2 pt-4 border-t border-slate-200/80">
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

