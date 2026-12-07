"use client";

import { useState } from "react";
import Link from "next/link";

const audienceCards = [
  {
    id: "founders",
    index: "01",
    tag: "Concept to Unit Economics",
    title: "Restaurant founders & independent brands",
    description:
      "Building a concept, running an outlet or strengthening an existing restaurant business. We help connect operating strategy, unit economics, team capability and execution.",
    ctaLabel: "Explore restaurant services",
    ctaHref: "/#services",
    highlights: ["Operating strategy", "Unit economics", "Team capability", "Floor execution"],
  },
  {
    id: "multi-unit",
    index: "02",
    tag: "Consistency & Margin Control",
    title: "Multi-unit restaurant operators",
    description:
      "Managing consistency across outlets, strengthening leadership rhythm, protecting margin and preparing a workable model for controlled growth.",
    ctaLabel: "Explore operating services",
    ctaHref: "/#services",
    highlights: ["Outlet consistency", "Leadership rhythm", "Margin protection", "Controlled growth"],
  },
  {
    id: "franchisors",
    index: "03",
    tag: "Replicable Network Systems",
    title: "Franchisors",
    description:
      "Designing or strengthening franchise operating systems, preparing a replicable model and creating the support routines needed as the network develops.",
    ctaLabel: "Explore franchisor support",
    ctaHref: "/franchise-operating-systems#franchisors",
    highlights: ["Franchise systems", "Replicable model", "Network support", "Standards & SOPs"],
  },
  {
    id: "franchisees",
    index: "04",
    tag: "Outlet-Level Performance",
    title: "Independent franchisees",
    description:
      "Improving day-to-day outlet performance within the franchisor’s existing standards and decision rights. The franchisor need not be a ProsPertize client.",
    ctaLabel: "Explore franchisee support",
    ctaHref: "/franchise-operating-systems#franchisees",
    highlights: ["Daily performance", "Existing standards", "Independent advisory", "Unit profitability"],
  },
];

export default function WhoWeHelpContent() {
  const [activeProfile, setActiveProfile] = useState(audienceCards[0].id);

  const selected =
    audienceCards.find((card) => card.id === activeProfile) || audienceCards[0];

  return (
    <>
      {/* Hero / Intro Banner */}
      <section
        className="bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20"
        aria-labelledby="who-we-help-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.9fr] gap-8 lg:gap-14 items-center">
            <div>
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-4">
                <span
                  className="inline-block bg-[#bd4b25] w-[24px] h-[2px] mr-2.5 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                WHO WE HELP
              </p>

              <h1
                id="who-we-help-heading"
                className="text-[34px] sm:text-[46px] md:text-[56px] font-medium leading-[1.06] tracking-[-1.8px] sm:tracking-[-2.8px] text-[#171717] mb-5 md:mb-6"
              >
                Different restaurant businesses.{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  Different operating pressures.
                </em>
              </h1>

              <p className="text-[16px] sm:text-[17px] md:text-[18px] leading-[1.65] text-[#626262] max-w-[600px] mb-8">
                ProsPertize works with owners and leadership teams who need
                practical operating judgment, systems or performance support.
                The right engagement depends on the responsibility they carry
                and the problem they need to resolve.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <a
                  href="https://calendly.com/vedseem-contact/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-4 px-5 py-3.5 text-[14px] font-semibold bg-[#171717] text-white hover:bg-[#bd4b25] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Discuss your operating situation</span>
                  <span aria-hidden="true" className="text-base font-normal">
                    ↗
                  </span>
                </a>

                <a
                  href="#audience-pathways"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#171717] hover:text-[#bd4b25] transition-colors"
                >
                  <span>Explore operating profiles</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            {/* Right Column: Principal-Led Summary Card */}
            <div className="bg-[#171717] text-white rounded-xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bd4b25]">
                  PRINCIPAL-LED ADVISORY
                </span>
                <span className="text-[11px] font-mono text-[#d58c1e]">
                  04 Profiles
                </span>
              </div>

              <p className="mt-5 text-[16px] sm:text-[18px] font-medium leading-[1.5] text-white">
                ProsPertize is a principal-led restaurant operating advisory firm
                working alongside founders, franchisors and independent
                franchisees to strengthen operating judgment, systems and
                execution.
              </p>

              <p className="mt-4 font-serif italic text-[16px] text-[#d58c1e]">
                Strategy that can survive Friday night.
              </p>

              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-3 text-[12px]">
                {audienceCards.map((card) => (
                  <a
                    key={card.id}
                    href={`#card-${card.id}`}
                    onClick={() => setActiveProfile(card.id)}
                    className="flex items-center gap-2 text-white/75 hover:text-white transition-colors py-1"
                  >
                    <span className="font-mono text-[#bd4b25] text-[11px]">
                      {card.index}
                    </span>
                    <span className="truncate">{card.title}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Operating Profiles Grid */}
      <section
        id="audience-pathways"
        className="bg-[#fafaf8] border-y border-[#dededb] py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="pathways-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl pb-8 border-b border-[#dededb]">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              TAILORED PATHWAYS
            </p>
            <h2
              id="pathways-heading"
              className="text-[30px] sm:text-[40px] md:text-[48px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717]"
            >
              Who we work with —{" "}
              <em className="font-serif italic font-normal text-[#bd4b25]">
                and where we step in.
              </em>
            </h2>
          </div>

          <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {audienceCards.map((card) => {
              const isHighlighted = card.id === activeProfile;
              return (
                <article
                  key={card.id}
                  id={`card-${card.id}`}
                  onMouseEnter={() => setActiveProfile(card.id)}
                  className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 bg-white scroll-mt-[96px] ${
                    isHighlighted
                      ? "border-2 border-[#bd4b25] shadow-md -translate-y-0.5"
                      : "border border-[#dededb] hover:border-[#171717] hover:shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="px-2.5 py-1 rounded bg-[#fafaf8] border border-[#dededb] text-[11px] font-mono font-semibold text-[#bd4b25]">
                        {card.index} / 04
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#d58c1e]">
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="text-[22px] sm:text-[26px] font-medium leading-[1.2] tracking-[-0.5px] text-[#171717]">
                      {card.title}
                    </h3>

                    <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#626262]">
                      {card.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {card.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-[#fafaf8] border border-[#dededb] text-[11.5px] font-medium text-[#171717]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#f0f0ed] flex items-center justify-between gap-4">
                    <Link
                      href={card.ctaHref}
                      className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#171717] hover:text-[#bd4b25] transition-colors"
                    >
                      <span>{card.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </Link>

                    <a
                      href="https://calendly.com/vedseem-contact/30min"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12px] font-mono text-[#8a8a86] hover:text-[#171717] transition-colors"
                    >
                      Book call ↗
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Interactive Pathway Consultation Strip */}
      <section className="bg-white py-14 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="rounded-xl border border-[#dededb] bg-[#fafaf8] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-3">
                SELECTED PROFILE · {selected.index}
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-medium leading-[1.15] tracking-[-1px] text-[#171717]">
                Not sure which engagement fits{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  your responsibility?
                </em>
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#626262] max-w-[580px]">
                Whether you are shaping a single flagship outlet, managing
                consistency across multiple locations, packaging a franchise
                system, or improving performance inside an existing franchise
                unit—start with a direct conversation about your operating
                challenge.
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
                  href="/#problems"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-md bg-white border border-[#dededb] text-[#171717] hover:border-[#171717] text-[13.5px] font-semibold transition-colors"
                >
                  <span>See common growth problems</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="bg-white border border-[#dededb] rounded-xl p-6 flex flex-col gap-4">
              <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#8a8a86]">
                GET IN TOUCH DIRECTLY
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
                Switch highlighted profile above or reach out directly to scope
                the right advisory engagement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
