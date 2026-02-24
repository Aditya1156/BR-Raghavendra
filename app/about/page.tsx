"use client";

import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import TimelineItem from "@/components/TimelineItem";
import { politicalTimeline } from "@/data/timeline";
import { img } from "@/data/images";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      {/* Page Hero Banner */}
      <section className="relative bg-navy-dark h-[40vh] flex items-end">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${img.hero1})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark to-transparent" />
        <div className="relative container-custom pb-12 px-4 sm:px-6 lg:px-8">
          <nav className="text-[10px] text-gray-400 mb-3 uppercase tracking-widest font-medium">
            <Link href="/" className="hover:text-saffron">{t('common.home')}</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{t('about.breadcrumb')}</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-shadow-lg tracking-tight">
            {t('about.pageTitle')}
          </h1>
        </div>
      </section>

      {/* Profile Section */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg sticky top-20">
                <div className="relative h-96">
                  <Image
                    src={img.profileFormal}
                    alt="Shri B. Y. Raghavendra"
                    fill
                    className="object-cover object-top"
                    sizes="400px"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-heading font-bold text-lg text-gray-900">
                    {t('about.profileCard.name')}
                  </h2>
                  <p className="text-[10px] text-saffron font-semibold mt-2 uppercase tracking-widest">
                    {t('about.profileCard.subtitle')}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    {t('about.profileCard.party')}
                  </p>

                  <div className="border-t border-gray-200 mt-4 pt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">{t('about.profileCard.bornLabel')}</span>
                      <span className="text-gray-700 font-semibold">{t('about.profileCard.bornValue')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">{t('about.profileCard.birthplaceLabel')}</span>
                      <span className="text-gray-700 font-medium">{t('about.profileCard.birthplaceValue')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">{t('about.profileCard.fatherLabel')}</span>
                      <span className="text-gray-700 font-medium">{t('about.profileCard.fatherValue')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">{t('about.profileCard.motherLabel')}</span>
                      <span className="text-gray-700 font-medium">{t('about.profileCard.motherValue')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">{t('about.profileCard.educationLabel')}</span>
                      <span className="text-gray-700 font-medium">{t('about.profileCard.educationValue')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">{t('about.profileCard.spouseLabel')}</span>
                      <span className="text-gray-700 font-medium">{t('about.profileCard.spouseValue')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">{t('about.profileCard.firstElectedLabel')}</span>
                      <span className="text-gray-700 font-medium">{t('about.profileCard.firstElectedValue')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">{t('about.profileCard.constituencyLabel')}</span>
                      <span className="text-gray-700 font-medium">{t('about.profileCard.constituencyValue')}</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 mt-4 pt-4">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-2">{t('about.profileCard.addressLabel')}</p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {t('about.profileCard.addressValue')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Biography */}
            <div className="lg:col-span-2 prose prose-gray max-w-none">
              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight mt-0">
                {t('about.bio.earlyLifeTitle')}
              </h3>
              <p>
                {t('about.bio.earlyLifeP1')}
              </p>
              <p>
                {t('about.bio.earlyLifeP2')}
              </p>

              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight">
                {t('about.bio.socialTitle')}
              </h3>
              <p>
                {t('about.bio.socialP1')}
              </p>
              <p>
                {t('about.bio.socialP2')}
              </p>
              <p>
                {t('about.bio.socialP3')}
              </p>

              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight">
                {t('about.bio.politicsTitle')}
              </h3>
              <p>
                {t('about.bio.politicsP1')}
              </p>

              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight">
                {t('about.bio.parliamentaryTitle')}
              </h3>
              <p>
                {t('about.bio.parliamentaryP1')}
              </p>
              <p>
                {t('about.bio.parliamentaryP2')}
              </p>
              <p>
                {t('about.bio.parliamentaryP3')}
              </p>
              <p>
                {t('about.bio.parliamentaryP4')}
              </p>

              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight">
                {t('about.bio.socialRespTitle')}
              </h3>
              <ul>
                {(t('about.bio.socialRespItems') as unknown as string[]).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight">
                {t('about.bio.visionTitle')}
              </h3>
              <p>
                {t('about.bio.visionP1')}
              </p>
              <ul>
                {(t('about.bio.visionItems') as unknown as string[]).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Political Timeline */}
      <section className="bg-gray-50">
        <div className="container-custom section-padding">
          <SectionTitle title={t('about.timeline.title')} subtitle={t('about.timeline.subtitle')} />
          <div className="max-w-2xl mx-auto mt-10">
            {politicalTimeline.map((entry, i) => (
              <TimelineItem
                key={entry.year}
                year={entry.year}
                title={lang === 'kn' ? entry.title_kn : entry.title}
                description={lang === 'kn' ? entry.description_kn : entry.description}
                index={i}
                total={politicalTimeline.length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Parliamentary Engagement */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <SectionTitle title={t('about.parliamentary.title')} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {(t('about.parliamentary.items') as unknown as Array<{number: string; label: string}>).map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-6 text-center">
                <div className="text-2xl font-heading font-extrabold text-saffron mb-2 tracking-tight">{item.number}</div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
