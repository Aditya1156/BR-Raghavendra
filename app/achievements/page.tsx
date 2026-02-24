"use client";

import { useState } from "react";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import StatsGrid from "@/components/StatsGrid";
import AchievementCard from "@/components/AchievementCard";
import { achievements, achievementCategories } from "@/data/achievements";
import { achievementStats } from "@/data/stats";
import { img } from "@/data/images";

const schemes = [
  { name: "Pradhan Mantri Awas Yojana", desc: "Affordable housing for all citizens" },
  { name: "Swachh Bharat Mission", desc: "Cleanliness and sanitation drive" },
  { name: "PM Kisan Samman Nidhi", desc: "Direct income support to farmers" },
  { name: "Ayushman Bharat", desc: "Health insurance for vulnerable families" },
  { name: "Jal Jeevan Mission", desc: "Clean tap water to every household" },
  { name: "PM Surya Ghar", desc: "Rooftop solar for households" },
];

export default function AchievementsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? achievements
      : achievements.filter((a) => a.category === activeCategory);

  return (
    <>
      {/* Page Hero Banner */}
      <section className="relative bg-navy-dark h-[40vh] flex items-end">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${img.hero2})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark to-transparent" />
        <div className="relative container-custom pb-12 px-4 sm:px-6 lg:px-8">
          <nav className="text-[10px] text-gray-400 mb-3 uppercase tracking-widest font-medium">
            <Link href="/" className="hover:text-saffron">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Achievements</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-shadow-lg tracking-tight">
            Achievements & Development Work
          </h1>
        </div>
      </section>

      {/* Stats */}
      <StatsGrid stats={achievementStats} variant="saffron" />

      {/* Achievement Cards */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <SectionTitle
            title="Development Initiatives"
            subtitle="Building a stronger Shimoga through focused action"
          />

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {achievementCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeCategory === cat
                    ? "bg-saffron text-white shadow-md"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((achievement) => (
              <AchievementCard
                key={achievement.id}
                title={achievement.title}
                description={achievement.description}
                category={achievement.category}
                stats={achievement.stats}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Central Government Schemes */}
      <section className="bg-gray-50">
        <div className="container-custom section-padding">
          <SectionTitle
            title="Central Government Schemes in Shimoga"
            subtitle="Key national programmes being implemented in the constituency"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {schemes.map((scheme) => (
              <div
                key={scheme.name}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-t-4 border-saffron"
              >
                <h3 className="font-heading font-bold text-gray-900 mb-2 tracking-tight text-sm">
                  {scheme.name}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">{scheme.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-saffron">
        <div className="container-custom py-16 px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-extrabold text-white mb-4 tracking-tight">
            Have a concern about Shimoga&apos;s development?
          </h2>
          <p className="text-white/70 mb-6 text-sm">
            Your feedback and suggestions are valuable for the growth of our constituency.
          </p>
          <Link href="/contact" className="bg-white text-saffron font-semibold text-sm px-8 py-3 rounded hover:bg-gray-100 transition-colors shadow-lg inline-block tracking-wide">
            Get in Touch &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
