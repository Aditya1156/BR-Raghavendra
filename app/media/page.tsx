export const dynamic = "force-static";

import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import PhotoGallery from "@/components/PhotoGallery";
import VideoEmbed from "@/components/VideoEmbed";
import SocialFeed from "@/components/SocialFeed";
import { img } from "@/data/images";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Photo gallery, videos, and press coverage of Shri B. Y. Raghavendra, MP Shimoga. Watch speeches, constituency visits, and parliamentary proceedings.",
};

const videos = [
  { id: "qMtmp9v0Uss", title: "Billion-Dollar Infrastructure: Bridges, Tunnels & World-Class Projects" },
  { id: "63dhYw1klck", title: "Expressway to Airways: India's Fast Track Under PM Modi" },
  { id: "0SapIyX3cPk", title: "PM Kisan: Support & Strength for Farmers" },
  { id: "nNdS_dZXV1A", title: "Bharat Taxi: The Real Game Changer" },
  { id: "A0VbIRQumAk", title: "Sarathi — Dignity of Every Profession: HM Amit Shah" },
  { id: "tUAp5mPZb4A", title: "World AI Summit: India's Global Technology Leadership" },
];

const pressItems = [
  {
    title: "B. Y. Raghavendra leads massive Hindu Sangama rally in Konandur",
    date: "February 2026",
    source: "Pan Asia Biz",
    excerpt:
      "Over 5,000 participants joined the cultural procession in Konandur, Thirthahalli taluk. MP Raghavendra and MLA Araga Jnanendra led the month-long heritage rally series across Shivamogga district.",
    url: "https://panasiabiz.com/114859/hindu-sangama-konandur-thirthahalli-shobhayatra-by-raghavendra/",
  },
  {
    title: "Raghavendra wins Shimoga with record margin of 2.43 lakh votes",
    date: "June 2024",
    source: "The Print",
    excerpt:
      "BJP's B. Y. Raghavendra secured the Shimoga Lok Sabha seat with 7,78,721 votes — a historic margin of over 2,43,000 — the highest in Karnataka. Congress candidate Geetha Shivarajkumar came second.",
    url: "https://theprint.in/politics/yediyurappas-son-raghavendra-wins-by-2-43-lakh-votes-from-shimoga-rebel-eshwarappa-comes-a-cropper/2116030/",
  },
  {
    title: "Shivamogga-Shikaripura greenfield railway line tender released",
    date: "2025",
    source: "Mysuru Infra Hub",
    excerpt:
      "South Western Railways released a tender for Phase 1 of the new broad gauge line — 39.98 km between Shivamogga and Shikaripura. Four new stations proposed at Koralahatti, Mallapur, Ramanagara, and Shikaripura.",
    url: "https://mysuruinfrahub.com/railways-to-construct-a-greenfield-railway-line-between-shivamogga-and-shikaripura/",
  },
  {
    title: "Vande Bharat services planned for Shivamogga",
    date: "2025",
    source: "Kalpa News",
    excerpt:
      "MP Raghavendra announced good news for Shivamogga rail passengers — Vande Bharat services to Bengaluru, Tirupati, Kochi and other destinations after the new coaching depot inauguration.",
    url: "https://kalpa.news/mp-raghavendra-gives-good-news-to-shivamogga-train-passengers-what-is-it/",
  },
  {
    title: "MP appeals to youth for Sansad Khel Mahotsav 2025",
    date: "2025",
    source: "The Hindu",
    excerpt:
      "Shivamogga MP B. Y. Raghavendra urged young people across the constituency to participate in Sansad Khel Mahotsav, Parliament's sports initiative for youth engagement.",
    url: "#",
  },
  {
    title: "95,000 school bags distributed to government school students",
    date: "December 2024",
    source: "News Report",
    excerpt:
      "As part of his educational initiatives, Raghavendra inaugurated the distribution of 95,000 school bags to students in government schools across multiple districts.",
    url: "#",
  },
  {
    title: "Bihar voters bless NDA, says MP Raghavendra",
    date: "November 2025",
    source: "IBC World News",
    excerpt:
      "Shimoga MP B. Y. Raghavendra commented on the NDA's performance in Bihar elections, highlighting continued public trust in the alliance.",
    url: "https://ibcworldnews.com/2025/11/14/bihar-voters-bless-nda-says-mp-raghavendra/",
  },
];

export default function MediaPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-navy-dark h-[40vh] flex items-end">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${img.hero3})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark to-transparent" />
        <div className="relative container-custom pb-12 px-4 sm:px-6 lg:px-8">
          <nav className="text-[10px] text-gray-400 mb-3 uppercase tracking-widest font-medium">
            <Link href="/" className="hover:text-saffron">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Media</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-shadow-lg tracking-tight">
            Media Gallery
          </h1>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <SectionTitle title="Photo Gallery" subtitle="Moments from the field and parliament" />
          <PhotoGallery />
        </div>
      </section>

      {/* Videos */}
      <section className="bg-gray-50">
        <div className="container-custom section-padding">
          <SectionTitle title="Videos" subtitle="Latest from BJP Official Channel" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, i) => (
              <div key={i}>
                <VideoEmbed videoId={video.id} title={video.title} />
                <p className="text-xs font-semibold text-gray-700 mt-3 tracking-tight">{video.title}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href="https://www.youtube.com/@bjp"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-sm inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              Visit BJP YouTube Channel
            </a>
          </div>
        </div>
      </section>

      {/* Press Coverage / News Feed */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <SectionTitle title="In the News" subtitle="Press coverage and media mentions" />
          <div className="space-y-5">
            {pressItems.map((item, i) => (
              <a
                key={i}
                href={item.url}
                target={item.url !== "#" ? "_blank" : undefined}
                rel={item.url !== "#" ? "noopener noreferrer" : undefined}
                className="block bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow border-l-4 border-saffron group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10px] font-semibold text-saffron uppercase tracking-widest">{item.date}</span>
                  <span className="text-[10px] text-gray-300">|</span>
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">{item.source}</span>
                </div>
                <h3 className="font-heading font-bold text-gray-900 tracking-tight group-hover:text-saffron transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">{item.excerpt}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Social Feed */}
      <SocialFeed />
    </>
  );
}
