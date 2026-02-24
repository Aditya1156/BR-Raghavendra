"use client";

import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/components/ContactForm";
import { socialLinks } from "@/data/navigation";
import { img } from "@/data/images";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();

  const faqItems = t('contact.faq.items') as unknown as Array<{q: string; a: string}>;

  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-navy-dark h-[40vh] flex items-end">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${img.hero1})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark to-transparent" />
        <div className="relative container-custom pb-12 px-4 sm:px-6 lg:px-8">
          <nav className="text-[10px] text-gray-400 mb-3 uppercase tracking-widest font-medium">
            <Link href="/" className="hover:text-saffron">{t('common.home')}</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{t('contact.breadcrumb')}</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-shadow-lg tracking-tight">
            {t('contact.pageTitle')}
          </h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Details */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="w-16 h-1 bg-saffron mb-4" />
                <h2 className="text-2xl font-heading font-bold text-gray-900">
                  {t('contact.getInTouch')}
                </h2>
                <p className="text-gray-500 mt-2">
                  {t('contact.getInTouchDesc')}
                </p>
              </div>

              {/* Lok Sabha Office */}
              <div className="bg-gray-50 rounded-lg p-5">
                <h3 className="font-heading font-bold text-gray-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {t('contact.lokSabhaOffice')}
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  {t('contact.lokSabhaAddress').split('\n').map((line: string, i: number) => (
                    <span key={i}>{line}<br /></span>
                  ))}
                </p>
              </div>

              {/* Constituency Office */}
              <div className="bg-gray-50 rounded-lg p-5">
                <h3 className="font-heading font-bold text-gray-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {t('contact.constituencyOffice')}
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  {t('contact.constituencyAddress').split('\n').map((line: string, i: number) => (
                    <span key={i}>{line}<br /></span>
                  ))}
                </p>
              </div>

              {/* Office Hours */}
              <div className="bg-gray-50 rounded-lg p-5">
                <h3 className="font-heading font-bold text-gray-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {t('contact.officeHours')}
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  {t('contact.officeHoursValue')}
                </p>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-heading font-bold text-gray-900 mb-3">{t('contact.followUs')}</h3>
                <div className="flex gap-3">
                  <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-saffron/10 rounded-full flex items-center justify-center text-saffron hover:bg-saffron hover:text-white transition-all" aria-label="Facebook">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                  </a>
                  <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-saffron/10 rounded-full flex items-center justify-center text-saffron hover:bg-saffron hover:text-white transition-all" aria-label="Twitter">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                  <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-saffron/10 rounded-full flex items-center justify-center text-saffron hover:bg-saffron hover:text-white transition-all" aria-label="YouTube">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </a>
                  <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-saffron/10 rounded-full flex items-center justify-center text-saffron hover:bg-saffron hover:text-white transition-all" aria-label="Instagram">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-gray-50 rounded-lg p-6 md:p-8">
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-6">
                  {t('contact.sendMessage')}
                </h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50">
        <div className="container-custom section-padding">
          <SectionTitle title={t('contact.faq.title')} />
          <div className="max-w-3xl mx-auto space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="font-heading font-bold text-gray-900">{item.q}</h3>
                <p className="text-sm text-gray-500 mt-2">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
