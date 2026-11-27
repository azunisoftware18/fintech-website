
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Wallet } from "lucide-react";
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";
import Image from "next/image";

const navLinks = [
  { name: "Products", href: "#products" },
  { name: "Services", href: "#services" },
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "Blog", href: "#blog" },
  { name: "Privacy", href: "/privacy" },
  { name: "Terms", href: "/terms" },
];

const socialLinks = [
  { name: "Twitter", href: "https://twitter.com", icon: FaTwitter },
  { name: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedin },
  { name: "GitHub", href: "https://github.com", icon: FaGithub },
  { name: "Facebook", href: "https://facebook.com", icon: FaFacebook },
  { name: "Instagram", href: "https://instagram.com", icon: FaInstagram },
];

export default function Footer() {
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full px-2 pb-2 pt-4 sm:px-4">
      <div className="relative mx-auto min-h-100 w-full overflow-hidden rounded-xl border border-white/80 bg-linear-to-br from-[#FFF8EF] via-[#F8FAFC] to-[#E4FBF2] shadow-[0_10px_40px_rgba(37,99,235,0.07)]">

        <div className="absolute left-[3%] right-[3%] top-10 h-px bg-slate-300/50" />

        <div className="mx-auto flex max-w-7xl flex-col px-6 pt-24">

          {/* Logo */}
          <Link
            href="/"
            className="group mx-auto flex items-center justify-center"
          >
            <Image
              src="/logo.jpeg"
              alt="BankFiPay Logo"
              width={180}
              height={60}
              priority
              className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Navigation */}
          <nav className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-[#4E98FF]"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Divider */}
          <div className="mt-8 border-t border-dotted border-slate-300/80" />

          {/* Bottom Section */}
          <div className="flex flex-col items-center justify-between gap-6 py-8 sm:flex-row">

            {/* Copyright */}
            <p className="text-center text-sm font-medium text-slate-500">
              © {year || "2026"} BankFiPay. All rights reserved.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-5">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="text-slate-500 transition-all duration-200 hover:-translate-y-1 hover:text-[#4E98FF]"
                  >
                    <Icon size={21} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
