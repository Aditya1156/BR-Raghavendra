"use client";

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
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  const newsItemsData = (t('home.news.items') as unknown as Array<{title: string; date: string; excerpt: string}>);
  const newsItems = newsItemsData.map((item, i) => ({
    ...item,
    image: [img.railway, img.infrastructure, img.healthcare, img.education][i],
  }));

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
                {t('home.aboutBrief.name')}
              </h2>
              <p className="text-[10px] text-saffron font-semibold mt-3 mb-6 uppercase tracking-widest">
                {t('home.aboutBrief.subtitle')}
              </p>
              <div className="space-y-4 text-gray-500 leading-relaxed text-sm">
                <p>
                  {t('home.aboutBrief.para1')}
                </p>
                <p>
                  {t('home.aboutBrief.para2')}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link href="/about" className="btn-primary">
                  {t('common.readFullBio')}
                </Link>
                <Link href="/achievements" className="btn-outline">
                  {t('common.viewAchievements')}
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
            title={t('home.news.title')}
            subtitle={t('home.news.subtitle')}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {newsItems.map((item, i) => (
              <NewsCard key={i} {...item} link="/achievements" />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/achievements" className="btn-outline text-sm">
              {t('common.viewAllAchievements')}
            </Link>
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section className="bg-gray-900">
        <div className="container-custom section-padding">
          <SectionTitle title={t('home.media.title')} light />

          {/* Photo Gallery Grid — masonry-style layout */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
            {/* Large featured image */}
            <Link href="/media" className="group relative col-span-2 row-span-2 rounded-xl overflow-hidden">
              <Image src="/images/gallery/7.jpg" alt={t('home.galleryAlts.bjpRallySpeech')} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block px-2.5 py-1 bg-saffron/90 text-white text-[10px] font-bold uppercase tracking-wider rounded mb-2">{t('home.media.photoGallery')}</span>
                <p className="text-white font-bold text-sm">{t('home.media.publicRallies')}</p>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </div>
            </Link>

            {/* Smaller gallery images */}
            {[
              { img: "/images/gallery/2.jpg", alt: t('home.galleryAlts.templeVisit') },
              { img: "/images/gallery/3.jpg", alt: t('home.galleryAlts.rallyProcession') },
              { img: "/images/gallery/4.jpg", alt: t('home.galleryAlts.inaugurationCeremony') },
              { img: "/images/gallery/5.jpg", alt: t('home.galleryAlts.dishaMeeting') },
              { img: "/images/gallery/6.jpg", alt: t('home.galleryAlts.bjpPartyEvent') },
              { img: "/images/gallery/8.jpg", alt: t('home.galleryAlts.culturalEvent') },
              { img: "/images/gallery/9.jpg", alt: t('home.galleryAlts.communityMeeting') },
              { img: "/images/gallery/10.jpg", alt: t('home.galleryAlts.constituencyVisit') },
              { img: "/images/gallery/11.jpg", alt: t('home.galleryAlts.publicAddress') },
              { img: "/images/gallery/12.jpg", alt: t('home.galleryAlts.developmentWork') },
              { img: "/images/gallery/13.jpg", alt: t('home.galleryAlts.inaugurationEvent') },
              { img: "/images/gallery/14.jpg", alt: t('home.galleryAlts.constituencyInspection') },
            ].map((photo, i) => (
              <Link
                key={i}
                href="/media"
                className="group relative aspect-square rounded-xl overflow-hidden"
              >
                <Image
                  src={photo.img}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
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
              { title: t('home.media.photoGallery'), count: t('home.media.photos16'), href: "/media", color: "from-saffron to-orange-600" },
              { title: t('home.media.videos'), count: t('home.media.speechesEvents'), href: "/media", color: "from-red-600 to-red-500" },
              { title: t('home.media.inParliament'), count: t('home.media.sessionsDebates'), href: "/achievements", color: "from-blue-700 to-blue-500" },
              { title: t('home.media.constituency'), count: t('home.media.shimogaDevelopment'), href: "/constituency", color: "from-green-700 to-green-500" },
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
          <SectionTitle title={t('home.video.title')} />
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <VideoEmbed videoId="qMtmp9v0Uss" title="Billion-Dollar Infrastructure: Bridges, Tunnels & World-Class Projects" />
            </div>
            <div className="lg:col-span-2 space-y-5">
              <h3 className="font-heading font-bold text-gray-900">
                {t('home.video.recentVideos')}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {t('home.video.description')}
              </p>
              <div className="space-y-3">
                {[
                  { id: "63dhYw1klck", title: t('home.video.video1') },
                  { id: "0SapIyX3cPk", title: t('home.video.video2') },
                  { id: "nNdS_dZXV1A", title: t('home.video.video3') },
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
                {t('common.allVideos')}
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
            {t('home.constituencyHighlight.title')}
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto mb-8 text-sm leading-relaxed">
            {t('home.constituencyHighlight.subtitle')}
          </p>
          <Link href="/constituency" className="btn-primary inline-block">
            {t('common.exploreConstituency')}
          </Link>
        </div>
      </section>
    </>
  );
}
