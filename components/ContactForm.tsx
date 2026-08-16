"use client";

import { useForm, ValidationError } from "@formspree/react";
import { useLanguage } from "@/contexts/LanguageContext";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || "";

export default function ContactForm() {
  // Formspree's useForm throws synchronously on a falsy id, which would crash
  // the entire static export (output: 'export' fails the whole build if one
  // page fails to prerender). Fall back to a dummy id so it never throws; the
  // guard below already prevents the form from rendering when unconfigured.
  const [state, handleSubmit] = useForm(FORMSPREE_ID || "unconfigured");
  const { t } = useLanguage();

  if (!FORMSPREE_ID) {
    return (
      <div className="bg-saffron/5 border border-saffron/20 rounded-lg p-8 text-center">
        <div className="w-14 h-14 bg-saffron/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="font-heading font-bold text-lg text-gray-900 mb-2">
          {t('contact.form.unavailableTitle')}
        </h3>
        <p className="text-gray-500 text-sm max-w-sm mx-auto">
          {t('contact.form.unavailableMessage')}
        </p>
      </div>
    );
  }

  if (state.succeeded) {
    return (
      <div className="bg-bjpgreen/10 rounded-lg p-8 text-center">
        <div className="w-16 h-16 bg-bjpgreen rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">
          {t('contact.form.thankYou')}
        </h3>
        <p className="text-gray-500">
          {t('contact.form.successMessage')}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          {t('contact.form.fullName')} <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          type="text"
          name="name"
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:border-saffron outline-none transition-all"
          placeholder={t('contact.form.namePlaceholder')}
        />
        <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-500 text-sm mt-1" />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          {t('contact.form.email')} <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:border-saffron outline-none transition-all"
          placeholder={t('contact.form.emailPlaceholder')}
        />
        <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-sm mt-1" />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          {t('contact.form.phone')}
        </label>
        <input
          id="phone"
          type="tel"
          name="phone"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:border-saffron outline-none transition-all"
          placeholder={t('contact.form.phonePlaceholder')}
        />
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
          {t('contact.form.subject')} <span className="text-red-500">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:border-saffron outline-none transition-all bg-white"
        >
          <option value="">{t('contact.form.selectSubject')}</option>
          <option value="General Inquiry">{t('contact.form.generalInquiry')}</option>
          <option value="Constituency Issue">{t('contact.form.constituencyIssue')}</option>
          <option value="Feedback">{t('contact.form.feedback')}</option>
          <option value="Other">{t('contact.form.other')}</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          {t('contact.form.message')} <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:border-saffron outline-none transition-all resize-vertical"
          placeholder={t('contact.form.messagePlaceholder')}
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-sm mt-1" />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={state.submitting}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {state.submitting ? (
          <>
            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            {t('contact.form.sending')}
          </>
        ) : (
          t('contact.form.sendMessage')
        )}
      </button>
    </form>
  );
}
