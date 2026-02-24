import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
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

export const metadata: Metadata = {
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
    "Member of Parliament",
    "Karnataka",
    "Lok Sabha",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://img.youtube.com" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
