
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
    Menu,
    X,
    ArrowUpRight,
    Wallet,
} from "lucide-react";
import Image from "next/image";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Insights", href: "#contact" },
    ];

    // Handle scroll and minimize header
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Close mobile menu when scrolling
    useEffect(() => {
        setIsOpen(false);
    }, [isScrolled]);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 px-3 transition-all duration-300 sm:px-6 lg:px-10 ${isScrolled
                ? "pt-2 sm:pt-3"
                : "pt-4 sm:pt-5 lg:pt-7"
                }`}
        >
            <nav
                className={`relative mx-auto flex w-full max-w-375 items-center justify-between border border-white/70 bg-white/75 shadow-[0_8px_35px_rgba(40,70,100,0.08)] backdrop-blur-2xl transition-all duration-300 ${isScrolled
                    ? "min-h-12 rounded-2xl px-4 py-1.5 sm:px-6"
                    : "min-h-14 rounded-[22px] px-4 py-2 sm:rounded-full sm:px-7"
                    }`}
            >
                {/* Logo */}
                {/* Logo */}
                <Link
                    href="/"
                    className="group flex shrink-0 items-center"
                    onClick={() => setIsOpen(false)}
                >
                    <span
                        className={`relative block shrink-0 transition-all duration-300 ${isScrolled ? "h-12 w-20" : "h-16 w-24"
                            }`}
                    >
                        <Image
                            src="/logo.jpeg"
                            alt="FinFlow Logo"
                            fill
                            priority
                            sizes="80px"
                            className="object-contain"
                        />
                    </span>
                </Link>
                {/* Desktop Navigation */}
                <div className="hidden items-center gap-7 lg:flex xl:gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="relative py-2 text-sm font-semibold font-[Calibri] transition-colors duration-200 hover:text-[#4E98FF] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-[#8DBDEB] after:transition-all after:duration-300 hover:after:w-full"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:block">
    <Link
        href="#contact"
        className={`group flex items-center justify-center gap-2 rounded-full
            bg-linear-to-r from-[#3D346B] to-[#B11D5B]
            font-bold text-white
            shadow-md shadow-[#3D346B]/25
            transition-all duration-300
            hover:-translate-y-0.5
            hover:shadow-lg hover:shadow-[#B11D5B]/30
            ${isScrolled
                ? "h-10 px-5 text-xs"
                : "h-11 px-6 text-sm"
            }`}
    >
        Get Started
        <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
    </Link>
</div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/70 text-[#151D35] transition-all hover:bg-blue-50 lg:hidden"
                >
                    {isOpen ? (
                        <X size={22} />
                    ) : (
                        <Menu size={22} />
                    )}
                </button>

                {/* Mobile Navigation */}
                <div
                    className={`absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-2xl border border-white/80 bg-white/95 shadow-[0_15px_40px_rgba(40,70,100,0.14)] backdrop-blur-2xl transition-all duration-300 lg:hidden ${isOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-3 opacity-0"
                        }`}
                >
                    <div className="flex flex-col gap-1 p-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-blue-50 hover:text-[#79B6E7]"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="my-2 border-t border-slate-100" />

                        <Link
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#8DBDEB] text-sm font-bold text-white transition-colors hover:bg-[#72AEE3]"
                        >
                            Get Started
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    );
}
