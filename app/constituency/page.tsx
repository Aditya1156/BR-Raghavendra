"use client";

import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import { constituencyInfo, assemblySegments } from "@/data/constituency";
import { img } from "@/data/images";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ConstituencyPage() {
  const { lang, t } = useLanguage();

  const devItems = t('constituency.development.items') as unknown as Array<{title: string; desc: string; status: string}>;
  const heritageItems = t('constituency.heritage.items') as unknown as Array<{title: string; desc: string}>;

  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-navy-dark h-[40vh] flex items-end">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${img.shimogaLandscape})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark to-transparent" />
        <div className="relative container-custom pb-12 px-4 sm:px-6 lg:px-8">
          <nav className="text-[10px] text-gray-400 mb-3 uppercase tracking-widest font-medium">
            <Link href="/" className="hover:text-saffron">{t('common.home')}</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{t('constituency.breadcrumb')}</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-shadow-lg tracking-tight">
            {t('constituency.pageTitle')}
          </h1>
          <p className="text-sm text-gray-300/60 mt-2 tracking-wide">{t('constituency.subtitle')}</p>
        </div>
      </section>

      {/* Constituency Overview */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Map placeholder */}
            <div className="bg-gray-100 rounded-lg aspect-[4/3] flex items-center justify-center">
              <div className="text-center p-8">
                <svg className="w-20 h-20 text-saffron mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <h3 className="font-heading font-bold text-xl text-gray-700">
                  {t('constituency.mapTitle')}
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  {t('constituency.mapPlaceholder')}
                </p>
              </div>
            </div>

            {/* Key Facts */}
            <div>
              <div className="w-16 h-1 bg-saffron mb-4" />
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">
                {t('constituency.keyFacts')}
              </h2>
              <div className="space-y-4">
                {[
                  { label: t('constituency.labels.district'), value: constituencyInfo.district },
                  { label: t('constituency.labels.state'), value: constituencyInfo.state },
                  { label: t('constituency.labels.region'), value: constituencyInfo.region },
                  { label: t('constituency.labels.currentMP'), value: constituencyInfo.currentMP },
                  { label: t('constituency.labels.party'), value: constituencyInfo.party },
                  { label: t('constituency.labels.assemblySegments'), value: String(constituencyInfo.totalSegments) },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-500 font-medium">{item.label}</span>
                    <span className="text-gray-900 font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-3">{t('constituency.highlights')}</h3>
                <ul className="space-y-2">
                  {(lang === 'kn' ? constituencyInfo.highlights_kn : constituencyInfo.highlights).map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="w-2 h-2 bg-saffron rounded-full mt-1.5 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assembly Segments */}
      <section className="bg-gray-50">
        <div className="container-custom section-padding">
          <SectionTitle
            title={t('constituency.segments.title')}
            subtitle={t('constituency.segments.subtitle')}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {assemblySegments.map((segment, i) => (
              <div
                key={segment.name}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-t-4 border-saffron"
              >
                <div className="text-3xl font-bold text-saffron/20 mb-2">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-heading font-bold text-gray-900 mb-2">
                  {lang === 'kn' ? segment.name_kn : segment.name}
                </h3>
                <p className="text-sm text-gray-500">{lang === 'kn' ? segment.description_kn : segment.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Projects */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <SectionTitle title={t('constituency.development.title')} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {devItems.map((project) => (
              <div key={project.title} className="bg-gray-50 rounded-lg p-6 border-l-4 border-bjpgreen">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-heading font-bold text-gray-900">{project.title}</h3>
                  <span className="text-xs font-bold text-bjpgreen bg-bjpgreen/10 px-3 py-1 rounded-full">
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shimoga Heritage */}
      <section className="relative bg-navy-dark">
        <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: `url(${img.shimogaLandscape})` }} />
        <div className="relative container-custom section-padding">
          <SectionTitle
            title={t('constituency.heritage.title')}
            subtitle={t('constituency.heritage.subtitle')}
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {heritageItems.map((item) => (
              <div key={item.title} className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
                <h3 className="font-heading font-bold text-white text-lg mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
