import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Biography, political career, and vision of Shri B. Y. Raghavendra, four-time Member of Parliament from Shimoga, Karnataka.",
  openGraph: {
    title: "About B. Y. Raghavendra - MP Shimoga",
    description:
      "Biography, political career, and vision of Shri B. Y. Raghavendra, four-time MP from Shimoga.",
    url: "https://byraghavendra.in/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
