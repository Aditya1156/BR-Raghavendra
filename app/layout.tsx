import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Noto_Sans_Kannada } from "next/font/google";
import ClientProviders from "@/components/ClientProviders";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Preloader from "@/components/Preloader";
import PageTransition from "@/components/PageTransition";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
});

const kannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  display: "swap",
  variable: "--font-kannada",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://byraghavendra.in"),
  title: {
    template: "%s | Shri B. Y. Raghavendra - MP Shimoga",
    default: "Shri B. Y. Raghavendra - Member of Parliament, Shimoga",
  },
  description:
    "Official portfolio of Shri B. Y. Raghavendra, Member of Parliament from Shimoga, Karnataka. BJP. Serving the people of Shimoga constituency.",
  keywords: [
    "B Y Raghavendra",
    "BJP",
    "Shimoga",
    "Shivamogga",
    "Member of Parliament",
    "Karnataka",
    "Lok Sabha",
    "MP Shimoga",
  ],
  authors: [{ name: "B. Y. Raghavendra" }],
  icons: {
    icon: "/images/small-1-768x878-Photoroom.png",
    apple: "/images/small-1-768x878-Photoroom.png",
  },
  openGraph: {
    title: "Shri B. Y. Raghavendra - Member of Parliament, Shimoga",
    description:
      "Official portfolio of Shri B. Y. Raghavendra, four-time MP from Shimoga. Dedicated to development, infrastructure, and welfare of Shimoga constituency.",
    url: "https://byraghavendra.in",
    siteName: "B. Y. Raghavendra - MP Shimoga",
    images: [
      {
        url: "/images/og-image.png",
        width: 768,
        height: 878,
        alt: "Shri B. Y. Raghavendra - MP Shimoga",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shri B. Y. Raghavendra - MP Shimoga",
    description:
      "Official portfolio of Shri B. Y. Raghavendra, Member of Parliament from Shimoga, Karnataka.",
    images: ["/images/og-image.png"],
    creator: "@BYRBJP",
  },
  manifest: "/manifest.json",
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_ID,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${kannada.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://img.youtube.com" />
        <meta name="theme-color" content="#FF8000" />
        <link rel="canonical" href="https://byraghavendra.in" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "B. Y. Raghavendra",
              alternateName: "Shri B. Y. Raghavendra",
              jobTitle: "Member of Parliament",
              description:
                "Four-time Member of Parliament from Shimoga, Karnataka. BJP leader dedicated to development and welfare.",
              url: "https://byraghavendra.in",
              image: "https://byraghavendra.in/images/og-image.png",
              sameAs: [
                "https://x.com/BYRBJP",
                "https://www.facebook.com/OfficialBYRaghavendra",
                "https://www.instagram.com/byaboraghavendra",
              ],
              affiliation: {
                "@type": "Organization",
                name: "Bharatiya Janata Party",
                url: "https://www.bjp.org",
              },
              worksFor: {
                "@type": "Organization",
                name: "Lok Sabha, Parliament of India",
                url: "https://sansad.in",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Shimoga",
                addressRegion: "Karnataka",
                addressCountry: "IN",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "B. Y. Raghavendra - MP Shimoga",
              url: "https://byraghavendra.in",
              inLanguage: ["en", "kn"],
            }),
          }}
        />
      </head>
      <body>
        <GoogleAnalytics />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-saffron focus:text-white focus:px-4 focus:py-2 focus:rounded focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        <ClientProviders>
          <Preloader />
          <Navbar />
          <main id="main-content"><PageTransition>{children}</PageTransition></main>
          <Footer />
          <ScrollToTop />
        </ClientProviders>
      </body>
    </html>
  );
}
