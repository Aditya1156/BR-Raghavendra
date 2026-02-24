"use client";

import { governmentLinks } from "@/data/government-links";
import SectionTitle from "./SectionTitle";
import { useLanguage } from "@/contexts/LanguageContext";

export default function GovernmentLinks() {
  const { lang, t } = useLanguage();

  return (
    <section className="bg-gray-950">
      <div className="container-custom section-padding">
        <SectionTitle
          title={t('governmentLinks.title')}
          subtitle={t('governmentLinks.subtitle')}
          light
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {governmentLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 hover:bg-white/10 rounded p-4 text-center transition-all group"
            >
              <div className="text-gray-300 font-medium text-sm group-hover:text-saffron transition-colors">
                {lang === 'kn' ? link.name_kn : link.name}
              </div>
              <svg className="w-3.5 h-3.5 text-gray-600 mx-auto mt-2 group-hover:text-saffron transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
