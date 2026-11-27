
"use client";

import React from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    Fingerprint,
    Wallet,
    Zap,
    Send,
    ShieldCheck,
    Clock,
    CheckCircle2,
    Smartphone,
    Headphones,
} from "lucide-react";

const services = [
    {
        id: "01",
        title: "AEPS Services",
        subtitle: "Aadhaar Enabled Payment System",
        description:
            "Provide convenient banking services through Aadhaar authentication. Enable customers to access essential banking services through your network.",
        icon: Fingerprint,
        features: [
            "Cash Withdrawal",
            "Balance Enquiry",
            "Mini Statement",
            "Aadhaar Based Authentication",
        ],
    },
    {
        id: "02",
        title: "Payout Services",
        subtitle: "Fast & Secure Bank Payouts",
        description:
            "Transfer funds directly to beneficiary bank accounts with a streamlined payout solution designed for businesses and platforms.",
        icon: Wallet,
        features: [
            "IMPS Transfers",
            "NEFT Transfers",
            "RTGS Transfers",
            "Transaction Tracking",
        ],
    },
    {
        id: "03",
        title: "Express Transfer",
        subtitle: "Quick Money Transfer Solutions",
        description:
            "Simplify domestic money transfers with a smooth and convenient platform built to support fast transactions.",
        icon: Zap,
        features: [
            "Quick Transfers",
            "Easy Transaction Flow",
            "Secure Processing",
            "Transaction Status",
        ],
    },
    {
        id: "04",
        title: "Money Transfer",
        subtitle: "Domestic Remittance Solutions",
        description:
            "Offer convenient domestic money transfer facilities with a reliable platform for your customers and business partners.",
        icon: Send,
        features: [
            "Beneficiary Management",
            "Bank Account Transfers",
            "Transaction History",
            "Easy Payment Process",
        ],
    },
];

const benefits = [
    {
        icon: ShieldCheck,
        title: "Secure Transactions",
        description:
            "Designed with security-focused transaction processing and reliable workflows.",
    },
    {
        icon: Clock,
        title: "Fast Processing",
        description:
            "Streamlined payment operations to help businesses save time.",
    },
    {
        icon: Smartphone,
        title: "Easy Integration",
        description:
            "Convenient digital solutions for businesses and service providers.",
    },
    {
        icon: Headphones,
        title: "Dedicated Support",
        description:
            "Get assistance when you need help with your banking services.",
    },
];

export default function ServicesPage() {
    return (
        <main className="relative min-h-screen overflow-hidden text-[#151D35]">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute left-0 top-40 -z-10 h-80 w-80 rounded-full bg-[#3D346B]/10 blur-[120px]" />
            <div className="pointer-events-none absolute right-0 top-150 -z-10 h-96 w-96 rounded-full bg-[#B11D5B]/10 blur-[130px]" />

            {/* Hero Section */}
            <section className="relative px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:px-10 lg:pt-44">
                <div className="pointer-events-none absolute left-0 top-20 -z-10 h-72 w-72 rounded-full bg-[#3D346B]/10 blur-[100px]" />
                <div className="pointer-events-none absolute right-0 top-32 -z-10 h-72 w-72 rounded-full bg-[#B11D5B]/10 blur-[100px]" />

                <div className="mx-auto max-w-7xl text-center">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#3D346B]/10 bg-white/70 px-4 py-2 shadow-sm backdrop-blur-xl">
                        <span className="h-2 w-2 rounded-full bg-[#B11D5B]" />
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#3D346B]">
                            Our Services
                        </span>
                    </div>

                    <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                        Banking Solutions
                        <span className="block bg-linear-to-r from-[#3D346B] via-[#70406F] to-[#B11D5B] bg-clip-text text-transparent">
                            Made Simple
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                        Explore BankFiPay&apos;s digital banking and payment
                        solutions. Simplify financial transactions and
                        empower your business with modern technology.
                    </p>

                    {/* <div className="mt-9 flex flex-wrap items-center justify-center gap-4">

                        <Link
                            href="#all-services"
                            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3D346B] to-[#B11D5B] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#3D346B]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#B11D5B]/20"
                        >
                            Explore Services
                            <ArrowUpRight
                                size={17}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </Link>

                        <Link
                            href="/contact"
                            className="rounded-full border border-[#3D346B]/15 bg-white/80 px-7 py-3.5 text-sm font-bold text-[#3D346B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B11D5B]/30 hover:bg-[#FCEAF1]"
                        >
                            Contact Us
                        </Link>
                    </div> */}

                    {/* Hero Highlights */}
                    <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium text-slate-500">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={17} className="text-[#B11D5B]" />
                            Digital Banking Solutions
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={17} className="text-[#B11D5B]" />
                            Business Focused
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={17} className="text-[#B11D5B]" />
                            Convenient Transactions
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section
                id="all-services"
                className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
            >
                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#B11D5B]">
                                What We Offer
                            </p>

                            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                                Our Core Services
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                                Powerful financial services designed to
                                simplify everyday banking and business
                                transactions.
                            </p>
                        </div>

                        <div className="hidden items-center gap-2 text-sm font-semibold text-slate-500 md:flex">
                            <CheckCircle2 size={18} className="text-[#B11D5B]" />
                            Reliable Digital Solutions
                        </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.id}
                                    className="group relative overflow-hidden rounded-[28px] border border-white/80 bg-white/75 p-7 shadow-[0_10px_40px_rgba(61,52,107,0.07)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#B11D5B]/20 hover:shadow-[0_20px_55px_rgba(61,52,107,0.14)] sm:p-9"
                                >
                                    {/* Card Glow */}
                                    <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#F0ECF7]/80 blur-3xl transition-all duration-500 group-hover:bg-[#FCEAF1]" />

                                    <div className="relative">

                                        <div className="mb-7 flex items-start justify-between">
                                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#3D346B]/5 bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] shadow-sm transition-transform duration-300 group-hover:scale-110">
                                                <Icon
                                                    size={30}
                                                    className="text-[#3D346B] transition-colors duration-300 group-hover:text-[#B11D5B]"
                                                    strokeWidth={1.8}
                                                />
                                            </div>

                                            <span className="text-4xl font-black text-[#3D346B]/[0.07] transition-colors group-hover:text-[#B11D5B]/10">
                                                {service.id}
                                            </span>
                                        </div>

                                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#B11D5B]">
                                            {service.subtitle}
                                        </p>

                                        <h3 className="text-2xl font-extrabold tracking-tight text-[#151D35]">
                                            {service.title}
                                        </h3>

                                        <p className="mt-4 text-sm leading-7 text-slate-500">
                                            {service.description}
                                        </p>

                                        <div className="my-7 h-px bg-linear-to-r from-[#3D346B]/20 via-[#B11D5B]/20 to-transparent" />

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            {service.features.map((feature) => (
                                                <div
                                                    key={feature}
                                                    className="flex items-center gap-2.5 text-sm font-medium text-slate-600"
                                                >
                                                    <CheckCircle2
                                                        size={17}
                                                        className="shrink-0 text-[#B11D5B]"
                                                    />
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>

                                        <Link
                                            href="/contact"
                                            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#3D346B] transition-all duration-300 group-hover:gap-3 hover:text-[#B11D5B]"
                                        >
                                            Learn More
                                            <ArrowUpRight size={17} />
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="relative px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
                <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B11D5B]/5 blur-[100px]" />

                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 text-center">
                        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#B11D5B]">
                            Why BankFiPay
                        </p>

                        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                            Built Around Your Business
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                            A modern platform focused on making financial
                            operations simpler, more convenient and accessible.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {benefits.map((benefit) => {
                            const Icon = benefit.icon;

                            return (
                                <div
                                    key={benefit.title}
                                    className="group rounded-3xl border border-white/80 bg-white/65 p-6 shadow-[0_8px_30px_rgba(61,52,107,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#B11D5B]/15 hover:shadow-[0_15px_35px_rgba(61,52,107,0.12)]"
                                >
                                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#3D346B]/5 bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#3D346B] transition-all duration-300 group-hover:text-[#B11D5B]">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="text-lg font-bold text-[#151D35]">
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-500">
                                        {benefit.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </main>
    );
}
