"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Preloader() {
  const [loaded, setLoaded] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    // Wait for window load or timeout (whichever comes first)
    const onReady = () => setLoaded(true);

    if (document.readyState === "complete") {
      // Small delay so the animation is visible
      setTimeout(onReady, 800);
    } else {
      window.addEventListener("load", () => setTimeout(onReady, 800));
    }

    // Fallback: hide after 3s max
    const fallback = setTimeout(onReady, 3000);

    return () => {
      clearTimeout(fallback);
      window.removeEventListener("load", onReady);
    };
  }, []);

  useEffect(() => {
    if (loaded) {
      // Remove from DOM after fade-out transition
      const timer = setTimeout(() => setHidden(true), 600);
      return () => clearTimeout(timer);
    }
  }, [loaded]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-white transition-opacity duration-500 ${
        loaded ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        {/* Logo with pulse */}
        <div className="relative">
          <Image
            src="/images/BJP-Logo-SVG_001.svg"
            alt="Loading"
            width={64}
            height={64}
            className="w-16 h-16 object-contain animate-pulse"
            priority
          />
        </div>

        {/* Name */}
        <div className="text-center">
          <p className="font-heading font-bold text-sm text-gray-900 tracking-normal">
            {t('preloader.name')}
          </p>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium mt-1">
            {t('preloader.role')}
          </p>
        </div>

        {/* Loading bar */}
        <div className="w-40 h-0.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-saffron rounded-full animate-loading-bar" />
        </div>
      </div>
    </div>
  );
}
