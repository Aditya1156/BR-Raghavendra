export const dynamic = "force-static";

import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import { constituencyInfo, assemblySegments } from "@/data/constituency";
import { img } from "@/data/images";

export const metadata: Metadata = {
  title: "Constituency",
  description:
    "Explore the Shimoga Lok Sabha constituency - its 8 assembly segments, development projects, and the rich heritage of the Malnad region in Karnataka.",
};

export default function ConstituencyPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-navy-dark h-[40vh] flex items-end">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${img.shimogaLandscape})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark to-transparent" />
        <div className="relative container-custom pb-12 px-4 sm:px-6 lg:px-8">
          <nav className="text-[10px] text-gray-400 mb-3 uppercase tracking-widest font-medium">
            <Link href="/" className="hover:text-saffron">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Constituency</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-shadow-lg tracking-tight">
            Shimoga Constituency
          </h1>
          <p className="text-sm text-gray-300/60 mt-2 tracking-wide">Gateway to the Malnad Region</p>
        </div>
      </section>

      {/* Constituency Overview */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Map placeholder */}
            <div className="bg-gray-100 rounded-lg aspect-[4/3] flex items-center justify-center">
              <div className="text-center p-8">
                <svg className="w-20 h-20 text-saffron mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <h3 className="font-heading font-bold text-xl text-gray-700">
                  Shimoga Constituency Map
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  Replace with actual constituency map image
                </p>
              </div>
            </div>

            {/* Key Facts */}
            <div>
              <div className="w-16 h-1 bg-saffron mb-4" />
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">
                Key Facts
              </h2>
              <div className="space-y-4">
                {[
                  { label: "District", value: constituencyInfo.district },
                  { label: "State", value: constituencyInfo.state },
                  { label: "Region", value: constituencyInfo.region },
                  { label: "Current MP", value: constituencyInfo.currentMP },
                  { label: "Party", value: constituencyInfo.party },
                  { label: "Assembly Segments", value: String(constituencyInfo.totalSegments) },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-500 font-medium">{item.label}</span>
                    <span className="text-gray-900 font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-3">Highlights</h3>
                <ul className="space-y-2">
                  {constituencyInfo.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="w-2 h-2 bg-saffron rounded-full mt-1.5 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assembly Segments */}
      <section className="bg-gray-50">
        <div className="container-custom section-padding">
          <SectionTitle
            title="8 Assembly Segments"
            subtitle="The Shimoga Lok Sabha constituency comprises the following assembly segments"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {assemblySegments.map((segment, i) => (
              <div
                key={segment.name}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-t-4 border-saffron"
              >
                <div className="text-3xl font-bold text-saffron/20 mb-2">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-heading font-bold text-gray-900 mb-2">
                  {segment.name}
                </h3>
                <p className="text-sm text-gray-500">{segment.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Projects */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <SectionTitle title="Development in Progress" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Shivamogga-Shikaripura Railway Line",
                desc: "A greenfield railway line to connect Shivamogga and Shikaripura, improving regional connectivity and economic growth.",
                status: "In Progress",
              },
              {
                title: "National Highway Upgradation",
                desc: "Multi-lane expansion of highway stretches through Shimoga constituency for faster and safer travel.",
                status: "In Progress",
              },
              {
                title: "Healthcare Facility Upgradation",
                desc: "Upgradation of district and taluk hospitals with modern equipment and expanded capacity.",
                status: "Ongoing",
              },
              {
                title: "Education Infrastructure",
                desc: "New classrooms, labs, and digital learning facilities across government schools in the constituency.",
                status: "Ongoing",
              },
            ].map((project) => (
              <div key={project.title} className="bg-gray-50 rounded-lg p-6 border-l-4 border-bjpgreen">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-heading font-bold text-gray-900">{project.title}</h3>
                  <span className="text-xs font-bold text-bjpgreen bg-bjpgreen/10 px-3 py-1 rounded-full">
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shimoga Heritage */}
      <section className="relative bg-navy-dark">
        <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: `url(${img.shimogaLandscape})` }} />
        <div className="relative container-custom section-padding">
          <SectionTitle
            title="Shimoga - Land of Waterfalls"
            subtitle="A region of breathtaking natural beauty and rich cultural heritage"
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { title: "Jog Falls", desc: "India's second-highest plunge waterfall, a majestic natural wonder on the Sharavathi river." },
              { title: "Western Ghats", desc: "A UNESCO World Heritage biodiversity hotspot with lush forests, wildlife sanctuaries, and trekking trails." },
              { title: "Keladi Heritage", desc: "Historical significance as the seat of the Keladi Nayaka dynasty, with ancient temples and forts." },
            ].map((item) => (
              <div key={item.title} className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
                <h3 className="font-heading font-bold text-white text-lg mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
