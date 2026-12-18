
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Me", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    name: "WhatsApp",
    href: `https://wa.me/918233643514?text=${encodeURIComponent(
      "Hello Vishnu! I visited your portfolio website and would like to discuss a project with you."
    )}`,
    icon: FaWhatsapp,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/vkcreations018",
    icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/vishnu-gurjar-30473a274/",
    icon: FaLinkedinIn,
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="absolute left-0 top-0 z-[100] w-full px-3 pt-4 sm:px-5 sm:pt-5">

      <div className="relative mx-auto max-w-7xl">

        {/* HEADER CONTAINER */}
        <div className="relative flex min-h-[86px] items-center justify-between overflow-hidden rounded-2xl border border-purple-300/20 bg-[#10091c]/55 px-4 shadow-[0_8px_40px_rgba(0,0,0,0.25)] backdrop-blur-2xl sm:px-6">

          {/* SUBTLE PURPLE GLOW */}
          <div className="pointer-events-none absolute -left-10 top-0 h-28 w-40 rounded-full bg-purple-600/15 blur-3xl" />
          <div className="pointer-events-none absolute -right-10 bottom-0 h-28 w-40 rounded-full bg-fuchsia-600/10 blur-3xl" />

          {/* BOTTOM BORDER GLOW */}
          <div className="pointer-events-none absolute bottom-0 left-[10%] h-px w-[80%] bg-gradient-to-r from-transparent via-purple-400/40 to-transparent" />

          {/* LOGO */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group relative z-10 flex h-[74px] w-40 shrink-0 items-center sm:w-48 lg:w-52"
          >
            <Image
              src="/images/White logo.png"
              alt="Cre8ive Coders Logo"
              fill
              priority
              sizes="208px"
              className="object-contain object-left transition duration-300 group-hover:scale-105"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/25 p-1.5 shadow-inner shadow-white/[0.03] backdrop-blur-xl md:flex">

            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-[0_4px_18px_rgba(147,51,234,0.35)]"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT SECTION */}
          <div className="hidden items-center gap-3 md:flex">

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-purple-300 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/60 hover:bg-purple-600 hover:text-white hover:shadow-[0_5px_20px_rgba(147,51,234,0.3)]"
                  >
                    <Icon className="text-base transition-transform duration-300 group-hover:scale-110" />
                  </a>
                );
              })}
            </div>

            {/* CTA BUTTON */}
            <Link
              href="/contact"
              className="group relative flex items-center gap-2 overflow-hidden rounded-full border border-purple-400/30 bg-gradient-to-r from-[#7900D8] to-[#A020F0] px-5 py-3 text-sm font-semibold text-white shadow-[0_5px_20px_rgba(147,51,234,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(147,51,234,0.45)]"
            >
              <span className="relative z-10">Let's Talk</span>

              <ArrowUpRight
                size={17}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />

              <span className="absolute inset-0 translate-x-[-100%] bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-purple-300/20 bg-white/[0.06] text-purple-300 shadow-sm backdrop-blur-xl transition-all hover:bg-purple-600 hover:text-white md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`absolute left-0 right-0 top-[96px] overflow-hidden rounded-2xl border border-purple-300/20 bg-[#10091c]/95 shadow-[0_15px_40px_rgba(0,0,0,0.4)] backdrop-blur-2xl transition-all duration-300 md:hidden ${
            menuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1 p-3">

            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-md shadow-purple-900/30"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && <ArrowUpRight size={17} />}
                </Link>
              );
            })}

            {/* MOBILE CTA */}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7900D8] to-[#A020F0] py-3.5 font-semibold text-white shadow-lg shadow-purple-900/30"
            >
              Let's Work Together
              <ArrowUpRight size={18} />
            </Link>

            {/* MOBILE SOCIAL ICONS */}
            <div className="mt-2 flex items-center justify-center gap-4 border-t border-white/10 pt-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    onClick={() => setMenuOpen(false)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-purple-300 shadow-sm transition-all hover:bg-purple-600 hover:text-white"
                  >
                    <Icon className="text-lg" />
                  </a>
                );
              })}
            </div>
          </nav>
        </div>

      </div>
    </header>
  );
}
