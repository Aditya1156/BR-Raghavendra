export const dynamic = "force-static";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import TimelineItem from "@/components/TimelineItem";
import { politicalTimeline } from "@/data/timeline";
import { img } from "@/data/images";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Shri B. Y. Raghavendra, four-time Member of Parliament from Shimoga, Karnataka. His political journey, vision, and commitment to development.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Hero Banner */}
      <section className="relative bg-navy-dark h-[40vh] flex items-end">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${img.hero1})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark to-transparent" />
        <div className="relative container-custom pb-12 px-4 sm:px-6 lg:px-8">
          <nav className="text-[10px] text-gray-400 mb-3 uppercase tracking-widest font-medium">
            <Link href="/" className="hover:text-saffron">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">About</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-shadow-lg tracking-tight">
            About Shri B. Y. Raghavendra
          </h1>
        </div>
      </section>

      {/* Profile Section */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg sticky top-20">
                <div className="relative h-96">
                  <Image
                    src={img.profileFormal}
                    alt="Shri B. Y. Raghavendra"
                    fill
                    className="object-cover object-top"
                    sizes="400px"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-heading font-bold text-lg text-gray-900">
                    Shri B. Y. Raghavendra
                  </h2>
                  <p className="text-[10px] text-saffron font-semibold mt-2 uppercase tracking-widest">
                    Lok Sabha Member, Shimoga
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    Bharatiya Janata Party
                  </p>

                  <div className="border-t border-gray-200 mt-4 pt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">Born</span>
                      <span className="text-gray-700 font-semibold">16 August 1973</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">Birthplace</span>
                      <span className="text-gray-700 font-medium">Shikaripura, Shimoga</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">Father</span>
                      <span className="text-gray-700 font-medium">Shri B. S. Yediyurappa</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">Mother</span>
                      <span className="text-gray-700 font-medium">Smt. Maithradevi</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">Education</span>
                      <span className="text-gray-700 font-medium">BBM, ATNCC Shimoga</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">Spouse</span>
                      <span className="text-gray-700 font-medium">Smt. Tejaswini</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">First Elected MP</span>
                      <span className="text-gray-700 font-medium">2009</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 uppercase tracking-wider">Constituency</span>
                      <span className="text-gray-700 font-medium">Shimoga</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 mt-4 pt-4">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-2">Address</p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Maitri Nilaya, 7th Cross, 3rd Stage, 2nd Block, Vinobhanagar, Shimoga
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Biography */}
            <div className="lg:col-span-2 prose prose-gray max-w-none">
              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight mt-0">
                Early Life & Education
              </h3>
              <p>
                Shri B. Y. Raghavendra was born on 16 August 1973 to Shri B. S. Yediyurappa and
                Smt. Maithradevi at Shikaripura, situated on the banks of the Kumudwati River in
                Shimoga district, Karnataka. Growing up in a family deeply rooted in public service,
                he developed an early inclination towards community work and leadership.
              </p>
              <p>
                He completed his primary and high school education at Shikaripura and Channenahalli
                School in Bengaluru, followed by PUC at DVS College. He then earned his Bachelor of
                Business Management (BBM) from Acharya Tulasi National Institute of Education College
                (ATNCC), Shimoga. In 1997, he married Smt. Tejaswini of Gadag district, and the couple
                has two children — Subhash and Bhagat.
              </p>

              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight">
                Social & Educational Contributions
              </h3>
              <p>
                In 1993, Raghavendra was elected as a Senate Member of Kuvempu University. As a
                progressive farmer in Shikaripura taluk, he pioneered innovative methods of farming
                with minimum use of water and nature-friendly techniques.
              </p>
              <p>
                Since 1999, as the Managing Trustee and Secretary of Smt. Gangamma Veerabhadrashasthri
                Memorial Trust and Swami Vivekananda Education Institute of Shikaripura, he has been
                contributing towards quality education through primary schools, high schools,
                undergraduate colleges, D.Ed colleges, and nursing colleges.
              </p>
              <p>
                In 2008, he founded the PES Engineering College through Prerana Educational and Social
                Trust — one of the state&apos;s prestigious educational institutes. He also serves as
                the Managing Trustee of PU College, BBM and MBA Colleges, and established a CBSE
                institute in Shikaripura town for primary and high school education.
              </p>

              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight">
                Entry into Politics
              </h3>
              <p>
                Raghavendra entered the political field in 2007, winning his first election as
                Municipal Corporator of Doddapete, Shikaripura. In 2009, he actively participated in
                state-level conferences, cooperative conventions, and conferences held by various
                social groups.
              </p>

              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight">
                Parliamentary Career
              </h3>
              <p>
                In May 2009, he entered national politics with the 15th Lok Sabha election, winning
                against a former Chief Minister of Karnataka to become a Member of Parliament from
                Shimoga constituency for the first time.
              </p>
              <p>
                In 2014, he won the by-election from Shikaripura to become a Member of the Legislative
                Assembly, defeating Congress candidate Shri S. Shanthaveerappa. In November 2018, he
                re-entered the 16th Lok Sabha with a majority in a by-election from Shimoga constituency,
                defeating Janata Dal candidate Shri S. Madhu Bangarappa.
              </p>
              <p>
                In 2019, he entered the 17th Lok Sabha by winning the general elections from Shimoga,
                raising over 220 parliamentary questions on railways, healthcare, agriculture, and
                infrastructure development.
              </p>
              <p>
                In the 2024 Lok Sabha elections, Raghavendra achieved a historic victory with a
                record margin of over 2,43,000 votes — the highest in Karnataka — demonstrating the
                deep trust and confidence placed in him by the people.
              </p>

              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight">
                Social Responsibilities
              </h3>
              <ul>
                <li>Member of the Lok Sabha, Shimoga</li>
                <li>Former MLA, Shikaripura</li>
                <li>Management Trustee, Prerana Educational & Social Trust, Shimoga</li>
                <li>Secretary, Swami Vivekananda Education Institution (R), Shikaripura</li>
                <li>Management Trustee, Smt. Gangamma Veerabhadra Shastri Memorial Trust (R), Shikaripura</li>
              </ul>

              <h3 className="font-heading text-xl font-bold text-gray-900 tracking-tight">
                Vision for Shimoga
              </h3>
              <p>
                Raghavendra&apos;s vision for Shimoga focuses on holistic development encompassing
                infrastructure, healthcare, education, agriculture, and digital connectivity. Key
                priorities include:
              </p>
              <ul>
                <li>Railway connectivity, including the Shivamogga-Shikaripura Railway Line</li>
                <li>National Highway expansion and road infrastructure</li>
                <li>Healthcare facility upgradation across all taluks</li>
                <li>Education and skill development for youth empowerment</li>
                <li>Agricultural support and irrigation improvements</li>
                <li>Digital connectivity in remote Malnad areas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Political Timeline */}
      <section className="bg-gray-50">
        <div className="container-custom section-padding">
          <SectionTitle title="Political Journey" subtitle="A timeline of service and leadership" />
          {/* Center line for desktop */}
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-saffron/20 -translate-x-1/2" />
            {politicalTimeline.map((entry, i) => (
              <TimelineItem
                key={entry.year}
                year={entry.year}
                title={entry.title}
                description={entry.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Parliamentary Engagement */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <SectionTitle title="Parliamentary Engagement" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: "220+", label: "Questions in 17th Lok Sabha" },
              { number: "17", label: "Debates Participated" },
              { number: "39+", label: "Questions in 18th Lok Sabha" },
              { number: "4", label: "Focus Areas: Railway, Health, Agriculture, Infrastructure" },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-6 text-center">
                <div className="text-2xl font-heading font-extrabold text-saffron mb-2 tracking-tight">{item.number}</div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
