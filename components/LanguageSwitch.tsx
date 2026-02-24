"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageSwitch() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center bg-gray-100 rounded-full p-0.5 text-[10px] font-semibold uppercase tracking-wider">
      <button
        onClick={() => setLang("en")}
        className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
          lang === "en"
            ? "bg-saffron text-white shadow-sm"
            : "text-gray-500 hover:text-gray-700"
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
      <button
        onClick={() => setLang("kn")}
        className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
          lang === "kn"
            ? "bg-saffron text-white shadow-sm"
            : "text-gray-500 hover:text-gray-700"
        }`}
        aria-label="Switch to Kannada"
      >
        ಕನ್ನಡ
      </button>
    </div>
  );
}
