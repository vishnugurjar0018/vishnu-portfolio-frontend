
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
    <header className="sticky top-0 z-[100] w-full px-3 pt-3 sm:px-5 sm:pt-4">

      <div className="relative mx-auto max-w-7xl">

        {/* HEADER CONTAINER */}
        <div className="relative flex min-h-[76px] items-center justify-between overflow-hidden rounded-2xl border border-purple-200/70 bg-white/85 px-4 shadow-[0_8px_35px_rgba(70,20,110,0.10)] backdrop-blur-2xl sm:min-h-[86px] sm:px-6">

          {/* SOFT PURPLE GLOW */}
          <div className="pointer-events-none absolute -left-10 top-0 h-28 w-40 rounded-full bg-purple-300/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-10 bottom-0 h-28 w-40 rounded-full bg-fuchsia-300/20 blur-3xl" />

          {/* BOTTOM BORDER */}
          <div className="pointer-events-none absolute bottom-0 left-[10%] h-px w-[80%] bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />

          {/* LOGO */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group relative z-10 flex h-[65px] w-36 shrink-0 items-center sm:h-[74px] sm:w-48 lg:w-52"
          >
            <Image
              src="/images/White logo.png"
              alt="Cre8ive Coders - Graphic Design and Web Development Agency"
              fill
              priority
              sizes="208px"
              className="object-contain object-left brightness-0 transition duration-300 group-hover:scale-105"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-1 rounded-full border border-purple-100 bg-purple-50/80 p-1.5 shadow-inner md:flex">

            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-[0_4px_18px_rgba(147,51,234,0.25)]"
                      : "text-gray-700 hover:bg-purple-100 hover:text-purple-700"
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
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-purple-100 bg-white text-purple-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-purple-600 hover:text-white hover:shadow-[0_5px_20px_rgba(147,51,234,0.2)]"
                  >
                    <Icon className="text-base transition-transform duration-300 group-hover:scale-110" />
                  </a>
                );
              })}
            </div>

            {/* CTA BUTTON */}
            <Link
              href="/contact"
              className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#7900D8] to-[#A020F0] px-5 py-3 text-sm font-semibold text-white shadow-[0_5px_20px_rgba(147,51,234,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(147,51,234,0.35)]"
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
            className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-purple-50 text-purple-700 shadow-sm transition-all hover:bg-purple-600 hover:text-white md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-2xl border border-purple-200 bg-white/95 shadow-[0_15px_40px_rgba(70,20,110,0.15)] backdrop-blur-2xl transition-all duration-300 md:hidden ${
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
                      ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-md shadow-purple-200"
                      : "text-gray-700 hover:bg-purple-50 hover:text-purple-700"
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
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7900D8] to-[#A020F0] py-3.5 font-semibold text-white shadow-lg shadow-purple-200"
            >
              Let's Work Together
              <ArrowUpRight size={18} />
            </Link>

            {/* MOBILE SOCIAL ICONS */}
            <div className="mt-2 flex items-center justify-center gap-4 border-t border-purple-100 pt-4">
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
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-100 bg-purple-50 text-purple-700 shadow-sm transition-all hover:bg-purple-600 hover:text-white"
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
