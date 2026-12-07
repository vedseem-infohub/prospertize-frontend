"use client";

import Link from "next/link";

const missionPillars = [
  {
    index: "01",
    label: "OUR PURPOSE",
    title: "Mission",
    body: "Help restaurant businesses make clearer decisions, build stronger operating capability and create systems their people can run with consistency and accountability.",
    tag: "Clarity & Accountability",
  },
  {
    index: "02",
    label: "HOW WE ENGAGE",
    title: "Philosophy",
    body: "Every restaurant business has its own history, pressures and ambitions. We start by listening and understanding the operating reality. We challenge respectfully, work through choices alongside the people responsible, and support action within an agreed scope. Our value is not measured by how dependent a client becomes on us, but by the capability left behind.",
    tag: "Capability Over Dependency",
  },
];

const teamStrengths = [
  {
    code: "01",
    title: "Corporate & field training",
    desc: "Structured onboarding, skill transfer, and floor coaching designed to hold standards across shifts and locations.",
  },
  {
    code: "02",
    title: "Frontline operations",
    desc: "Hands-on experience across QSRs, multi-unit dining, and high-volume service environments.",
  },
  {
    code: "03",
    title: "Business development",
    desc: "Commercial perspective connecting guest demand, store economics, and controlled network expansion.",
  },
  {
    code: "04",
    title: "Administrative support",
    desc: "Structured governance, documentation discipline, and specialist coordination across active mandates.",
  },
];

const leadershipTeam = [
  {
    index: "01",
    name: "Mohammad Anas",
    role: "Co-Founder & Strategic Advisor",
    image: "/mohammad-anas.jpg",
    statNum: "30 yrs",
    statLabel: "Frontline QSR & multi-unit leadership",
    bio: "Mohammad Anas brings three decades of experience across frontline QSR operations, multi-unit leadership, restaurant launches, performance improvement and operating-system development. He works directly with founders and senior teams to connect operating judgment with practical execution.",
  },
  {
    index: "02",
    name: "Prabhakar",
    role: "Co-Founder & Operational Advisor",
    image: "/prabhakar.jpg",
    statNum: "High-volume",
    statLabel: "QSR, multiplex & service environments",
    bio: "Prabhakar brings an operating perspective across QSR, multiplex and high-volume service environments, connecting guest flow, commercial priorities, facilities and day-to-day execution.",
  },
];

export default function AboutContent() {
  return (
    <>
      {/* 1. Hero / About ProsPertize Intro */}
      <section
        className="bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20"
        aria-labelledby="about-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.9fr] gap-8 lg:gap-14 items-center">
            <div>
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-4">
                <span
                  className="inline-block bg-[#bd4b25] w-[24px] h-[2px] mr-2.5 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                ABOUT PROSPERTIZE
              </p>

              <h1
                id="about-heading"
                className="text-[34px] sm:text-[46px] md:text-[56px] font-medium leading-[1.06] tracking-[-1.8px] sm:tracking-[-2.8px] text-[#171717] mb-5 md:mb-6"
              >
                Built from the realities of{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  running restaurants.
                </em>
              </h1>

              <p className="text-[16px] sm:text-[17px] md:text-[18px] leading-[1.65] text-[#626262] max-w-[600px] mb-8">
                ProsPertize works alongside restaurant founders, owners and
                operating leaders. We bring practical experience, independent
                judgment and direct involvement to the decisions that shape
                daily performance—across restaurant operations, franchising,
                people, systems and growth.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <a
                  href="https://calendly.com/vedseem-contact/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-4 px-5 py-3.5 text-[14px] font-semibold bg-[#171717] text-white hover:bg-[#bd4b25] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Discuss an operating challenge</span>
                  <span aria-hidden="true" className="text-base font-normal">
                    ↗
                  </span>
                </a>

                <a
                  href="#founders"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#171717] hover:text-[#bd4b25] transition-colors"
                >
                  <span>Meet the co-founders</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            {/* Right Column: Practice Anchor Card */}
            <div className="bg-[#171717] text-white rounded-xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bd4b25]">
                  OPERATING PARTNERS
                </span>
                <span className="text-[11px] font-mono text-[#d58c1e]">
                  Principal-Led
                </span>
              </div>

              <p className="mt-5 text-[16px] sm:text-[18px] font-medium leading-[1.55] text-white">
                ProsPertize is a principal-led restaurant operating advisory firm
                working alongside founders, franchisors and independent
                franchisees to strengthen operating judgment, systems and
                execution.
              </p>

              <p className="mt-4 font-serif italic text-[16px] text-[#d58c1e]">
                Strategy that can survive Friday night.
              </p>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                {[
                  "Operations",
                  "Franchising",
                  "People",
                  "Systems",
                  "Growth",
                ].map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[11.5px] text-white/85"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission & Philosophy */}
      <section
        id="mission"
        className="bg-[#fafaf8] border-y border-[#dededb] py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="mission-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl pb-8 border-b border-[#dededb]">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              PURPOSE &amp; PRINCIPLES
            </p>
            <h2
              id="mission-heading"
              className="text-[30px] sm:text-[40px] md:text-[48px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717]"
            >
              Mission &amp;{" "}
              <em className="font-serif italic font-normal text-[#bd4b25]">
                Philosophy.
              </em>
            </h2>
          </div>

          <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {missionPillars.map((pillar) => (
              <article
                key={pillar.title}
                className="bg-white border border-[#dededb] rounded-xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#171717] hover:shadow-sm transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="px-2.5 py-1 rounded bg-[#fafaf8] border border-[#dededb] text-[11px] font-mono font-semibold text-[#bd4b25]">
                      {pillar.index} · {pillar.label}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#d58c1e]">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="text-[24px] sm:text-[28px] font-medium text-[#171717] leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.75] text-[#626262]">
                    {pillar.body}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#f0f0ed] flex items-center justify-between text-[11px] text-[#8a8a86] uppercase tracking-wider">
                  <span>Operating Standard</span>
                  <span className="h-[2px] w-8 bg-[#bd4b25] rounded-full" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Principal-led. Team-supported. */}
      <section
        className="bg-white py-14 sm:py-16 md:py-20"
        aria-labelledby="team-model-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-14 items-start">
            <div>
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
                <span
                  className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                HOW WE WORK
              </p>
              <h2
                id="team-model-heading"
                className="text-[30px] sm:text-[40px] md:text-[46px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717] mb-4"
              >
                Principal-led.{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  Team-supported.
                </em>
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#626262]">
                ProsPertize brings together experienced colleagues who have worked
                with one another across QSR, restaurant operations and
                high-volume customer environments. Their complementary strengths
                include corporate and field training, frontline operations,
                business development and administrative support. Engagements are
                led closely, with specialist expertise brought into the work
                where it adds value.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {teamStrengths.map((item) => (
                <div
                  key={item.code}
                  className="bg-[#fafaf8] border border-[#dededb] rounded-xl p-5 hover:border-[#171717] transition-colors"
                >
                  <span className="text-[11px] font-mono font-semibold text-[#bd4b25]">
                    {item.code}
                  </span>
                  <h3 className="mt-2 text-[17px] font-medium text-[#171717] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#626262]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Co-Founders & Leadership */}
      <section
        id="founders"
        className="bg-[#fafaf8] border-y border-[#dededb] py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="founders-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#dededb]">
            <div className="max-w-2xl">
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
                <span
                  className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                FOUNDERS
              </p>
              <h2
                id="founders-heading"
                className="text-[30px] sm:text-[40px] md:text-[48px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717]"
              >
                Co-Founders &amp;{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  Leadership.
                </em>
              </h2>
            </div>

            <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#626262] max-w-[440px]">
              Direct involvement from senior practitioners who connect
              boardroom decisions with floor-level operational reality.
            </p>
          </div>

          <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {leadershipTeam.map((leader) => (
              <article
                key={leader.name}
                className="bg-white border border-[#dededb] rounded-xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#171717] hover:shadow-sm transition-all duration-300 group"
              >
                <div>
                  <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start sm:items-center">
                    <div className="relative w-32 h-32 sm:w-40 sm:h-40 shrink-0 rounded-xl bg-[#fafaf8] border border-[#dededb] overflow-hidden shadow-2xs">
                      <img
                        src={leader.image}
                        alt={`${leader.name} — ${leader.role}`}
                        className="w-full h-full object-cover object-top block transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#171717]/85 text-white text-[10px] font-mono font-semibold">
                        {leader.index}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[1.5px] text-[#bd4b25]">
                        {leader.role}
                      </p>

                      <h3 className="mt-1.5 text-[26px] sm:text-[30px] font-medium leading-[1.12] tracking-[-0.8px] text-[#171717]">
                        {leader.name}
                      </h3>

                      <div className="mt-4 pt-3.5 border-t border-[#dededb] flex flex-wrap items-baseline gap-2.5">
                        <span className="text-[20px] sm:text-[22px] font-medium leading-none tabular-nums text-[#d58c1e]">
                          {leader.statNum}
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[#626262]">
                          {leader.statLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#626262]">
                    {leader.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Direct Contact & Next Step Strip */}
      <section className="bg-white py-14 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="rounded-xl border border-[#dededb] bg-[#fafaf8] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-3">
                WORK WITH PROSPERTIZE
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-medium leading-[1.15] tracking-[-1px] text-[#171717]">
                Ready to discuss{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  your operating reality?
                </em>
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#626262] max-w-[560px]">
                Connect with our principals to scope the right operating,
                franchising, or turnaround support for your restaurant business.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="https://calendly.com/vedseem-contact/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-5 py-3.5 rounded-md bg-[#171717] text-white hover:bg-[#bd4b25] text-[13.5px] font-semibold transition-colors"
                >
                  <span>Discuss an operating challenge</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <Link
                  href="/who-we-help"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-md bg-white border border-[#dededb] text-[#171717] hover:border-[#171717] text-[13.5px] font-semibold transition-colors"
                >
                  <span>Explore who we help</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="bg-white border border-[#dededb] rounded-xl p-6 flex flex-col gap-4">
              <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#8a8a86]">
                GET IN TOUCH
              </p>

              <a
                href="tel:+919899877866"
                className="flex items-center justify-between py-2.5 border-b border-[#f0f0ed] text-[15px] font-medium text-[#171717] hover:text-[#bd4b25] transition-colors"
              >
                <span>+91 9899 87 7866</span>
                <span aria-hidden="true" className="text-xs text-[#8a8a86]">
                  Call ↗
                </span>
              </a>

              <a
                href="mailto:care@prospertize.com"
                className="flex items-center justify-between py-2.5 border-b border-[#f0f0ed] text-[15px] font-medium text-[#171717] hover:text-[#bd4b25] transition-colors"
              >
                <span>care@prospertize.com</span>
                <span aria-hidden="true" className="text-xs text-[#8a8a86]">
                  Email ↗
                </span>
              </a>

              <p className="text-[12.5px] text-[#626262] pt-1">
                Principal-led restaurant operating advisory · Strategy that can
                survive Friday night.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
