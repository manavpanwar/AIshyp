"use client"
import { useEffect, useState } from "react"
import { toast } from "react-hot-toast"
import Image from "next/image"
import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [honeypot, setHoneypot] = useState("")
  const [startedAt, setStartedAt] = useState(0)

  useEffect(() => {
    setStartedAt(Date.now())
  }, [])

  const handleSubscribe = async (event) => {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!normalizedEmail) {
      toast.error("Please enter your email.")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: normalizedEmail, website: honeypot, startedAt }),
      })

      const data = await response.json()
      if (!response.ok) {
        toast.error(data?.error || "Subscription failed. Please try again.")
        return
      }

      toast.success(data?.message || "Subscribed successfully.")
      setEmail("")
      setHoneypot("")
      setStartedAt(Date.now())
    } catch {
      toast.error("Network error. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const links = {
    Company: [
      { label: "About Us", href: "/about" },
      { label: "Culture & Careers", href: "/culture" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Logistics Blog", href: "/blog" },
      { label: "Shipping Encyclopedia", href: "/encyclopedia" },
      { label: "Contact Us", href: "/contact" },
    ],
    Solutions: [
      { label: "Courier Franchise Solutions", href: "/courier-franchise-solutions" },
      { label: "Android Mobile App", href: "/mobile-app" },
      { label: "White-Label Branding Kit", href: "/white-label-branding" },
      { label: "White Label Portal India", href: "/solutions/white-label-logistics-portal-india" },
      { label: "White Label Shipping Software", href: "/solutions/white-label-shipping-software" },
      { label: "Courier Aggregation Software", href: "/solutions/courier-aggregation-software-india" },
      { label: "Courier Franchise Software", href: "/solutions/courier-franchise-software" },
      { label: "Multi-Tenant Shipping SaaS", href: "/solutions/multi-tenant-shipping-saas" },
      { label: "RTO & NDR Automation", href: "/solutions/rto-ndr-automation" },
      { label: "AI Shyp vs Shiprocket", href: "/vs/shiprocket" },
    ],
    Support: [
      { label: "SaaS Pricing", href: "/pricing" },
      { label: "Book Demo", href: "/contact" },
      { label: "FAQs", href: "/faq" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Privacy Policy", href: "/privacy-policy" },

    ],
  }

  const socials = [
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61597621315709",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/weareaishyp",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      label: "X (Twitter)",
      href: "https://x.com/weareaishyp",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mohitpanwar2111/",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
  ]

  const stats = [
    { num: "100%", label: "White-Label SaaS" },
    { num: "14+", label: "Courier APIs" },
    { num: "0%", label: "Commission Split" },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-slate-50 text-slate-700 font-sans">
      <div className="relative z-10">
        {/* ── NEWSLETTER ── */}
        <div className="border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-6 py-12 text-center">
            <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">Stay updated with AI Shyp SaaS</p>
            <p className="text-slate-600 text-sm mt-2">Get franchise software updates, feature releases & SaaS news.</p>
            <form onSubmit={handleSubscribe} className="mt-6 w-full relative">
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-9999px",
                  width: "1px",
                  height: "1px",
                  overflow: "hidden",
                  opacity: 0,
                  pointerEvents: "none",
                }}
              >
                <label htmlFor="newsletter-website-url">Website</label>
                <input
                  id="newsletter-website-url"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div className="flex items-center justify-center gap-2 w-full">
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  className="w-full max-w-sm px-4 py-2.5 rounded-full bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#D8331F] transition-colors duration-200"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#D8331F] cursor-pointer hover:bg-[#FF8A6E] text-white px-6 py-2.5 rounded-full text-sm font-semibold flex-shrink-0 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ── STATS BAR ── */}
        <div className="border-b border-slate-200 bg-white">
          <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-extrabold text-[#D8331F] font-mono tracking-wide">{s.num}</p>
                <p className="text-xs text-slate-500 font-mono tracking-widest uppercase mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── MAIN FOOTER ── */}
        <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand col */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <div className="relative h-32 w-72 flex items-center justify-start overflow-hidden flex-shrink-0">
                <Image
                  src="/AIship1.png"
                  alt="AI Shyp logo"
                  fill
                  sizes="288px"
                  className="object-contain object-left scale-150 origin-left"
                />
              </div>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-xs">
              AI Shyp is a multi-tenant, white-label logistics SaaS platform based in India that allows businesses to launch their own branded shipping aggregator software on a custom domain.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-2 mt-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 border border-slate-300 bg-white transition-all duration-200 hover:text-[#D8331F] hover:border-[#D8331F]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="flex flex-col gap-4">
              <p className="text-[11px] font-bold font-mono tracking-[3px] uppercase text-[#D8331F]">
                {title}
              </p>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-slate-600 hover:text-slate-900 transition-colors duration-200 inline-flex items-center gap-1.5 group"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="border-t border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500 font-mono tracking-wide">
              © {currentYear} AI Shyp Logistics SaaS. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {[
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms-and-conditions" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-xs text-slate-500 hover:text-slate-900 transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}