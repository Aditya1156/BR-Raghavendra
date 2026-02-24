"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/navigation";
import MobileMenu from "./MobileMenu";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitch from "./LanguageSwitch";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Tricolor Bar */}
      <div className="tricolor-bar" />

      {/* Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-white"
        }`}
      >
        <div className="container-custom flex items-center justify-between h-16 px-4">
          {/* Hamburger - Mobile */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden text-gray-700 p-2 -ml-2"
            aria-label="Open menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo + Name */}
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/images/BJP-Logo-SVG_001.svg"
              alt="BJP"
              className="w-9 h-9 object-contain"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold text-sm text-gray-900 leading-tight tracking-normal">
                  {t('common.siteName')}
                </span>
                <span className="bg-saffron text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm hidden sm:inline-block">
                  {t('common.siteConstituency')}
                </span>
              </div>
              <div className="text-[10px] text-gray-400 hidden sm:block uppercase tracking-widest font-medium">
                {t('common.siteRole')}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-widest rounded transition-colors duration-200 ${
                    isActive
                      ? "text-saffron"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {t(link.key)}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block ml-3"><LanguageSwitch /></div>

          {/* Mobile home */}
          <Link href="/" className="lg:hidden text-gray-500 p-2 -mr-2" aria-label="Home">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </Link>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
