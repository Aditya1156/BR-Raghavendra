import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Shri B. Y. Raghavendra — Lok Sabha office in New Delhi and constituency office in Shivamogga. Send a message or visit in person.",
  openGraph: {
    title: "Contact - B. Y. Raghavendra, MP Shimoga",
    description:
      "Reach out to MP B. Y. Raghavendra through the Lok Sabha or constituency office.",
    url: "https://byraghavendra.in/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
