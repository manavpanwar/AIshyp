"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { trackGoogleAdsLeadConversion } from "@/lib/gtag";
import {
  Activity,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
  IdCard,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";

const DOMAIN_ENDPOINT = "/api/tenant/check-domain";
const CREATE_ENDPOINT = "/api/tenant/create";

const initialForm = {
  name: "",
  panNumber: "",
  phoneNumber: "",
  email: "",
};

const STEPS = [
  "Verifying business details",
  "Provisioning tenant database",
  "Assigning custom domain",
];

const PAN_PATTERN = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const PHONE_PATTERN = /^[0-9]{10}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RULES = {
  name: (v) => (v.trim().length >= 2 ? "" : "Enter your registered business name."),
  panNumber: (v) => (PAN_PATTERN.test(v) ? "" : "Enter a valid 10-character PAN (e.g. ABCDE1234F)."),
  phoneNumber: (v) => (PHONE_PATTERN.test(v) ? "" : "Enter a valid 10-digit mobile number."),
  email: (v) => (EMAIL_PATTERN.test(v.trim()) ? "" : "Enter a valid owner/admin email address."),
};

const PORTAL_THEMES = [
  { id: "red", label: "Signature Red", hex: "#D8331F", soft: "rgba(216,51,31,0.18)" },
  { id: "navy", label: "Enterprise Navy", hex: "#1E3A8A", soft: "rgba(30,58,138,0.22)" },
  { id: "emerald", label: "Logistics Green", hex: "#059669", soft: "rgba(5,150,105,0.20)" },
];

const LIVE_DISPATCH_EVENTS = [
  { awb: "DLV-948201", carrier: "Delhivery Air", route: "DEL → BOM", action: "Picked up • SLA 99.4%", badge: "LIVE" },
  { awb: "BDT-338192", carrier: "Blue Dart", route: "BLR → HYD", action: "WhatsApp NDR Confirmed", badge: "SAVED" },
  { awb: "DTD-710455", carrier: "DTDC Express", route: "PUN → AMD", action: "Label 4x6 Printed (0.2s)", badge: "AUTO" },
  { awb: "XPB-629018", carrier: "Xpressbees", route: "GGN → JAI", action: "T+1 COD Settled ₹14,250", badge: "PAID" },
];

const CARRIER_LOGOS = [
  ["/delhivery.png", "Delhivery"],
  ["/bluedart.png", "Blue Dart"],
  ["/dtdc.png", "DTDC"],
  ["/xpressbees.png", "Xpressbees"],
  ["/ekart.png", "Ekart Logistics"],
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const toHref = (domain) => (/^https?:\/\//i.test(domain) ? domain : `https://${domain}`);

const makeRef = () =>
  "TC-" +
  Math.random().toString(36).slice(2, 6).toUpperCase() +
  "-" +
  Math.random().toString(36).slice(2, 5).toUpperCase();

export default function AccountCreatePage() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | running | success | error
  const [step, setStep] = useState(0);
  const [outcome, setOutcome] = useState(null);
  const [subdomain, setSubdomain] = useState("");
  const [domainStatus, setDomainStatus] = useState({ state: "idle", message: "" }); // idle | checking | available | taken
  const [refCode, setRefCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [previewTheme, setPreviewTheme] = useState(PORTAL_THEMES[0]);
  const [tickerIdx, setTickerIdx] = useState(0);
  const [activeSection, setActiveSection] = useState("entity"); // entity | contact | domain

  const timers = useRef([]);
  const loading = status === "running";

  const schedule = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    setRefCode(makeRef());
    const ticker = setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % LIVE_DISPATCH_EVENTS.length);
    }, 2800);
    return () => {
      clearInterval(ticker);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  /* ---------- Readiness checklist computed live ---------- */
  const checklist = useMemo(() => {
    const hasName = formData.name.trim().length >= 2;
    const hasPan = PAN_PATTERN.test(formData.panNumber);
    const hasContact = PHONE_PATTERN.test(formData.phoneNumber) && EMAIL_PATTERN.test(formData.email.trim());
    const hasDomain = subdomain.trim().length >= 2;
    const items = [
      { label: "Brand Identity", done: hasName },
      { label: "KYC PAN", done: hasPan },
      { label: "Admin Contact", done: hasContact },
      { label: "Portal URL", done: hasDomain },
    ];
    const completed = items.filter((item) => item.done).length;
    return {
      items,
      completed,
      percent: status === "success" ? 100 : Math.round((completed / items.length) * 100),
    };
  }, [formData, subdomain, status]);

  const previewBrandName = formData.name.trim() || "Your Logistics Brand";
  const previewBrandInitials = previewBrandName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("") || "YB";
  const previewSubdomain = subdomain.trim() || "yourbrand";

  const nameValid = formData.name.trim().length >= 2;
  const panValid = PAN_PATTERN.test(formData.panNumber);
  const phoneValid = PHONE_PATTERN.test(formData.phoneNumber);
  const emailValid = EMAIL_PATTERN.test(formData.email.trim());
  const domainValid = subdomain.trim().length >= 2;

  const entityDone = nameValid && panValid;
  const contactDone = phoneValid && emailValid;

  const domainSuggestions = useMemo(() => {
    const cleanedWords = formData.name
      .toLowerCase()
      .replace(/\b(pvt|ltd|private|limited|llp|inc|co|logistics|express|shipping|retail)\b/g, "")
      .replace(/[^a-z0-9\s]/g, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (!cleanedWords.length) {
      return ["swiftship", "fastcargo", "metrodrop"];
    }
    const base = cleanedWords.join("").slice(0, 14);
    const first = cleanedWords[0].slice(0, 12);
    const candidates = [
      base.length >= 2 ? base : null,
      first.length >= 2 ? `${first}ship` : null,
      first.length >= 2 ? `${first}express` : null,
    ].filter(Boolean);
    return [...new Set(candidates)].slice(0, 3);
  }, [formData.name]);

  const jumpToSection = (sectionId, fieldId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(fieldId);
    if (el) el.focus();
  };

  /* ---------- Change & Blur handlers ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    let next = value;

    if (name === "panNumber") {
      next = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
    }
    if (name === "phoneNumber") {
      let digits = value.replace(/\D/g, "");
      if (digits.length > 10 && digits.startsWith("91")) digits = digits.slice(2);
      next = digits.slice(0, 10);
    }

    setFormData((prev) => ({ ...prev, [name]: next }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status === "error") {
      setStatus("idle");
      setOutcome(null);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!value) return;
    setErrors((prev) => ({ ...prev, [name]: RULES[name](value) || undefined }));
  };

  const handleReset = () => {
    clearTimers();
    setFormData(initialForm);
    setSubdomain("");
    setDomainStatus({ state: "idle", message: "" });
    setErrors({});
    setStatus("idle");
    setStep(0);
    setOutcome(null);
    setRefCode(makeRef());
    setCopied(false);
  };

  const validate = () => {
    const next = {};
    for (const key of Object.keys(RULES)) {
      const message = RULES[key](formData[key]);
      if (message) next[key] = message;
    }

    if (!subdomain.trim() || subdomain.trim().length < 2) {
      next.subdomain = "Please choose a subdomain (at least 2 characters).";
    }

    setErrors(next);

    const first = Object.keys(next)[0];
    if (first) {
      const el = document.getElementById(first);
      if (el) el.focus();
      toast.error("Please fill in all required fields accurately.");
    }
    return !first;
  };

  /* ---------- Domain availability check ---------- */
  const checkDomain = async (overrideSlug) => {
    const raw = typeof overrideSlug === "string" ? overrideSlug : subdomain;
    const clean = raw.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
    if (!clean || clean.length < 2) {
      setErrors((prev) => ({ ...prev, subdomain: "Enter at least 2 alphanumeric characters." }));
      return;
    }

    if (typeof overrideSlug === "string") {
      setSubdomain(clean);
    }

    try {
      setDomainStatus({ state: "checking", message: "Checking availability..." });
      setErrors((prev) => ({ ...prev, subdomain: undefined }));

      const response = await fetch(DOMAIN_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: clean }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.exists) {
        setDomainStatus({
          state: "taken",
          message: data?.message || `${clean}.Aishyp.com is already taken.`,
        });
        toast.error(`${clean}.Aishyp.com is not available.`);
      } else {
        setDomainStatus({
          state: "available",
          message: `${clean}.Aishyp.com is available!`,
        });
        toast.success(`Great! ${clean}.Aishyp.com is free.`);
      }
    } catch (error) {
      console.error("Domain check error:", error);
      setDomainStatus({ state: "idle", message: "Could not verify domain. Try again." });
    }
  };

  /* ---------- Form Submit ---------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || !validate()) return;

    const cleanSub = subdomain.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
    const tenantPayload = {
      name: formData.name.trim(),
      panNumber: formData.panNumber,
      phoneNumber: formData.phoneNumber,
      email: formData.email.trim().toLowerCase(),
      domain: cleanSub,
    };

    clearTimers();
    setOutcome(null);
    setStep(0);
    setStatus("running");
    schedule(() => setStep(1), 500);
    schedule(() => setStep(2), 1100);

    try {
      const [response] = await Promise.all([
        fetch(CREATE_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(tenantPayload),
        }),
        wait(1600),
      ]);

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data?.error || data?.message || "Failed to create tenant account.");
      }

      const domain = data?.domain || `${cleanSub}.Aishyp.com`;
      const href = domain ? toHref(domain) : "";

      clearTimers();
      setOutcome({
        message: data?.message || "Shipping portal created successfully!",
        name: tenantPayload.name,
        domain,
        href,
        referenceCode: data?.tenant?.referenceCode || refCode,
      });
      setStatus("success");
      setFormData(initialForm);
      setErrors({});
      trackGoogleAdsLeadConversion();
      toast.success("Account created successfully!");

      if (href) {
        schedule(() => window.open(href, "_blank", "noopener,noreferrer"), 1200);
      }
    } catch (error) {
      clearTimers();
      setOutcome({ message: error?.message || "Unable to complete tenant registration." });
      setStatus("error");
      toast.error(error?.message || "Failed to create account.");
    }
  };

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  };

  const activeEvent = LIVE_DISPATCH_EVENTS[tickerIdx];

  return (
    <main className="relative min-h-screen bg-[#FAFAFC] text-slate-900 selection:bg-[#D8331F] selection:text-white pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden flex flex-col justify-center">
      {/* Subtle Live Architectural Grid & Breathing Brand Glows */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.38]"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 left-1/4 w-[32rem] h-[32rem] bg-[#D8331F]/12 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute top-64 right-1/5 w-[28rem] h-[28rem] bg-[#101B3D]/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl w-full mx-auto">
        {/* Compact Hero Header for 13-inch Laptop Viewport Fit */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-5 sm:mb-6 space-y-2"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-[#D8331F] font-mono text-[10.5px] font-bold uppercase tracking-wider shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D8331F] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D8331F]" />
            </span>
            <span>Instant White-Label Provisioning</span>
          </div>

          <h1 className="font-sans font-extrabold text-2xl sm:text-4xl text-slate-950 tracking-tight leading-[1.12]">
            Launch Your Branded <span className="text-[#D8331F]">Shipping Portal</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed">
            Configure your{" "}
            <Link href="/white-label-branding" className="text-slate-900 font-semibold underline decoration-[#D8331F]/40 underline-offset-4 hover:text-[#D8331F]">
              custom brand portal
            </Link>{" "}
            with{" "}
            <Link href="/integration" className="text-slate-900 font-semibold underline decoration-[#D8331F]/40 underline-offset-4 hover:text-[#D8331F]">
              14+ courier APIs
            </Link>
            , smart{" "}
            <Link href="/solutions/rto-ndr-automation" className="text-slate-900 font-semibold underline decoration-[#D8331F]/40 underline-offset-4 hover:text-[#D8331F]">
              WhatsApp NDR automation
            </Link>
            , and{" "}
            <Link href="/pricing" className="text-slate-900 font-semibold underline decoration-[#D8331F]/40 underline-offset-4 hover:text-[#D8331F]">
              0% revenue split
            </Link>{" "}
            in under 5 minutes.
          </p>
        </motion.div>

        {/* Balanced Compact 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* LEFT COLUMN: TACTILE BENTO PROVISIONING CONSOLE */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:col-span-6 flex"
          >
            {/* Precision Concentric Bezel */}
            <div className="w-full h-full flex flex-col p-[1.5px] rounded-[24px] bg-gradient-to-br from-[#D8331F]/45 via-slate-200 to-[#101B3D]/35 shadow-[0_18px_45px_rgba(16,27,61,0.09)]">
              <div className="relative w-full h-full flex-1 flex flex-col bg-[#F8F9FC] rounded-[22.5px] overflow-hidden">
                {/* Dark Navy Console Top Bar */}
                <div className="bg-[#101B3D] text-white px-4 sm:px-5 min-h-10 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    <span className="font-mono text-[10.5px] font-bold tracking-wider uppercase text-slate-200">
                      Workspace Console
                    </span>
                    {refCode && (
                      <span className="hidden sm:inline-block font-mono text-[9.5px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300 border border-white/10">
                        {refCode}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${checklist.percent}%` }}
                        transition={{ type: "spring", stiffness: 140, damping: 18 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#FF8A6E] to-emerald-400"
                      />
                    </div>
                    <span className="font-mono text-[10.5px] font-bold text-[#FF8A6E]">
                      {checklist.percent}%
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-4.5 flex-1 flex flex-col justify-between">
                  {status === "success" && outcome ? (
                    /* ── LIVE SUCCESS VIEW ── */
                    <motion.div
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-2 space-y-6"
                    >
                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200">
                        <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                          <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                            Tenant Workspace Provisioned
                          </span>
                          <h2 className="text-xl font-extrabold text-slate-950 mt-0.5">
                            {outcome.name} Is Live!
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                            {outcome.message}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-mono font-bold uppercase text-slate-500">
                            Portal URL
                          </span>
                          <span className="text-xs font-mono font-semibold text-slate-500">
                            Ref: {outcome.referenceCode}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 bg-[#FAFAFC] border border-slate-200 rounded-xl px-3.5 py-2.5">
                          <span className="font-mono text-xs sm:text-sm font-bold text-[#101B3D] truncate">
                            {outcome.href || outcome.domain}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(outcome.href || outcome.domain)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors shrink-0 cursor-pointer"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copied ? "Copied" : "Copy"}</span>
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        {outcome.href && (
                          <a
                            href={outcome.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 h-12 rounded-xl bg-[#D8331F] hover:bg-[#b82817] text-white font-bold text-sm shadow-lg shadow-[#D8331F]/25 flex items-center justify-center gap-2 transition-all"
                          >
                            <span>Open Your Shipping Portal</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={handleReset}
                          className="h-12 px-5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <RefreshCw className="w-4 h-4" />
                          <span>Create Another</span>
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    /* ── BENTO STEPPED REGISTRATION CONSOLE ── */
                    <>
                      <div className="mb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h2 className="text-base sm:text-lg font-extrabold text-slate-950 tracking-tight">
                            Configure Your Portal
                          </h2>
                          <p className="text-[11px] text-slate-500">
                            Watch the live preview update on the right as you type.
                          </p>
                        </div>

                        {/* Interactive Quick Step Pills */}
                        <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200/90 shadow-2xs self-start">
                          {[
                            { id: "entity", num: "01", label: "Entity", done: entityDone, field: "name" },
                            { id: "contact", num: "02", label: "Owner", done: contactDone, field: "phoneNumber" },
                            { id: "domain", num: "03", label: "Domain", done: domainValid, field: "subdomain" },
                          ].map((tab) => {
                            const active = activeSection === tab.id;
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => jumpToSection(tab.id, tab.field)}
                                className={`px-2 py-1 rounded-md text-[10.5px] font-bold transition-all inline-flex items-center gap-1 cursor-pointer ${
                                  active
                                    ? "bg-[#101B3D] text-white shadow-xs"
                                    : tab.done
                                      ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                      : "text-slate-600 hover:bg-slate-100"
                                }`}
                              >
                                <span className="font-mono text-[9.5px]">
                                  {tab.done ? "✓" : tab.num}
                                </span>
                                <span>{tab.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <form onSubmit={handleSubmit} noValidate className="flex-1 flex flex-col justify-between gap-2.5">
                        {/* ── MODULE 01: ENTITY & KYC (COMPACT SIDE-BY-SIDE) ── */}
                        <div
                          onFocus={() => setActiveSection("entity")}
                          className={`rounded-xl bg-white p-3 border transition-all duration-200 space-y-2.5 ${
                            activeSection === "entity"
                              ? "border-[#D8331F]/45 ring-3 ring-[#D8331F]/8 shadow-sm shadow-[#101B3D]/5"
                              : "border-slate-200/85 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
                              <span className="w-3.5 h-3.5 rounded bg-red-50 text-[#D8331F] flex items-center justify-center font-bold text-[9px]">
                                1
                              </span>
                              Business Identity &amp; PAN
                            </span>
                            {entityDone && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9.5px] font-bold text-emerald-700">
                                <CheckIcon className="w-2.5 h-2.5" /> Verified
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                            <div className="sm:col-span-7">
                              <FormField
                                id="name"
                                name="name"
                                label="Company Name"
                                value={formData.name}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                onFocus={() => setActiveSection("entity")}
                                valid={nameValid}
                                placeholder="e.g. Acme Retail Pvt Ltd"
                                error={errors.name}
                                disabled={loading}
                                icon={<Building2 className="w-3.5 h-3.5 text-slate-400" />}
                              />
                            </div>

                            <div className="sm:col-span-5">
                              <FormField
                                id="panNumber"
                                name="panNumber"
                                label="Company PAN"
                                value={formData.panNumber}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                onFocus={() => setActiveSection("entity")}
                                valid={panValid}
                                placeholder="ABCDE1234F"
                                mono
                                maxLength={10}
                                error={errors.panNumber}
                                disabled={loading}
                                icon={<IdCard className="w-3.5 h-3.5 text-slate-400" />}
                              />
                              <div className="mt-1.5 grid grid-cols-10 gap-0.5">
                                {Array.from({ length: 10 }).map((_, idx) => {
                                  const filled = idx < formData.panNumber.length;
                                  return (
                                    <span
                                      key={idx}
                                      className={`h-1 rounded-full transition-all duration-150 ${
                                        panValid
                                          ? "bg-emerald-500"
                                          : filled
                                            ? "bg-[#D8331F]"
                                            : "bg-slate-200"
                                      }`}
                                    />
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* ── MODULE 02: OWNER CONTACT ── */}
                        <div
                          onFocus={() => setActiveSection("contact")}
                          className={`rounded-xl bg-white p-3 border transition-all duration-200 space-y-2.5 ${
                            activeSection === "contact"
                              ? "border-[#D8331F]/45 ring-3 ring-[#D8331F]/8 shadow-sm shadow-[#101B3D]/5"
                              : "border-slate-200/85 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
                              <span className="w-3.5 h-3.5 rounded bg-red-50 text-[#D8331F] flex items-center justify-center font-bold text-[9px]">
                                2
                              </span>
                              Authorized Admin Access
                            </span>
                            {contactDone && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9.5px] font-bold text-emerald-700">
                                <CheckIcon className="w-2.5 h-2.5" /> Ready
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <label
                                  htmlFor="phoneNumber"
                                  className="block text-[11.5px] font-semibold text-slate-900"
                                >
                                  Mobile Number
                                </label>
                                <span
                                  className={`font-mono text-[9.5px] font-bold ${
                                    phoneValid ? "text-emerald-600" : "text-slate-400"
                                  }`}
                                >
                                  {formData.phoneNumber.length}/10
                                </span>
                              </div>
                              <div
                                className={`flex h-9.5 min-w-0 items-center rounded-lg border bg-[#FAFAFC] focus-within:bg-white transition-all focus-within:ring-2 ${
                                  errors.phoneNumber
                                    ? "border-rose-400 focus-within:border-rose-500 focus-within:ring-rose-100"
                                    : phoneValid
                                      ? "border-emerald-400 focus-within:ring-emerald-100"
                                      : "border-slate-200 focus-within:border-[#D8331F] focus-within:ring-[#D8331F]/15"
                                }`}
                              >
                                <span className="flex items-center px-2 h-full rounded-l-lg bg-slate-100/80 border-r border-slate-200 font-mono text-[11px] font-bold text-slate-600 select-none flex-none">
                                  +91
                                </span>
                                <input
                                  id="phoneNumber"
                                  name="phoneNumber"
                                  type="tel"
                                  value={formData.phoneNumber}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  onFocus={() => setActiveSection("contact")}
                                  placeholder="9876543210"
                                  maxLength={10}
                                  disabled={loading}
                                  className="min-w-0 w-full flex-1 px-2.5 bg-transparent font-mono text-xs sm:text-sm text-slate-900 outline-none placeholder:text-slate-400 disabled:text-slate-400"
                                />
                              </div>
                              {errors.phoneNumber && (
                                <p className="mt-1 text-[10.5px] text-rose-600 font-medium">{errors.phoneNumber}</p>
                              )}
                            </div>

                            <FormField
                              id="email"
                              name="email"
                              type="email"
                              label="Admin Email"
                              value={formData.email}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              onFocus={() => setActiveSection("contact")}
                              valid={emailValid}
                              placeholder="owner@company.com"
                              error={errors.email}
                              disabled={loading}
                              icon={<Mail className="w-3.5 h-3.5 text-slate-400" />}
                            />
                          </div>
                        </div>

                        {/* ── MODULE 03: LIVE DOMAIN CLAIM PAD ── */}
                        <div
                          onFocus={() => setActiveSection("domain")}
                          className={`rounded-xl bg-gradient-to-br from-[#101B3D]/[0.03] via-white to-red-50/40 p-3 border transition-all duration-200 space-y-2 ${
                            activeSection === "domain"
                              ? "border-[#D8331F]/45 ring-3 ring-[#D8331F]/8 shadow-sm shadow-[#101B3D]/5"
                              : "border-slate-200/85 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-slate-600">
                              <span className="w-3.5 h-3.5 rounded bg-[#101B3D] text-white flex items-center justify-center font-bold text-[9px]">
                                3
                              </span>
                              Claim Portal Domain
                            </span>
                            {domainStatus.state === "available" && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9.5px] font-bold text-emerald-700">
                                <CheckIcon className="w-2.5 h-2.5" /> Domain Free
                              </span>
                            )}
                          </div>

                          <div className="flex flex-col sm:flex-row gap-2 w-full">
                            <div
                              className={`flex h-9.5 w-full min-w-0 items-center rounded-lg border bg-white transition-all focus-within:ring-2 overflow-hidden ${
                                errors.subdomain
                                  ? "border-rose-400 focus-within:border-rose-500 focus-within:ring-rose-100"
                                  : domainStatus.state === "available"
                                    ? "border-emerald-500 focus-within:ring-emerald-100"
                                    : "border-slate-300 focus-within:border-[#D8331F] focus-within:ring-[#D8331F]/15"
                              }`}
                            >
                              <span className="pl-2.5 text-slate-400 flex-none">
                                <Globe className="w-3.5 h-3.5" />
                              </span>
                              <input
                                id="subdomain"
                                name="subdomain"
                                type="text"
                                value={subdomain}
                                onFocus={() => setActiveSection("domain")}
                                onChange={(e) => {
                                  const clean = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
                                  setSubdomain(clean);
                                  setDomainStatus({ state: "idle", message: "" });
                                  setErrors((prev) => ({ ...prev, subdomain: undefined }));
                                }}
                                placeholder="yourbrand"
                                disabled={loading || domainStatus.state === "checking"}
                                autoComplete="off"
                                spellCheck={false}
                                className="min-w-0 w-full flex-1 px-2 bg-transparent font-mono text-xs sm:text-sm text-slate-900 outline-none placeholder:text-slate-400"
                              />
                              <span className="flex items-center px-2.5 h-full bg-slate-50 border-l border-slate-200 font-mono text-[11px] font-semibold text-slate-600 whitespace-nowrap select-none flex-none">
                                .aishyp.com
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => checkDomain()}
                              disabled={!subdomain.trim() || domainStatus.state === "checking" || loading}
                              className="h-9.5 w-full sm:w-auto px-3.5 rounded-lg bg-[#101B3D] text-white text-xs font-bold hover:bg-[#192958] disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-1.5 flex-none shadow-xs cursor-pointer"
                            >
                              {domainStatus.state === "checking" ? (
                                <>
                                  <Spinner className="w-3 h-3" />
                                  <span>Checking</span>
                                </>
                              ) : (
                                "Verify URL"
                              )}
                            </button>
                          </div>

                          {/* 1-Click Smart Domain Suggestions */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-mono text-slate-500">Quick pick:</span>
                            {domainSuggestions.map((slug) => (
                              <button
                                key={slug}
                                type="button"
                                disabled={loading || domainStatus.state === "checking"}
                                onClick={() => {
                                  setActiveSection("domain");
                                  checkDomain(slug);
                                }}
                                className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold border transition-all cursor-pointer ${
                                  subdomain === slug
                                    ? "bg-[#D8331F] text-white border-[#D8331F]"
                                    : "bg-white text-slate-700 border-slate-200 hover:border-[#D8331F] hover:text-[#D8331F]"
                                }`}
                              >
                                {slug}.aishyp.com
                              </button>
                            ))}
                          </div>

                          {domainStatus.state === "available" && (
                            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                              <CheckIcon className="w-3 h-3 flex-none" />
                              <span>{domainStatus.message}</span>
                            </p>
                          )}

                          {domainStatus.state === "taken" && (
                            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-600">
                              <CrossIcon className="w-3 h-3 flex-none" />
                              <span>{domainStatus.message}</span>
                            </p>
                          )}

                          {errors.subdomain && (
                            <p className="text-[11px] text-rose-600 font-medium">{errors.subdomain}</p>
                          )}
                        </div>

                        {/* Error Banner */}
                        {status === "error" && outcome && (
                          <div className="rounded-xl border border-rose-200 bg-rose-50/90 p-3 flex gap-2.5 items-start">
                            <AlertCircleIcon className="w-4 h-4 text-rose-600 flex-none mt-0.5" />
                            <div className="min-w-0">
                              <h3 className="text-xs font-bold text-rose-800">Registration Failed</h3>
                              <p className="text-[11px] text-rose-700 mt-0.5 leading-snug break-words">
                                {outcome.message}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Provisioning Step Progress */}
                        {loading && (
                          <div className="py-2 px-3 rounded-xl bg-white border border-slate-200">
                            <div className="flex items-start justify-between gap-2">
                              {STEPS.map((label, idx) => {
                                const isDone = idx < step;
                                const isActive = idx === step;
                                return (
                                  <div key={label} className="flex-1 text-center min-w-0">
                                    <div className="flex items-center justify-center mb-1">
                                      <span
                                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                                          isDone
                                            ? "bg-emerald-600 text-white"
                                            : isActive
                                              ? "bg-[#D8331F] text-white animate-pulse"
                                              : "bg-slate-200 text-slate-500"
                                        }`}
                                      >
                                        {isDone ? "✓" : idx + 1}
                                      </span>
                                    </div>
                                    <p
                                      className={`text-[9.5px] leading-tight ${
                                        isActive ? "font-bold text-slate-950" : "text-slate-500"
                                      }`}
                                    >
                                      {label}
                                    </p>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Kinetic CTA Buttons */}
                        <div className="pt-0.5 space-y-2">
                          <div className="flex flex-col sm:flex-row gap-2">
                            <button
                              type="submit"
                              disabled={loading}
                              className="group relative overflow-hidden w-full sm:flex-1 cursor-pointer h-10.5 rounded-xl bg-gradient-to-r from-[#D8331F] to-[#c42917] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#D8331F]/25 hover:shadow-lg hover:shadow-[#D8331F]/35 disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
                            >
                              {loading ? (
                                <>
                                  <Spinner className="w-4 h-4 text-white" />
                                  <span>Creating Portal...</span>
                                </>
                              ) : (
                                <>
                                  <span>Launch My Shipping Portal</span>
                                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={handleReset}
                              disabled={loading}
                              className="w-full cursor-pointer sm:w-auto h-10.5 px-4 rounded-xl border border-slate-200 bg-white text-slate-600 font-semibold text-xs sm:text-sm hover:bg-slate-50 hover:border-slate-300 disabled:opacity-50 transition-colors"
                            >
                              Clear
                            </button>
                          </div>

                          <p className="text-center font-mono text-[10px] text-slate-400">
                            Instant isolated workspace • Custom CNAME SSL • 0% Commission per AWB
                          </p>
                        </div>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: MATCHED-HEIGHT LIVE WHITE-LABEL PORTAL PREVIEW */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="w-full lg:col-span-6 flex"
          >
            {/* Matching Concentric Bezel */}
            <div className="w-full h-full flex flex-col p-[1.5px] rounded-[24px] bg-gradient-to-br from-[#D8331F]/45 via-slate-700/70 to-[#101B3D] shadow-[0_18px_45px_rgba(16,27,61,0.16)]">
              <div className="relative w-full h-full flex-1 flex flex-col rounded-[22.5px] bg-gradient-to-br from-[#101B3D] via-[#132049] to-[#080C18] text-white overflow-hidden">
                {/* Animated Ambient Mesh Inside Card */}
                <motion.div
                  animate={{ scale: [1, 1.12, 1], opacity: [0.22, 0.34, 0.22] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl pointer-events-none"
                  style={{ backgroundColor: previewTheme.hex }}
                />
                <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-[#FF8A6E]/10 rounded-full blur-3xl pointer-events-none" />

                {/* Matched Top Bar */}
                <div className="relative z-10 bg-[#0B1228]/90 border-b border-white/10 px-4 sm:px-5 min-h-10 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
                  <div className="inline-flex items-center gap-2 text-[10.5px] font-mono font-bold tracking-wider uppercase text-[#FF8A6E]">
                    <Sparkles className="w-3.5 h-3.5 text-[#FF8A6E]" />
                    <span>Live Portal Preview</span>
                  </div>

                  {/* Interactive Color Theme Switcher */}
                  <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-2 py-0.5">
                    <span className="text-[9.5px] font-mono text-slate-300 mr-0.5">Theme:</span>
                    {PORTAL_THEMES.map((theme) => {
                      const active = previewTheme.id === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => setPreviewTheme(theme)}
                          aria-label={`Preview ${theme.label}`}
                          className={`w-3 h-3 rounded-full transition-transform cursor-pointer ${
                            active ? "scale-125 ring-2 ring-white" : "opacity-65 hover:opacity-100"
                          }`}
                          style={{ backgroundColor: theme.hex }}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="relative z-10 p-4 sm:p-4.5 flex-1 flex flex-col justify-between gap-3">
                  {/* Dynamic Mini Browser Window Mirroring Form Inputs */}
                  <div className="flex-1 flex flex-col rounded-xl bg-[#0B1124]/95 border border-white/12 overflow-hidden shadow-inner">
                    {/* Browser Top Bar */}
                    <div className="flex items-center gap-2.5 px-3.5 py-2 bg-white/5 border-b border-white/10 shrink-0">
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                        <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                        <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                      </div>
                      <div
                        className={`flex-1 min-w-0 flex items-center justify-between gap-2 bg-[#070B16] border rounded-md px-2.5 py-1 transition-all ${
                          activeSection === "domain"
                            ? "border-[#FF8A6E]/80 ring-2 ring-[#D8331F]/40"
                            : "border-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                          <span className="font-mono text-[10.5px] text-slate-200 truncate">
                            https://<span className="text-white font-bold">{previewSubdomain}</span>.aishyp.com
                          </span>
                        </div>
                        <span
                          className={`text-[8.5px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${
                            domainStatus.state === "available"
                              ? "bg-emerald-500/20 text-emerald-300"
                              : domainStatus.state === "taken"
                                ? "bg-rose-500/20 text-rose-300"
                                : "bg-white/10 text-slate-300"
                          }`}
                        >
                          {domainStatus.state === "available"
                            ? "VERIFIED"
                            : domainStatus.state === "taken"
                              ? "TAKEN"
                              : "SSL READY"}
                        </span>
                      </div>
                    </div>

                    {/* Live Tenant Brand Body */}
                    <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                      <div
                        className={`flex items-center justify-between gap-3 rounded-lg p-1.5 -m-1.5 transition-all ${
                          activeSection === "entity" || activeSection === "contact"
                            ? "bg-white/[0.04] ring-1 ring-white/15"
                            : ""
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="w-8.5 h-8.5 rounded-lg flex items-center justify-center font-sans font-extrabold text-xs text-white shadow-sm transition-colors shrink-0"
                            style={{ backgroundColor: previewTheme.hex }}
                          >
                            {previewBrandInitials}
                          </div>
                          <div className="min-w-0">
                            <h2 className="text-sm font-extrabold text-white truncate">
                              {previewBrandName}
                            </h2>
                            <p className="text-[10.5px] font-mono text-slate-400 truncate">
                              {formData.email.trim() || "owner@yourcompany.com"}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[9.5px] font-mono font-bold text-emerald-300 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          0% SPLIT
                        </span>
                      </div>

                      {/* Animated Live AI Routing Telemetry Feed */}
                      <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2.5 space-y-1.5">
                        <div className="flex items-center justify-between text-[10.5px]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
                            <Activity className="w-3 h-3 text-emerald-400" />
                            Live AI Routing &amp; NDR Engine
                          </span>
                          <span className="font-mono text-[9.5px] text-emerald-300">SLA 99.9%</span>
                        </div>

                        <div className="h-[44px] relative overflow-hidden">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeEvent.awb}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.3 }}
                              className="flex items-center justify-between gap-2 rounded-md bg-[#101B3D]/90 border border-white/10 px-2.5 py-1.5"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10.5px] font-bold text-white">
                                    {activeEvent.awb}
                                  </span>
                                  <span className="text-[9.5px] text-slate-400 truncate">
                                    {activeEvent.carrier} • {activeEvent.route}
                                  </span>
                                </div>
                                <p className="text-[10.5px] text-slate-300 truncate">
                                  {activeEvent.action}
                                </p>
                              </div>
                              <span
                                className="px-1.5 py-0.5 rounded font-mono text-[8.5px] font-bold shrink-0 text-white"
                                style={{ backgroundColor: previewTheme.hex }}
                              >
                                {activeEvent.badge}
                              </span>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Courier Partner Grid */}
                      <div>
                        <p className="text-[9.5px] font-mono uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
                          Pre-Integrated National Carriers
                        </p>
                        <div className="grid grid-cols-3 gap-1.5">
                          {CARRIER_LOGOS.map(([src, alt]) => (
                            <motion.div
                              key={alt}
                              whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.14)" }}
                              className="h-8 rounded-md bg-white/8 border border-white/10 flex items-center justify-center px-2 transition-colors"
                            >
                              <Image
                                src={src}
                                alt={alt}
                                width={64}
                                height={20}
                                className="object-contain brightness-0 invert opacity-90 max-h-4 max-w-full"
                              />
                            </motion.div>
                          ))}
                          <div className="h-8 rounded-md bg-white/8 border border-white/10 flex items-center justify-center px-2 text-[10px] font-mono font-bold text-[#FF8A6E]">
                            +9 More
                          </div>
                        </div>
                      </div>

                      {/* Synced Channel Connectors */}
                      <div className="rounded-lg bg-white/[0.03] border border-white/8 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                        <span className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400 font-semibold">
                          Connectors
                        </span>
                        <div className="flex flex-wrap items-center gap-1 font-mono text-[9.5px] text-slate-200">
                          <span className="px-1.5 py-0.5 rounded bg-white/8 border border-white/10">Shopify</span>
                          <span className="px-1.5 py-0.5 rounded bg-white/8 border border-white/10">WooCommerce</span>
                          <span className="px-1.5 py-0.5 rounded bg-white/8 border border-white/10">REST API</span>
                          <span className="px-1.5 py-0.5 rounded bg-white/8 border border-white/10">WhatsApp</span>
                        </div>
                      </div>

                      {/* Performance KPI Strip */}
                      <div className="grid grid-cols-3 gap-2">
                        <div className="rounded-lg bg-white/5 p-2 border border-white/8">
                          <span className="text-[9.5px] text-slate-400 block">RTO Drop</span>
                          <span className="text-xs sm:text-sm font-extrabold text-emerald-400">↓ 34.2%</span>
                        </div>
                        <div className="rounded-lg bg-white/5 p-2 border border-white/8">
                          <span className="text-[9.5px] text-slate-400 block">Avg Delivery</span>
                          <span className="text-xs sm:text-sm font-extrabold text-white">~1.8 Days</span>
                        </div>
                        <div className="rounded-lg bg-white/5 p-2 border border-white/8">
                          <span className="text-[9.5px] text-slate-400 block">COD Cycle</span>
                          <span className="text-xs sm:text-sm font-extrabold text-[#FF8A6E]">T+1 Daily</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Feature Guarantees + Baseline */}
                  <div className="space-y-2 shrink-0">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                      <div className="flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-2.5 py-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#FF8A6E] shrink-0" />
                        <span className="text-slate-200 font-medium truncate">Zero Watermark</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-2.5 py-1.5">
                        <Zap className="w-3.5 h-3.5 text-[#FF8A6E] shrink-0" />
                        <span className="text-slate-200 font-medium truncate">5-Min Live Setup</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-2.5 py-1.5">
                        <Truck className="w-3.5 h-3.5 text-[#FF8A6E] shrink-0" />
                        <span className="text-slate-200 font-medium truncate">29,000+ Pincodes</span>
                      </div>
                    </div>

                    <p className="text-center font-mono text-[10px] text-slate-400">
                      Isolated multi-tenant database • Dedicated SSL • Pre-configured webhooks
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

function FormField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  onFocus,
  valid = false,
  type = "text",
  placeholder = "",
  mono = false,
  error,
  hint,
  disabled = false,
  maxLength,
  icon,
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label htmlFor={id} className="block text-[11.5px] font-semibold text-slate-900">
          {label}
        </label>
        {valid && !error && (
          <span className="font-mono text-[9.5px] font-bold text-emerald-600">
            ✓ Ready
          </span>
        )}
      </div>

      <div
        className={`flex h-9.5 items-center rounded-lg border bg-[#FAFAFC] focus-within:bg-white px-2.5 transition-all focus-within:ring-2 ${
          error
            ? "border-rose-400 focus-within:border-rose-500 focus-within:ring-rose-100"
            : valid
              ? "border-emerald-400 focus-within:ring-emerald-100"
              : "border-slate-200 focus-within:border-[#D8331F] focus-within:ring-[#D8331F]/15"
        }`}
      >
        {icon && <span className="mr-2 flex-none">{icon}</span>}
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={disabled}
          autoComplete="off"
          spellCheck={false}
          className={`min-w-0 flex-1 bg-transparent text-xs sm:text-sm text-slate-900 outline-none placeholder:text-slate-400 disabled:text-slate-400 ${
            mono ? "font-mono tracking-wider" : ""
          }`}
        />
      </div>

      {error ? (
        <p className="mt-1 text-[10.5px] text-rose-600 font-medium">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-[10.5px] text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}

function CheckIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function CrossIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function AlertCircleIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

function Spinner({ className = "w-4 h-4" }) {
  return (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
      <path
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        className="opacity-75"
      />
    </svg>
  );
}
