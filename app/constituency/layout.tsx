import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Constituency",
  description:
    "Shimoga Lok Sabha constituency — assembly segments, development projects, and the natural heritage of Malnad region including Jog Falls and Western Ghats.",
  openGraph: {
    title: "Shimoga Constituency - B. Y. Raghavendra, MP",
    description:
      "Explore the Shimoga Lok Sabha constituency — assembly segments, ongoing development, and cultural heritage.",
    url: "https://byraghavendra.in/constituency",
  },
};

export default function ConstituencyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
