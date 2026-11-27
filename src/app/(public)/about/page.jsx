
"use client";

import React from "react";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    ShieldCheck,
    Zap,
    Users,
    Target,
    Eye,
    HeartHandshake,
    Wallet,
    TrendingUp,
    Globe,
    CheckCircle2,
    Sparkles,
    LockKeyhole,
    Lightbulb,
    Handshake,
    Fingerprint,
} from "lucide-react";

const values = [
    {
        icon: ShieldCheck,
        title: "Trust & Security",
        description:
            "We believe financial services should be secure, reliable, and built around customer confidence.",
    },
    {
        icon: Zap,
        title: "Innovation",
        description:
            "We continuously explore smarter digital solutions to make financial experiences simpler.",
    },
    {
        icon: Users,
        title: "Customer First",
        description:
            "Our focus is on creating convenient experiences that put customer needs at the center.",
    },
    {
        icon: HeartHandshake,
        title: "Transparency",
        description:
            "We value honest communication, clarity, and responsible digital financial services.",
    },
];

const features = [
    "Simple digital financial experiences",
    "Convenient access to financial services",
    "Technology-driven solutions",
    "Customer-focused approach",
];

const highlights = [
    {
        icon: Zap,
        title: "Convenience",
        description: "Simple experiences",
    },
    {
        icon: ShieldCheck,
        title: "Reliability",
        description: "Trust-focused approach",
    },
    {
        icon: Fingerprint,
        title: "Technology",
        description: "Digital-first solutions",
    },
    {
        icon: Handshake,
        title: "Partnership",
        description: "Business-focused approach",
    },
];

export default function AboutPage() {
    return (
        <main className="relative min-h-screen overflow-hidden text-[#151D35]">

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -left-37.5 top-40 -z-10 h-100 w-100 rounded-full bg-[#3D346B]/10 blur-[130px]" />
            <div className="pointer-events-none absolute -right-37.5 top-162.5 -z-10 h-112.5 w-112.5 rounded-full bg-[#B11D5B]/10 blur-[140px]" />
            <div className="pointer-events-none absolute bottom-125 left-1/3 -z-10 h-72 w-72 rounded-full bg-[#F0ECF7]/80 blur-[110px]" />

            {/* Hero Section */}
            <section className="relative px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:px-12 lg:pt-44">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-16">

                    {/* Hero Content */}
                    <div className="relative z-10">

                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#3D346B]/10 bg-white/75 px-4 py-2 text-sm font-semibold text-[#3D346B] shadow-sm backdrop-blur-xl">
                            <Sparkles size={16} className="text-[#B11D5B]" />
                            About BankFiPay
                        </div>

                        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                            Making Digital Finance
                            <span className="mt-2 block bg-linear-to-r from-[#3D346B] via-[#70406F] to-[#B11D5B] bg-clip-text text-transparent">
                                Simple & Smarter
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                            BankFiPay is focused on making digital financial
                            experiences more accessible, convenient, and
                            straightforward through technology-driven solutions.
                        </p>

                        {/* <div className="mt-9 flex flex-wrap gap-4">

                            <Link
                                href="/#services"
                                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3D346B] to-[#B11D5B] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#3D346B]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#B11D5B]/25"
                            >
                                Explore Services
                                <ArrowRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>

                            <Link
                                href="/#contact"
                                className="inline-flex items-center gap-2 rounded-full border border-[#3D346B]/15 bg-white/80 px-7 py-3.5 text-sm font-bold text-[#3D346B] shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#B11D5B]/30 hover:bg-[#FCEAF1] hover:text-[#B11D5B]"
                            >
                                Contact Us
                                <ArrowUpRight size={17} />
                            </Link>
                        </div> */}

                        {/* Trust Points */}
                        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4">
                            {[
                                "Customer Focused",
                                "Digital Innovation",
                                "Convenient Solutions",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-2 text-xs font-semibold text-slate-500 sm:text-sm"
                                >
                                    <CheckCircle2
                                        size={16}
                                        className="shrink-0 text-[#B11D5B]"
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative mx-auto w-full max-w-xl">

                        <div className="pointer-events-none absolute -left-10 top-10 h-48 w-48 rounded-full bg-[#3D346B]/15 blur-[90px]" />
                        <div className="pointer-events-none absolute -bottom-10 right-0 h-52 w-52 rounded-full bg-[#B11D5B]/15 blur-[100px]" />

                        <div className="relative rounded-4xl border border-white/80 bg-white/70 p-5 shadow-[0_25px_90px_rgba(61,52,107,0.12)] backdrop-blur-2xl sm:p-8">

                            {/* Dashboard Header */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">
                                        Welcome to
                                    </p>
                                    <h2 className="mt-1 text-2xl font-extrabold tracking-tight">
                                        BankFi
                                        <span className="text-[#B11D5B]">Pay</span>
                                    </h2>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#3D346B]/10 bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#3D346B]">
                                    <Wallet size={25} />
                                </div>
                            </div>

                            {/* Main Visual Card */}
                            <div className="relative mt-8 overflow-hidden rounded-[26px] bg-linear-to-br from-[#3D346B] via-[#554074] to-[#B11D5B] p-6 text-white shadow-xl shadow-[#3D346B]/20 sm:p-8">

                                <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10 bg-white/5" />
                                <div className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full border border-white/10 bg-white/5" />

                                <div className="relative flex items-center justify-between">
                                    <span className="text-sm font-medium text-white/75">
                                        Digital Finance
                                    </span>
                                    <ShieldCheck size={25} />
                                </div>

                                <h3 className="relative mt-10 text-3xl font-extrabold tracking-tight sm:text-4xl">
                                    Finance,
                                    <br />
                                    Simplified.
                                </h3>

                                <p className="relative mt-4 max-w-xs text-sm leading-7 text-white/80">
                                    Building convenient digital financial
                                    experiences with technology.
                                </p>

                                <div className="relative mt-8 flex items-center gap-2 text-sm font-semibold">
                                    <CheckCircle2 size={18} />
                                    Technology-driven solutions
                                </div>
                            </div>

                            {/* Highlight Cards */}
                            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
                                {highlights.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.title}
                                            className="group rounded-2xl border border-[#3D346B]/5 bg-white/85 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B11D5B]/20 hover:shadow-lg hover:shadow-[#3D346B]/5"
                                        >
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#3D346B] transition-colors duration-300 group-hover:text-[#B11D5B]">
                                                <Icon size={20} />
                                            </div>

                                            <p className="mt-3 text-sm font-bold text-[#151D35]">
                                                {item.title}
                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">
                                                {item.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -right-3 top-24 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:flex lg:-right-8">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCEAF1] text-[#B11D5B]">
                                <LockKeyhole size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[#151D35]">
                                    Trust & Security
                                </p>
                                <p className="mt-0.5 text-[11px] text-slate-500">
                                    Built around confidence
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who We Are Section */}
            <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

                    {/* Left Card */}
                    <div className="relative">
                        <div className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 rounded-full bg-[#3D346B]/10 blur-[80px]" />

                        <div className="relative rounded-[30px] border border-white/80 bg-white/75 p-7 shadow-[0_20px_65px_rgba(61,52,107,0.09)] backdrop-blur-xl sm:p-10">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#3D346B]">
                                <Globe size={28} />
                            </div>

                            <h3 className="mt-7 text-2xl font-extrabold leading-snug sm:text-3xl">
                                Digital Finance for a Connected World
                            </h3>

                            <p className="mt-5 leading-8 text-slate-600">
                                We aim to bridge the gap between technology
                                and everyday financial needs by creating
                                digital experiences that are easy to understand
                                and convenient to use.
                            </p>

                            <div className="my-7 h-px bg-linear-to-r from-[#3D346B]/20 via-[#B11D5B]/20 to-transparent" />

                            <div className="space-y-5">
                                {features.map((feature) => (
                                    <div
                                        key={feature}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FCEAF1] text-[#B11D5B]">
                                            <CheckCircle2 size={17} />
                                        </div>

                                        <span className="text-sm font-semibold text-slate-700">
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div>
                        <span className="text-sm font-bold uppercase tracking-[3px] text-[#B11D5B]">
                            Who We Are
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            Empowering People Through
                            <span className="block bg-linear-to-r from-[#3D346B] to-[#B11D5B] bg-clip-text text-transparent">
                                Digital Finance
                            </span>
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            At BankFiPay, we believe technology can make
                            financial services easier to access and simpler
                            to use. Our approach combines digital innovation,
                            user-friendly experiences, and a commitment to
                            building dependable solutions.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            We strive to make everyday digital financial
                            interactions more convenient for individuals,
                            businesses, and service partners.
                        </p>

                        <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[#3D346B]/10 bg-white/65 p-4 shadow-sm backdrop-blur-xl">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#B11D5B]">
                                <TrendingUp size={23} />
                            </div>

                            <div>
                                <h4 className="font-bold">
                                    Driven by Innovation
                                </h4>
                                <p className="mt-1 text-sm text-slate-500">
                                    Building better digital experiences.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission and Vision */}
            <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-14 text-center">
                        <span className="text-sm font-bold uppercase tracking-[3px] text-[#B11D5B]">
                            Our Purpose
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                            What Drives
                            <span className="bg-linear-to-r from-[#3D346B] to-[#B11D5B] bg-clip-text text-transparent">
                                {" "}Us
                            </span>
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
                            Our mission and vision guide the way we build
                            meaningful digital financial experiences.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">

                        {/* Mission */}
                        <div className="group relative overflow-hidden rounded-[30px] border border-white/80 bg-white/75 p-8 shadow-[0_15px_50px_rgba(61,52,107,0.07)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#3D346B]/15 hover:shadow-[0_25px_60px_rgba(61,52,107,0.13)] sm:p-10">

                            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#F0ECF7] blur-3xl transition-all group-hover:bg-[#FCEAF1]" />

                            <div className="relative">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#3D346B] transition-all duration-300 group-hover:text-[#B11D5B]">
                                    <Target size={29} />
                                </div>

                                <p className="mt-8 text-xs font-bold uppercase tracking-[2px] text-[#B11D5B]">
                                    Our Commitment
                                </p>

                                <h3 className="mt-2 text-2xl font-extrabold">
                                    Our Mission
                                </h3>

                                <p className="mt-4 max-w-lg leading-8 text-slate-600">
                                    To simplify digital financial experiences
                                    through accessible technology, convenient
                                    solutions, and a customer-focused approach.
                                </p>

                                <div className="mt-7 flex items-center gap-2 text-sm font-bold text-[#3D346B]">
                                    <CheckCircle2 size={18} className="text-[#B11D5B]" />
                                    Simplicity through technology
                                </div>
                            </div>
                        </div>

                        {/* Vision */}
                        <div className="group relative overflow-hidden rounded-[30px] border border-white/80 bg-white/75 p-8 shadow-[0_15px_50px_rgba(61,52,107,0.07)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#B11D5B]/15 hover:shadow-[0_25px_60px_rgba(177,29,91,0.12)] sm:p-10">

                            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#FCEAF1] blur-3xl transition-all group-hover:bg-[#F0ECF7]" />

                            <div className="relative">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-[#FCEAF1] to-[#F0ECF7] text-[#B11D5B] transition-all duration-300 group-hover:text-[#3D346B]">
                                    <Eye size={29} />
                                </div>

                                <p className="mt-8 text-xs font-bold uppercase tracking-[2px] text-[#B11D5B]">
                                    Our Aspiration
                                </p>

                                <h3 className="mt-2 text-2xl font-extrabold">
                                    Our Vision
                                </h3>

                                <p className="mt-4 max-w-lg leading-8 text-slate-600">
                                    To contribute to a digitally connected
                                    financial ecosystem where technology helps
                                    make financial services more convenient
                                    and accessible.
                                </p>

                                <div className="mt-7 flex items-center gap-2 text-sm font-bold text-[#3D346B]">
                                    <CheckCircle2 size={18} className="text-[#B11D5B]" />
                                    A connected digital future
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-14 text-center">
                        <span className="text-sm font-bold uppercase tracking-[3px] text-[#B11D5B]">
                            Our Values
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                            The Principles Behind
                            <span className="block bg-linear-to-r from-[#3D346B] to-[#B11D5B] bg-clip-text text-transparent">
                                BankFiPay
                            </span>
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
                            The values that shape our decisions, our solutions,
                            and the experiences we aim to deliver.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={value.title}
                                    className="group relative overflow-hidden rounded-[26px] border border-white/80 bg-white/70 p-7 shadow-[0_12px_40px_rgba(61,52,107,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#B11D5B]/20 hover:shadow-[0_20px_50px_rgba(61,52,107,0.12)]"
                                >
                                    <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#F0ECF7]/80 blur-3xl transition-all duration-300 group-hover:bg-[#FCEAF1]" />

                                    <div className="relative">
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#3D346B]/5 bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#3D346B] transition-all duration-300 group-hover:scale-110 group-hover:text-[#B11D5B]">
                                                <Icon size={25} />
                                            </div>

                                            <span className="text-3xl font-black text-[#3D346B]/10">
                                                0{index + 1}
                                            </span>
                                        </div>

                                        <h3 className="mt-7 text-lg font-extrabold text-[#151D35]">
                                            {value.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-500">
                                            {value.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

        </main>
    );
}
