export const dynamic = "force-static";

import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import StatsGrid from "@/components/StatsGrid";
import SectionTitle from "@/components/SectionTitle";
import NewsCard from "@/components/NewsCard";
import VideoEmbed from "@/components/VideoEmbed";
import GovernmentLinks from "@/components/GovernmentLinks";
import SocialFeed from "@/components/SocialFeed";
import { homeStats } from "@/data/stats";
import { img } from "@/data/images";

const newsItems = [
  {
    image: img.railway,
    title: "Shivamogga-Shikaripura Railway Line: Tender Released for Phase 1",
    date: "2025",
    excerpt:
      "South Western Railways released tender for 39.98 km new broad gauge line. Four new stations at Koralahatti, Mallapur, Ramanagara, and Shikaripura — part of the Rs 990 Crore project.",
  },
  {
    image: img.infrastructure,
    title: "Hindu Sangama Rally: 5,000+ Gather in Konandur",
    date: "February 2026",
    excerpt:
      "MP Raghavendra and MLA Araga Jnanendra led a massive cultural procession in Thirthahalli taluk, culminating a month-long heritage rally series across Shivamogga district.",
  },
  {
    image: img.healthcare,
    title: "Vande Bharat Services Planned for Shivamogga",
    date: "2025",
    excerpt:
      "MP Raghavendra announced Vande Bharat services to Bengaluru, Tirupati, and Kochi after the new coaching depot inauguration at Shivamogga.",
  },
  {
    image: img.education,
    title: "95,000 School Bags Distributed to Government Students",
    date: "December 2024",
    excerpt:
      "Raghavendra inaugurated the distribution of 95,000 school bags to government school students across multiple districts as part of his education initiatives.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* About Brief */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex justify-center">
              <div className="rounded overflow-hidden">
                <Image
                  src={img.profileFormal}
                  alt="Shri B. Y. Raghavendra"
                  width={400}
                  height={500}
                  className="w-72 md:w-80 h-auto object-contain"
                  sizes="320px"
                />
              </div>
            </div>

            <div>
              <div className="w-8 h-0.5 bg-saffron mb-5" />
              <h2 className="font-heading font-extrabold text-gray-900 leading-snug tracking-tight">
                Shri B. Y. Raghavendra
              </h2>
              <p className="text-[10px] text-saffron font-semibold mt-3 mb-6 uppercase tracking-widest">
                Lok Sabha Member, Shimoga
              </p>
              <div className="space-y-4 text-gray-500 leading-relaxed text-sm">
                <p>
                  Born at Shikaripura on the banks of the Kumudwati River, Shri B. Y. Raghavendra
                  first entered national politics in 2009 by winning the Shimoga Lok Sabha election.
                  A dedicated leader, educationist, and progressive farmer, he has served the people
                  of Shimoga constituency through multiple terms in Parliament.
                </p>
                <p>
                  In the 2024 Lok Sabha elections, he secured a historic victory with a margin of
                  over 2,43,000 votes — the highest in Karnataka — reflecting the deep trust of
                  the people. He also serves as the Managing Trustee of Prerana Educational &
                  Social Trust and Swami Vivekananda Education Institution, Shikaripura.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link href="/about" className="btn-primary">
                  Read Full Bio
                </Link>
                <Link href="/achievements" className="btn-outline">
                  View Achievements
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <StatsGrid stats={homeStats} variant="saffron" />

      {/* News/Updates */}
      <section className="bg-gray-50">
        <div className="container-custom section-padding">
          <SectionTitle
            title="Latest Updates"
            subtitle="Key initiatives for the development of Shimoga"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {newsItems.map((item, i) => (
              <NewsCard key={i} {...item} link="/achievements" />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/achievements" className="btn-outline text-sm">
              View All Achievements
            </Link>
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section className="bg-gray-900">
        <div className="container-custom section-padding">
          <SectionTitle title="Media" light />

          {/* Photo Gallery Grid — masonry-style layout */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
            {/* Large featured image */}
            <Link href="/media" className="group relative col-span-2 row-span-2 rounded-xl overflow-hidden">
              <img src="/images/gallery/7.jpg" alt="BJP Rally Speech" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block px-2.5 py-1 bg-saffron/90 text-white text-[10px] font-bold uppercase tracking-wider rounded mb-2">Photo Gallery</span>
                <p className="text-white font-bold text-sm">Public Rallies & Events</p>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </div>
            </Link>

            {/* Smaller gallery images */}
            {[
              { img: "/images/gallery/2.jpg", alt: "Temple Visit" },
              { img: "/images/gallery/3.jpg", alt: "Rally Procession" },
              { img: "/images/gallery/4.jpg", alt: "Inauguration Ceremony" },
              { img: "/images/gallery/5.jpg", alt: "DISHA Meeting" },
              { img: "/images/gallery/6.jpg", alt: "BJP Party Event" },
              { img: "/images/gallery/8.jpg", alt: "Cultural Event" },
              { img: "/images/gallery/9.jpg", alt: "Community Meeting" },
              { img: "/images/gallery/10.jpg", alt: "Constituency Visit" },
              { img: "/images/gallery/11.jpg", alt: "Public Address" },
              { img: "/images/gallery/12.jpg", alt: "Development Work" },
              { img: "/images/gallery/13.jpg", alt: "Inauguration Event" },
              { img: "/images/gallery/14.jpg", alt: "Constituency Inspection" },
            ].map((photo, i) => (
              <Link
                key={i}
                href="/media"
                className="group relative aspect-square rounded-xl overflow-hidden"
              >
                <img
                  src={photo.img}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-6 h-6 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg>
                </div>
              </Link>
            ))}
          </div>

          {/* Category Links Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
            {[
              { title: "Photo Gallery", count: "16+ Photos", href: "/media", color: "from-saffron to-orange-600" },
              { title: "Videos", count: "Speeches & Events", href: "/media", color: "from-red-600 to-red-500" },
              { title: "In Parliament", count: "Sessions & Debates", href: "/achievements", color: "from-blue-700 to-blue-500" },
              { title: "Constituency", count: "Shimoga Development", href: "/constituency", color: "from-green-700 to-green-500" },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex items-center gap-3 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.06] rounded-xl p-4 transition-all"
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center text-white flex-shrink-0`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                </div>
                <div>
                  <p className="text-white text-sm font-bold">{item.title}</p>
                  <p className="text-gray-500 text-[10px]">{item.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Video */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <SectionTitle title="Watch Latest" />
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <VideoEmbed videoId="qMtmp9v0Uss" title="Billion-Dollar Infrastructure: Bridges, Tunnels & World-Class Projects" />
            </div>
            <div className="lg:col-span-2 space-y-5">
              <h3 className="font-heading font-bold text-gray-900">
                Recent Videos
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Latest from BJP Official Channel — development, governance, and nation building.
              </p>
              <div className="space-y-3">
                {[
                  { id: "63dhYw1klck", title: "Expressway to Airways: India's Fast Track" },
                  { id: "0SapIyX3cPk", title: "PM Kisan: Support & Strength for Farmers" },
                  { id: "nNdS_dZXV1A", title: "Bharat Taxi: The Real Game Changer" },
                ].map((video) => (
                  <a
                    key={video.id}
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded border border-gray-100 hover:border-saffron/30 transition-colors"
                  >
                    <div className="w-10 h-10 bg-saffron/10 rounded flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-saffron" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">{video.title}</p>
                      <p className="text-xs text-gray-400">YouTube</p>
                    </div>
                  </a>
                ))}
              </div>
              <Link href="/media" className="btn-outline text-sm inline-block">
                All Videos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Social Feed */}
      <SocialFeed />

      {/* Government Links */}
      <GovernmentLinks />

      {/* Constituency Highlight */}
      <section className="relative bg-gray-900">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url(${img.shimogaLandscape})` }} />
        <div className="relative container-custom py-24 px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-8 h-0.5 bg-saffron mx-auto mb-6" />
          <h2 className="font-heading font-extrabold text-white mb-4 tracking-tight">
            Shimoga — Gateway to Malnad
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto mb-8 text-sm leading-relaxed">
            Home to Jog Falls, the Western Ghats, and a rich cultural heritage.
          </p>
          <Link href="/constituency" className="btn-primary inline-block">
            Explore Constituency
          </Link>
        </div>
      </section>
    </>
  );
}
