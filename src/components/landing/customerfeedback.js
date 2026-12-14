"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Star,
    Quote,
    Sparkles,
    MapPin,
    ChevronLeft,
    ChevronRight,
    FolderOpen,
} from "lucide-react";
import Folder from "@/components/reactbits/Folder";

const CUSTOMERS = [
    {
        name: "Easyship Logistics",
        initials: "EL",
        logo: "https://s3.vizta.in/multitenanttest/multitenantfolder/logosandbg/essq.png",
        color: "#D8331F",
        location: "Delhi NCR",
        category: "Courier Aggregator",
        metricValue: "120k+ Orders/mo",
        metricLabel: "100% Margin Retention",
        featureBadge: "Custom Rate Cards & Wallets",
        rating: 5,
        feedback:
            "Switching to AI Shyp transformed our aggregator business. Managing customer-specific rate cards and automated prepaid wallet deductions has completely eliminated credit risk. Our merchants love the instant UPI wallet recharge and 4x6 thermal label batch printing!",
    },
    {
        name: "NexShip Express",
        initials: "NE",
        logo: "https://s3.vizta.in/tenantprod/multitenantfolder/production/tenantAssets/favicon/1788413545492-nexshipsq.png",
        color: "#059669",
        location: "Chennai",
        category: "Franchise & 3PL Network",
        metricValue: "-38% RTO Drop",
        metricLabel: "₹3.5L Reverse Freight Saved",
        featureBadge: "WhatsApp NDR Automation",
        rating: 5,
        feedback:
            "The automated WhatsApp NDR bot rescued nearly 62% of our failed deliveries. When courier riders falsely mark 'Customer Not Available', the buyer gets an instant WhatsApp message to share landmarks or reschedule. It saved us over ₹3.5 Lakhs in the first month alone!",
    },
    {
        name: "ShypKart Solutions",
        initials: "SK",
        logo: "https://s3.vizta.in/multitenanttest/multitenantfolder/logosandbg/shyplogo.png",
        color: "#7C3AED",
        location: "Delhi",
        category: "D2C Fulfillment Aggregator",
        metricValue: "T+1 Daily COD",
        metricLabel: "99.4% Settlement Rate",
        featureBadge: "T+1 COD Remittance & Invoices",
        rating: 5,
        feedback:
            "Before AI Shyp, COD reconciliation took our finance team two weeks of manual Excel matching. With automated T+1 daily remittances and instant GST invoice generation, our cash flow predictability is rock solid. Deduction audits caught ₹1.8L in disputed penalties!",
    },
    {
        name: "Ship2Me Courier Hub",
        initials: "S2",
        logo: "https://s3.vizta.in/tenantprod/multitenantfolder/production/tenantAssets/favicon/1785911485500-ship2mesq.png",
        color: "#2563EB",
        location: "Delhi",
        category: "Franchise & 3PL Network",
        metricValue: "85% Faster Manifest",
        metricLabel: "14+ Courier APIs",
        featureBadge: "Manual Docket Barcode Scanning",
        rating: 5,
        feedback:
            "The manual docket barcode scanner gun integration is a complete game-changer. Our warehouse floor staff manifest 800+ packages in under 10 minutes with zero clerical typos. Having Delhivery, DTDC, BlueDart, and Xpressbees in a single console is seamless.",
    },
    {
        name: "4Murti Logistics",
        initials: "4M",
        logo: "https://s3.vizta.in/multitenanttest/multitenantfolder/logosandbg/sq4mn.png",
        color: "#DB2777",
        location: "Delhi",
        category: "Courier Aggregator",
        metricValue: "88% Win Rate",
        metricLabel: "Weight Disputes Recovered",
        featureBadge: "Weight Disputes & Scale Sync",
        rating: 5,
        feedback:
            "Courier weight discrepancies were draining 3% of our revenue every month. AI Shyp's weight dispute portal lets us capture digital scale photos during packing and auto-files disputes within the 48-hour carrier window. We recover almost every single unfair weight deduction now!",
    },
    {
        name: "MTDExpress",
        initials: "MT",
        logo: "https://s3.vizta.in/multitenanttest/multitenantfolder/logosandbg/mtdsq.png",
        color: "#EA580C",
        location: "Delhi",
        category: "D2C Fulfillment Aggregator",
        metricValue: "21.4% Freight Saved",
        metricLabel: "Smart Zone Arbitrage",
        featureBadge: "Rate Calculator & Store Sync",
        rating: 5,
        feedback:
            "The live shipping rate calculator and smart volumetric sorter (CFT 4000 vs 5000) instantly point our merchants to the most economical carrier for every destination pincode. We integrated our Shopify and WooCommerce stores with 1 click, and tracking links sync back automatically.",
    },
    {
        name: "ShipDelhi Network",
        initials: "SD",
        logo: "https://s3.vizta.in/multitenanttest/multitenantfolder/logosandbg/shipdsq.png",
        color: "#0891B2",
        location: "Delhi NCR & Noida",
        category: "Courier Aggregator",
        metricValue: "8s Address Entry",
        metricLabel: "AI OCR Photo Extraction",
        featureBadge: "AI OCR Address & Mobile App",
        rating: 5,
        feedback:
            "Our retail counter staff and social sellers rave about the AI photo address capture. They simply snap a picture of handwritten customer slips, and AI OCR extracts the name, phone, address, and pincode in seconds. Pair that with the merchant mobile app, and our bookings are unstoppable!",
    },
];

const LEFT_INDICES = [0, 4, 6, 2]; // Easyship, 4Murti, ShipDelhi, ShypKart
const RIGHT_INDICES = [1, 3, 5]; // NexShip, Ship2Me, MTDExpress

const TRUST_STATS = [
    { value: "250+", label: "Active Logistics Partners", sub: "Aggregators & Franchises" },
    { value: "10M+", label: "Parcels Manifested", sub: "Across 29,000+ Pincodes" },
    { value: "4.9/5", label: "Client Satisfaction", sub: "Verified Merchant Rating" },
    { value: "100%", label: "Gross Profit Margin", sub: "Retained by Aggregators" },
];

function BrandLogo({ customer, size = "sm" }) {
    const [failed, setFailed] = useState(false);

    const frameClasses =
        size === "lg"
            ? "h-12 w-12 rounded-2xl p-1.5 border border-slate-200/90 bg-white shadow-sm ring-2 ring-white"
            : "h-6 w-6 rounded-md p-0.5 border border-slate-200/90 bg-white shadow-2xs";

    if (!customer.logo || failed) {
        return (
            <span
                className={`inline-flex shrink-0 items-center justify-center font-black text-white ${
                    size === "lg"
                        ? "h-12 w-12 rounded-2xl text-sm shadow-sm ring-2 ring-white"
                        : "h-6 w-6 rounded-md text-[9px] shadow-2xs"
                }`}
                style={{
                    backgroundColor: customer.color,
                    ...(size === "lg" ? { boxShadow: `0 8px 16px -4px ${customer.color}40` } : {}),
                }}
            >
                {customer.initials}
            </span>
        );
    }

    return (
        <div className={`inline-flex shrink-0 items-center justify-center overflow-hidden ${frameClasses}`}>
            <img
                src={customer.logo}
                alt={`${customer.name} logo`}
                draggable={false}
                onError={() => setFailed(true)}
                className="h-full w-full object-contain pointer-events-none select-none [-webkit-user-drag:none]"
            />
        </div>
    );
}

function FolderPaperCard({ customer, isSelected }) {
    return (
        <div
            className={`box-border flex h-full w-full flex-col justify-between px-3.5 pt-2.5 pb-2.5 text-left antialiased transition-colors ${
                isSelected ? "bg-red-50/60 ring-2 ring-inset ring-[#D8331F]/65" : "bg-white"
            }`}
        >
            <div className="space-y-1.5">
                {/* Exposed index header strip */}
                <div className="flex items-center justify-between gap-1.5 border-b border-slate-100 pb-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                        <BrandLogo customer={customer} size="sm" />
                        <p className="text-[12px] font-bold text-slate-950 leading-tight truncate">
                            {customer.name}
                        </p>
                    </div>
                    <span className="rounded bg-red-50 border border-red-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-red-700 shrink-0">
                        {customer.metricValue}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-2 text-[10px] font-semibold text-slate-600">
                    <span className="truncate">{customer.location}</span>
                    <span className="font-mono text-slate-800 truncate">{customer.featureBadge}</span>
                </div>

                <p className="text-[11px] leading-[1.45] text-slate-700 font-medium line-clamp-3">
                    &ldquo;{customer.feedback}&rdquo;
                </p>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-1.5">
                <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                    ))}
                </div>
                <span className="text-[10px] font-bold text-[#D8331F]">Read full →</span>
            </div>
        </div>
    );
}

export default function CustomerFeedback() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [leftOpen, setLeftOpen] = useState(true);
    const [rightOpen, setRightOpen] = useState(true);
    const [folderSize, setFolderSize] = useState(1.3);

    useEffect(() => {
        const updateSize = () => {
            const w = window.innerWidth;
            if (w < 640) setFolderSize(1.22);
            else if (w < 1024) setFolderSize(1.32);
            else if (w < 1280) setFolderSize(1.12);
            else setFolderSize(1.32);
        };
        updateSize();
        window.addEventListener("resize", updateSize);
        return () => window.removeEventListener("resize", updateSize);
    }, []);

    const activeCustomer = useMemo(() => CUSTOMERS[selectedIndex] ?? CUSTOMERS[0], [selectedIndex]);

    const handleStep = (delta) => {
        setSelectedIndex((prev) => (prev + delta + CUSTOMERS.length) % CUSTOMERS.length);
    };

    return (
        <section className="relative overflow-x-clip border-t border-slate-200 bg-gradient-to-b from-[#F8FAFC] via-white to-slate-50 py-14 sm:py-18">
            {/* Background Subtle Grid Accents */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />

            <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-10">
                {/* Section Heading */}
                <div className="mx-auto max-w-3xl text-center space-y-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider text-red-700 shadow-2xs">
                        <Sparkles className="h-3.5 w-3.5 text-red-700" />
                        <span>Trusted by Courier Aggregators &amp; Logistics Franchises</span>
                    </div>

                    <h2 className="font-sans font-extrabold text-slate-950 text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.14]">
                        Our Customers.
                        <span className="text-[#D8331F]">Their Real Experience.</span>
                    </h2>

                    <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 font-medium">
                        Hear how regional courier aggregators, franchise networks, and multi-channel shippers scale operations with our white-label logistics operating system.
                    </p>
                </div>

                {/* ── 4 TRUST STATS BAR ── */}
                <div className="space-y-2.5 max-w-5xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                        {TRUST_STATS.map((stat, idx) => (
                            <div
                                key={idx}
                                className="bg-white border border-slate-200/90 rounded-2xl p-3.5 text-center shadow-2xs hover:border-slate-300 transition-colors"
                            >
                                <span className="text-2xl sm:text-3xl font-mono font-extrabold text-[#D8331F] block">
                                    {stat.value}
                                </span>
                                <span className="text-xs font-bold text-slate-900 mt-0.5 block">
                                    {stat.label}
                                </span>
                                <span className="text-[10px] text-slate-500 font-medium block">
                                    {stat.sub}
                                </span>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-[11px] text-slate-500 font-medium">
                        *Based on internal AI Shyp platform metrics &amp;{" "}
                        <a href="/success-stories" className="text-[#D8331F] font-semibold underline underline-offset-2 hover:text-[#b32312]">
                            verified partner case studies
                        </a>
                        .
                    </p>
                </div>

                {/* ── 3-COLUMN LAYOUT: LEFT FOLDER | CENTER BOX | RIGHT FOLDER ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-center">
                    {/* LEFT FOLDER */}
                    <div className="order-2 lg:order-1 lg:col-span-3 flex flex-col items-center justify-end pt-24 pb-2">
                        <Folder
                            label="Aggregators (4)"
                            color="#D8331F"
                            paperColor="#ffffff"
                            mode="flap"
                            variant="solid"
                            layout="stack"
                            tabPosition="left"
                            theme="light"
                            size={folderSize}
                            open={leftOpen}
                            closeOnOutsideClick={false}
                            zoomOnClick={false}
                            draggable={true}
                            peek={true}
                            tilt={0.18}
                            onOpenChange={(nextOpen) => setLeftOpen(nextOpen)}
                            onItemClick={(_, idx) => {
                                const customerIdx = LEFT_INDICES[idx];
                                if (customerIdx !== undefined) setSelectedIndex(customerIdx);
                            }}
                        >
                            {LEFT_INDICES.map((customerIdx) => (
                                <FolderPaperCard
                                    key={CUSTOMERS[customerIdx].name}
                                    customer={CUSTOMERS[customerIdx]}
                                    isSelected={selectedIndex === customerIdx}
                                />
                            ))}
                        </Folder>

                        <div className="mt-4 flex items-center gap-1.5 text-[11px] font-mono text-slate-500 text-center">
                            <FolderOpen className="w-3.5 h-3.5 text-[#D8331F] shrink-0" />
                            <span>Aggregator Reviews</span>
                        </div>
                    </div>

                    {/* CENTER FULL CUSTOMER SPOTLIGHT BOX */}
                    <div className="order-1 lg:order-2 lg:col-span-6 space-y-3.5">
                        <AnimatePresence mode="wait">
                            <motion.article
                                key={activeCustomer.name}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.25 }}
                                className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-md space-y-5"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                                    <div className="flex items-center gap-3.5">
                                        <BrandLogo customer={activeCustomer} size="lg" />
                                        <div>
                                            <h3 className="text-lg sm:text-xl font-extrabold text-slate-950 leading-snug">
                                                {activeCustomer.name}
                                            </h3>
                                            <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                                                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                                <span>{activeCustomer.location}</span>
                                                <span>•</span>
                                                <span>{activeCustomer.category}</span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2.5 flex-wrap">
                                        <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-slate-100 text-slate-700 border border-slate-200/70">
                                            {activeCustomer.featureBadge}
                                        </span>
                                        <div role="img" className="flex items-center gap-0.5 shrink-0" aria-label={`${activeCustomer.rating} Star Rating`}>
                                            {[...Array(activeCustomer.rating)].map((_, i) => (
                                                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="hidden sm:flex w-9 h-9 rounded-full bg-red-50 items-center justify-center shrink-0 mt-0.5">
                                        <Quote className="w-4 h-4 text-[#D8331F]" />
                                    </div>
                                    <p className="text-sm sm:text-base leading-relaxed text-slate-700 font-medium italic">
                                        &ldquo;{activeCustomer.feedback}&rdquo;
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                                    <div className="bg-red-50/80 border border-red-100 rounded-xl px-3.5 py-2 inline-flex items-center gap-2.5">
                                        <span className="text-sm font-mono font-extrabold text-red-700">
                                            {activeCustomer.metricValue}
                                        </span>
                                        <span className="text-xs text-slate-600 font-semibold">
                                            {activeCustomer.metricLabel}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => handleStep(-1)}
                                            aria-label="Previous customer"
                                            className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                                        >
                                            <ChevronLeft className="w-4 h-4" />
                                        </button>
                                        <span className="text-xs font-mono font-bold text-slate-500 px-1">
                                            {selectedIndex + 1} / {CUSTOMERS.length}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => handleStep(1)}
                                            aria-label="Next customer"
                                            className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                                        >
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        </AnimatePresence>

                        {/* Quick Customer Pills */}
                        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                            {CUSTOMERS.map((c, idx) => {
                                const active = idx === selectedIndex;
                                return (
                                    <button
                                        key={c.name}
                                        type="button"
                                        onClick={() => setSelectedIndex(idx)}
                                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                                            active
                                                ? "bg-slate-900 text-white shadow-sm"
                                                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                                        }`}
                                    >
                                        {c.name}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* RIGHT FOLDER */}
                    <div className="order-3 lg:col-span-3 flex flex-col items-center justify-end pt-20 pb-2">
                        <Folder
                            label="3PL & D2C (3)"
                            color="#101B3D"
                            paperColor="#ffffff"
                            mode="flap"
                            variant="solid"
                            layout="stack"
                            tabPosition="right"
                            theme="light"
                            size={folderSize}
                            open={rightOpen}
                            closeOnOutsideClick={false}
                            zoomOnClick={false}
                            draggable={true}
                            peek={true}
                            tilt={0.18}
                            onOpenChange={(nextOpen) => setRightOpen(nextOpen)}
                            onItemClick={(_, idx) => {
                                const customerIdx = RIGHT_INDICES[idx];
                                if (customerIdx !== undefined) setSelectedIndex(customerIdx);
                            }}
                        >
                            {RIGHT_INDICES.map((customerIdx) => (
                                <FolderPaperCard
                                    key={CUSTOMERS[customerIdx].name}
                                    customer={CUSTOMERS[customerIdx]}
                                    isSelected={selectedIndex === customerIdx}
                                />
                            ))}
                        </Folder>

                        <div className="mt-4 flex items-center gap-1.5 text-[11px] font-mono text-slate-500 text-center">
                            <FolderOpen className="w-3.5 h-3.5 text-[#101B3D] shrink-0" />
                            <span>Franchise &amp; D2C Reviews</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
