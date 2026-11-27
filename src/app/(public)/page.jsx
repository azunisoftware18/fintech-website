
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Wallet,
    CreditCard,
    ShieldCheck,
    TrendingUp,
    CheckCircle2,
    CircleDollarSign,
    Landmark,
    Smartphone,
    Sparkles,
    MoreHorizontal,
    PiggyBank,
    Zap,
    Fingerprint,
    Send,
    Clock3,
    Headphones,
    LockKeyhole,
} from "lucide-react";

const features = [
    {
        icon: Wallet,
        title: "Digital Wallet",
        description:
            "Manage your money, view balances and track transactions from one convenient place.",
    },
    {
        icon: PiggyBank,
        title: "Smart Savings",
        description:
            "Organize your finances and keep track of your financial goals with ease.",
    },
    {
        icon: Send,
        title: "Money Transfers",
        description:
            "Experience convenient digital money transfer solutions for everyday needs.",
    },
    {
        icon: ShieldCheck,
        title: "Secure Banking",
        description:
            "Manage your financial activities through security-focused digital workflows.",
    },
];

const services = [
    {
        icon: Fingerprint,
        title: "AEPS Services",
        description:
            "Convenient Aadhaar-enabled banking services for accessible financial operations.",
        number: "01",
    },
    {
        icon: Wallet,
        title: "Payout Services",
        description:
            "Streamlined bank payout solutions for business payment requirements.",
        number: "02",
    },
    {
        icon: Zap,
        title: "Express Transfer",
        description:
            "Simple and convenient money transfer experiences for your customers.",
        number: "03",
    },
    {
        icon: Landmark,
        title: "Banking Services",
        description:
            "Digital banking solutions designed to simplify everyday financial operations.",
        number: "04",
    },
];

const benefits = [
    {
        icon: ShieldCheck,
        title: "Security Focused",
        description: "A security-conscious approach to digital financial operations.",
    },
    {
        icon: Zap,
        title: "Simple Experience",
        description: "Straightforward digital experiences for everyday activities.",
    },
    {
        icon: TrendingUp,
        title: "Business Ready",
        description: "Solutions designed to support growing business requirements.",
    },
    {
        icon: Headphones,
        title: "Customer Support",
        description: "Assistance to help you navigate our services.",
    },
];

function DashboardCard({ children, className = "" }) {
    return (
        <div
            className={`rounded-2xl border border-white/80 bg-white/85 shadow-[0_12px_35px_rgba(61,52,107,0.08)] backdrop-blur-xl ${className}`}
        >
            {children}
        </div>
    );
}

function WalletPreview() {
    return (
        <DashboardCard className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#151D35]">
                    Digital Wallet
                </p>
                <MoreHorizontal size={20} className="text-slate-400" />
            </div>

            <p className="mt-5 text-xs text-slate-500">Available balance</p>

            <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#151D35]">
                ₹3,402.00
            </h3>

            <div className="mt-5 flex items-end justify-between gap-2">
                <svg viewBox="0 0 150 55" className="w-1/2" fill="none">
                    <path
                        d="M2 42 L20 32 L35 37 L52 19 L68 29 L86 12 L102 20 L122 5 L148 10"
                        stroke="#B11D5B"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />
                    <path
                        d="M2 42 L20 32 L35 37 L52 19 L68 29 L86 12 L102 20 L122 5 L148 10 L148 55 L2 55Z"
                        fill="url(#walletGradient)"
                        opacity=".2"
                    />
                    <defs>
                        <linearGradient id="walletGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop stopColor="#B11D5B" />
                            <stop offset="1" stopColor="#B11D5B" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                </svg>

                <div className="relative h-20 w-32 -rotate-12 rounded-xl bg-linear-to-br from-[#3D346B] to-[#B11D5B] p-3 shadow-lg shadow-[#3D346B]/20">
                    <div className="h-4 w-6 rounded bg-white/40" />
                    <div className="absolute bottom-3 right-3 h-4 w-4 rounded-full bg-amber-300" />
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F0ECF7] px-3 py-2.5">
                <span className="text-xs font-semibold text-[#3D346B]">
                    Wallet Overview
                </span>
                <ArrowUpRight size={15} className="text-[#B11D5B]" />
            </div>
        </DashboardCard>
    );
}

function SavingsPreview() {
    return (
        <DashboardCard className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#151D35]">
                    Smart Savings
                </p>
                <PiggyBank size={18} className="text-[#B11D5B]" />
            </div>

            <div
                className="mx-auto mt-5 flex h-24 w-24 items-center justify-center rounded-full"
                style={{
                    background:
                        "conic-gradient(#B11D5B 0% 65%, #3D346B 65% 90%, #edf0f4 90% 100%)",
                }}
            >
                <div className="flex h-17 w-17 flex-col items-center justify-center rounded-full bg-white">
                    <span className="text-xs font-extrabold text-[#151D35]">
                        65%
                    </span>
                    <span className="text-[9px] text-slate-400">Goal</span>
                </div>
            </div>

            <div className="mt-5 space-y-3">
                <div>
                    <div className="flex justify-between text-[10px]">
                        <span className="font-semibold text-slate-600">
                            Travel Fund
                        </span>
                        <span className="text-slate-400">70%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-slate-100">
                        <div className="h-full w-[70%] rounded-full bg-[#3D346B]" />
                    </div>
                </div>

                <div>
                    <div className="flex justify-between text-[10px]">
                        <span className="font-semibold text-slate-600">
                            Saving Fund
                        </span>
                        <span className="text-slate-400">45%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-slate-100">
                        <div className="h-full w-[45%] rounded-full bg-[#B11D5B]" />
                    </div>
                </div>
            </div>
        </DashboardCard>
    );
}

function TransactionsPreview() {
    const transactions = [
        {
            name: "Merchant Payment",
            date: "Today, 10:30 AM",
            amount: "14.00",
            icon: CreditCard,
        },
        {
            name: "Money Transfer",
            date: "Today, 09:15 AM",
            amount: "13.00",
            icon: Send,
        },
        {
            name: "Business Payment",
            date: "Yesterday",
            amount: "12.00",
            icon: Landmark,
        },
        {
            name: "Wallet Credit",
            date: "Yesterday",
            amount: "10.05",
            icon: Wallet,
        },
    ];

    return (
        <DashboardCard className="p-4 sm:p-5">
            <div className="mb-5 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#151D35]">
                    Recent Transactions
                </h3>
                <MoreHorizontal size={19} className="text-slate-400" />
            </div>

            <div className="space-y-5">
                {transactions.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.name}
                            className="flex items-center justify-between gap-2"
                        >
                            <div className="flex items-center gap-2.5">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#3D346B]">
                                    <Icon size={16} />
                                </div>

                                <div>
                                    <p className="text-[11px] font-semibold text-[#151D35]">
                                        {item.name}
                                    </p>
                                    <p className="mt-1 text-[9px] text-slate-400">
                                        {item.date}
                                    </p>
                                </div>
                            </div>

                            <span className="text-[11px] font-bold text-[#B11D5B]">
                                +₹{item.amount}
                            </span>
                        </div>
                    );
                })}
            </div>
        </DashboardCard>
    );
}

function SpendPreview() {
    const categories = [
        ["Bills", "#3D346B"],
        ["Funds", "#B11D5B"],
        ["Spend", "#D69AB5"],
        ["Other", "#C7C0DD"],
    ];

    return (
        <DashboardCard className="p-5">
            <h3 className="text-sm font-bold text-[#151D35]">
                Monthly Spend
            </h3>

            <div className="mt-5 flex items-center gap-4">
                <div
                    className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full"
                    style={{
                        background:
                            "conic-gradient(#3D346B 0% 35%, #B11D5B 35% 65%, #D69AB5 65% 82%, #C7C0DD 82% 100%)",
                    }}
                >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white">
                        <CircleDollarSign size={25} className="text-[#3D346B]" />
                    </div>
                </div>

                <div className="space-y-2.5">
                    {categories.map(([label, color]) => (
                        <div
                            key={label}
                            className="flex items-center gap-2 text-[10px] text-slate-500"
                        >
                            <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: color }}
                            />
                            {label}
                        </div>
                    ))}
                </div>
            </div>
        </DashboardCard>
    );
}

function GrowthPreview() {
    return (
        <DashboardCard className="p-5">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#151D35]">
                    Savings Growth
                </h3>
                <TrendingUp size={17} className="text-[#B11D5B]" />
            </div>

            <div className="mt-5">
                <svg viewBox="0 0 280 145" className="w-full" fill="none">
                    {[25, 55, 85, 115].map((y) => (
                        <path
                            key={y}
                            d={`M10 ${y} H270`}
                            stroke="#EDF0F4"
                            strokeWidth="1"
                        />
                    ))}

                    <path
                        d="M10 110 C40 80 55 65 85 82 S125 70 145 54 S190 62 215 35 S245 27 270 8"
                        stroke="#3D346B"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />

                    <path
                        d="M10 123 C40 100 60 90 85 100 S120 83 145 76 S190 65 215 52 S250 35 270 27"
                        stroke="#B11D5B"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />

                    <path
                        d="M10 110 C40 80 55 65 85 82 S125 70 145 54 S190 62 215 35 S245 27 270 8 V125 H10Z"
                        fill="#3D346B"
                        opacity=".08"
                    />
                </svg>

                <div className="flex justify-between text-[9px] text-slate-400">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                </div>
            </div>
        </DashboardCard>
    );
}

export default function Home() {
    return (
        <main className="relative w-full overflow-hidden bg-transparent text-[#151D35]">

            {/* Global Page Decorations */}
            <div className="pointer-events-none absolute -left-37.5 top-40 -z-10 h-96 w-96 rounded-full bg-[#3D346B]/10 blur-[130px]" />
            <div className="pointer-events-none absolute -right-37.5 top-175 -z-10 h-96 w-96 rounded-full bg-[#B11D5B]/10 blur-[130px]" />

            {/* HERO SECTION */}
            <section className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40 lg:min-h-205 lg:px-12 lg:pb-24 lg:pt-44">
                <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#F0ECF7]/50 via-transparent to-[#FCEAF1]/50" />

                <div className="relative z-10 mx-auto grid max-w-375 items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">

                    {/* Hero Content */}
                    <div className="max-w-2xl">
                        

                        <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] text-[#151D35] sm:text-5xl lg:text-[66px]">
                            Smart finance,
                            <span className="block bg-linear-to-r from-[#3D346B] via-[#70406F] to-[#B11D5B] bg-clip-text text-transparent">
                                made simple.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
                            Discover convenient digital financial solutions
                            designed to simplify everyday banking and help
                            businesses move forward with confidence.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-4">
                            <Link
                                href="#contact"
                                className="group inline-flex h-13 items-center gap-3 rounded-full bg-linear-to-r from-[#3D346B] to-[#B11D5B] px-8 text-sm font-bold text-white shadow-lg shadow-[#3D346B]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#B11D5B]/20"
                            >
                                Get Started
                                <ArrowRight
                                    size={17}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>

                            <Link
                                href="#services"
                                className="inline-flex h-13 items-center gap-2 rounded-full border border-[#3D346B]/15 bg-white/75 px-7 text-sm font-semibold text-[#3D346B] shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#B11D5B]/30 hover:bg-[#FCEAF1]"
                            >
                                Explore Services
                                <ArrowUpRight size={16} />
                            </Link>
                        </div>

                        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 text-xs font-semibold text-slate-500">
                            <span className="flex items-center gap-2">
                                <ShieldCheck size={17} className="text-[#3D346B]" />
                                Security Focused
                            </span>

                            <span className="flex items-center gap-2">
                                <Zap size={17} className="text-[#B11D5B]" />
                                Simple Experience
                            </span>
                        </div>
                    </div>

                    {/* Dashboard Composition */}
                    <div className="relative mx-auto w-full max-w-170">
                        <div className="pointer-events-none absolute -left-10 top-20 h-60 w-60 rounded-full bg-[#3D346B]/15 blur-[100px]" />
                        <div className="pointer-events-none absolute -bottom-10 right-0 h-60 w-60 rounded-full bg-[#B11D5B]/15 blur-[100px]" />

                        <div className="relative grid grid-cols-2 items-start gap-3 sm:gap-4 lg:grid-cols-3">
                            <div className="space-y-3">
                                <WalletPreview />
                                <SavingsPreview />
                            </div>

                            <div className="space-y-3 pt-7">
                                <TransactionsPreview />
                                <SpendPreview />
                            </div>

                            <div className="col-span-2 grid grid-cols-2 gap-3 sm:col-span-2 lg:col-span-1 lg:grid-cols-1">
                                <div className="rounded-2xl border border-white/80 bg-white/85 p-4 shadow-[0_12px_35px_rgba(61,52,107,0.08)] backdrop-blur-xl">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-[#151D35]">
                                            Account Overview
                                        </span>
                                        <TrendingUp size={17} className="text-[#B11D5B]" />
                                    </div>

                                    <h3 className="mt-4 text-xl font-extrabold text-[#151D35]">
                                        ₹1,580.00
                                    </h3>

                                    <p className="mt-1 text-[10px] font-semibold text-[#B11D5B]">
                                        Illustrative preview
                                    </p>

                                    <div className="mt-3 h-1.5 rounded-full bg-slate-100">
                                        <div className="h-full w-[75%] rounded-full bg-linear-to-r from-[#3D346B] to-[#B11D5B]" />
                                    </div>
                                </div>

                                <GrowthPreview />
                            </div>
                        </div>

                        {/* Floating Security Badge */}
                        
                    </div>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <section id="features" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#B11D5B]">
                            Powerful Features
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                            Everything Designed Around
                            <span className="block bg-linear-to-r from-[#3D346B] to-[#B11D5B] bg-clip-text text-transparent">
                                Your Financial Needs
                            </span>
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                            Explore intuitive digital features that make
                            managing financial activities more convenient.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="group relative overflow-hidden rounded-[26px] border border-white/80 bg-white/70 p-7 shadow-[0_10px_35px_rgba(61,52,107,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#B11D5B]/20 hover:shadow-[0_20px_45px_rgba(61,52,107,0.12)]"
                                >
                                    <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#F0ECF7] blur-3xl transition-colors group-hover:bg-[#FCEAF1]" />

                                    <div className="relative">
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#3D346B] transition-all duration-300 group-hover:scale-110 group-hover:text-[#B11D5B]">
                                                <Icon size={25} />
                                            </div>
                                            <span className="text-3xl font-black text-[#3D346B]/10">
                                                0{index + 1}
                                            </span>
                                        </div>

                                        <h3 className="mt-7 text-lg font-extrabold">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-500">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* SERVICES SECTION */}
            <section id="services" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#B11D5B]">
                                What We Offer
                            </span>

                            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                                Explore Our Services
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                                Digital financial solutions designed to support
                                convenient banking and business operations.
                            </p>
                        </div>

                        
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.number}
                                    className="group relative overflow-hidden rounded-[26px] border border-white/80 bg-white/75 p-7 shadow-[0_10px_35px_rgba(61,52,107,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#B11D5B]/20 hover:shadow-[0_20px_45px_rgba(61,52,107,0.12)]"
                                >
                                    <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-[#F0ECF7] blur-3xl transition-colors group-hover:bg-[#FCEAF1]" />

                                    <div className="relative">
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#3D346B] transition-colors group-hover:text-[#B11D5B]">
                                                <Icon size={25} />
                                            </div>
                                            <span className="text-3xl font-black text-[#3D346B]/10">
                                                {service.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-7 text-lg font-extrabold">
                                            {service.title}
                                        </h3>

                                        <p className="mt-3 min-h-21 text-sm leading-7 text-slate-500">
                                            {service.description}
                                        </p>

                                        {/* <Link
                                            href="/services"
                                            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#3D346B] transition-all group-hover:gap-3 group-hover:text-[#B11D5B]"
                                        >
                                            Learn More
                                            <ArrowUpRight size={16} />
                                        </Link> */}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div>
                        <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#B11D5B]">
                            Why BankFiPay
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            A Better Approach to
                            <span className="block bg-linear-to-r from-[#3D346B] to-[#B11D5B] bg-clip-text text-transparent">
                                Digital Finance
                            </span>
                        </h2>

                        <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
                            We focus on creating convenient digital financial
                            experiences through thoughtful technology,
                            straightforward workflows, and customer-focused
                            solutions.
                        </p>

                        <div className="mt-8 space-y-4">
                            {[
                                "Easy-to-understand digital experiences",
                                "Convenient financial service workflows",
                                "Technology-focused approach",
                                "Business and customer-oriented solutions",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2 size={19} className="shrink-0 text-[#B11D5B]" />
                                    <span className="text-sm font-semibold text-slate-600">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/about"
                            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#3D346B] to-[#B11D5B] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#3D346B]/20 transition-all hover:-translate-y-1 hover:shadow-xl"
                        >
                            Discover Our Story
                            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>

                    <div className="relative">
                        <div className="pointer-events-none absolute -left-10 top-10 h-60 w-60 rounded-full bg-[#3D346B]/10 blur-[100px]" />
                        <div className="pointer-events-none absolute -bottom-10 right-0 h-60 w-60 rounded-full bg-[#B11D5B]/10 blur-[100px]" />

                        <div className="relative grid grid-cols-2 gap-4">
                            {benefits.map((benefit, index) => {
                                const Icon = benefit.icon;

                                return (
                                    <div
                                        key={benefit.title}
                                        className={`rounded-[26px] border border-white/80 bg-white/75 p-6 shadow-[0_12px_35px_rgba(61,52,107,0.07)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                                            index % 2 === 1 ? "translate-y-7" : ""
                                        }`}
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#F0ECF7] to-[#FCEAF1] text-[#3D346B]">
                                            <Icon size={23} />
                                        </div>

                                        <h3 className="mt-5 text-base font-extrabold">
                                            {benefit.title}
                                        </h3>

                                        <p className="mt-2 text-xs leading-6 text-slate-500">
                                            {benefit.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section id="contact" className="scroll-mt-24 px-5 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-28">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl bg-linear-to-r from-[#3D346B] via-[#70406F] to-[#B11D5B] px-7 py-16 text-center shadow-[0_25px_70px_rgba(61,52,107,0.22)] sm:px-12 lg:py-20">
                    <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full border border-white/10 bg-white/5 blur-2xl" />
                    <div className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10 bg-white/10 blur-3xl" />

                    <div className="relative mx-auto max-w-3xl">
                        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-xl">
                            <Sparkles size={26} />
                        </div>

                        <p className="text-xs font-bold uppercase tracking-[3px] text-white/75">
                            Let's Build Together
                        </p>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                            Ready to Simplify
                            <span className="block text-white/80">
                                Your Financial Journey?
                            </span>
                        </h2>

                        <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/80 sm:text-base">
                            Connect with BankFiPay and discover digital
                            financial solutions designed around your needs.
                        </p>

                        <Link
                            href="/contact"
                            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-extrabold text-[#3D346B] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#FCEAF1] hover:shadow-2xl"
                        >
                            Get in Touch
                            <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
