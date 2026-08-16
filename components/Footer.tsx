"use client";

import Image from "next/image";
import Link from "next/link";
import { navLinks, socialLinks } from "@/data/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer>
      <div className="tricolor-bar" />

      <div className="bg-gray-950 text-gray-400">
        <div className="container-custom py-16 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Column 1: About */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <Image
                  src="/images/BJP-Logo-SVG_001.svg"
                  alt="BJP"
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain"
                />
                <div>
                  <h3 className="text-white font-heading font-bold text-sm tracking-normal">
                    {t('common.siteName')}
                  </h3>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">{t('common.siteRole')}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-gray-500">
                {t('footer.description')}
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="text-white font-heading font-bold text-xs mb-5 uppercase tracking-widest">
                {t('footer.quickLinks')}
              </h3>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-saffron transition-colors"
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div>
              <h3 className="text-white font-heading font-bold text-xs mb-5 uppercase tracking-widest">
                {t('footer.contact')}
              </h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="label mb-1">{t('footer.lokSabhaOffice')}</p>
                  <p className="text-gray-500">
                    {t('footer.lokSabhaAddress')}
                  </p>
                </div>
                <div>
                  <p className="label mb-1">{t('footer.constituencyOffice')}</p>
                  <p className="text-gray-500">{t('footer.constituencyAddress')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-3 mt-12 mb-10">
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/5 rounded flex items-center justify-center text-gray-500 hover:bg-saffron hover:text-white transition-all" aria-label="Facebook">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/5 rounded flex items-center justify-center text-gray-500 hover:bg-saffron hover:text-white transition-all" aria-label="Twitter">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/5 rounded flex items-center justify-center text-gray-500 hover:bg-saffron hover:text-white transition-all" aria-label="YouTube">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/5 rounded flex items-center justify-center text-gray-500 hover:bg-saffron hover:text-white transition-all" aria-label="Instagram">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
          </div>

          {/* Divider + Copyright */}
          <div className="border-t border-white/5 pt-6 text-center space-y-2">
            <p className="text-xs text-gray-600">
              &copy; {new Date().getFullYear()} {t('footer.copyright')}
            </p>
            <p className="text-xs text-gray-600">
              {t('footer.designedBy')}{" "}
              <a
                href="https://thenexturl.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-400 transition-colors font-medium"
              >
                TheNextUrl
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
