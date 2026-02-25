import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Photo gallery, videos, and news coverage of Shri B. Y. Raghavendra — constituency visits, public events, and parliamentary activities.",
  openGraph: {
    title: "Media Gallery - B. Y. Raghavendra, MP Shimoga",
    description:
      "Photos, videos, and press coverage of MP B. Y. Raghavendra's work in Shimoga constituency.",
    url: "https://byraghavendra.in/media",
  },
};

export default function MediaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
