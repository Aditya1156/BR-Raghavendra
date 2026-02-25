import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Key achievements, parliamentary contributions, and central government schemes implemented by Shri B. Y. Raghavendra in Shimoga constituency.",
  openGraph: {
    title: "Achievements - B. Y. Raghavendra, MP Shimoga",
    description:
      "Parliamentary questions, development projects, and welfare schemes in Shimoga constituency.",
    url: "https://byraghavendra.in/achievements",
  },
};

export default function AchievementsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
