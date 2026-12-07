"use client";

import { useState } from "react";
import Link from "next/link";

const serviceCategories = [
  { id: "all", label: "All Pathways" },
  { id: "strategy", label: "Strategy & Blueprints" },
  { id: "diagnostics", label: "Diagnostics & Audits" },
  { id: "execution", label: "Execution & Franchising" },
];

const servicePathways = [
  {
    index: "01",
    category: "strategy",
    categoryLabel: "Strategy & Launch",
    title: "Concept-to-Operating Model Blueprint",
    description:
      "For founders building from idea stage who need to convert concept, menu, service style, channels, kitchen logic, and financial assumptions into an executable restaurant operating model.",
    ctaLabel: "Explore Concept Blueprint",
    ctaHref: "/#engagement-model",
    focusTags: ["Concept & Menu", "Channels", "Kitchen Logic", "Financial Model"],
  },
  {
    index: "02",
    category: "diagnostics",
    categoryLabel: "Diagnostic",
    title: "Founder Operating Reality Diagnostic",
    description:
      "For founders who need to understand what is really happening before deciding what to fix.",
    ctaLabel: "Start Diagnostic",
    ctaHref: "/#problems",
    focusTags: ["Reality Assessment", "Root-Cause Audit", "Priority Mapping"],
  },
  {
    index: "03",
    category: "diagnostics",
    categoryLabel: "Profitability & Margin",
    title: "Unit Economics & Margin Discipline Audit",
    description:
      "Diagnose unit-level profitability, uncover margin leaks, and strengthen the cost and pricing levers that drive sustainable growth.",
    ctaLabel: "Explore Unit Economics",
    ctaHref: "/#services",
    focusTags: ["Unit P&L", "Margin Leaks", "Cost & Pricing Levers"],
  },
  {
    index: "04",
    category: "execution",
    categoryLabel: "Daily Execution",
    title: "Boardroom-to-Floor Execution",
    description:
      "Turn strategy, SOPs, and leadership intent into daily operating discipline.",
    ctaLabel: "Explore Execution",
    ctaHref: "/#services",
    focusTags: ["SOPs", "Shift Discipline", "Leadership Alignment"],
  },
  {
    index: "05",
    category: "execution",
    categoryLabel: "Expansion & Scale",
    title: "Scale Readiness",
    description:
      "Assess whether the brand can grow without multiplying weak systems.",
    ctaLabel: "Explore Scale Readiness",
    ctaHref: "/#engagement-model",
    focusTags: ["System Stress-Test", "Replication Check", "Growth Control"],
  },
  {
    index: "06",
    category: "strategy",
    categoryLabel: "Operating Alignment",
    title: "Restaurant Operating Strategy Blueprint",
    description:
      "For brands that need to align concept, menu, service, channels, team structure, unit economics, and execution into one practical operating model.",
    ctaLabel: "Explore Strategy Blueprint",
    ctaHref: "/#services",
    focusTags: ["Team Structure", "Service & Menu", "Unified Operating Model"],
  },
  {
    index: "07",
    category: "execution",
    categoryLabel: "Franchise Systems",
    title: "Franchise Operating Systems & Support",
    description:
      "For franchisors building replicable operating architecture and network support systems, and for independent franchisees improving outlet performance within existing brand standards. Two distinct engagement pathways.",
    ctaLabel: "Explore franchise support",
    ctaHref: "/franchise-operating-systems",
    focusTags: ["Franchisor Architecture", "Network Support", "Franchisee Performance"],
  },
];

export default function ServicesContent() {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleServices =
    activeCategory === "all"
      ? servicePathways
      : servicePathways.filter((s) => s.category === activeCategory);

  return (
    <>
      {/* 1. Services Hero Banner */}
      <section
        className="bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20"
        aria-labelledby="services-page-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_0.92fr] gap-8 lg:gap-14 items-center">
            <div>
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-4">
                <span
                  className="inline-block bg-[#bd4b25] w-[24px] h-[2px] mr-2.5 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                SERVICES &amp; PATHWAYS
              </p>

              <h1
                id="services-page-heading"
                className="text-[34px] sm:text-[46px] md:text-[54px] font-medium leading-[1.06] tracking-[-1.8px] sm:tracking-[-2.6px] text-[#171717] mb-5 md:mb-6"
              >
                Start with the business problem.{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  Then choose the right operating pathway.
                </em>
              </h1>

              <p className="text-[16px] sm:text-[17px] md:text-[18px] leading-[1.65] text-[#626262] max-w-[620px] mb-8">
                Some businesses need a stronger operating model. Others need to
                understand weak margins, close execution gaps, prepare to grow
                or build a franchise operating system. These pathways describe
                where ProsPertize can become involved; the right starting point
                depends on the business, not a predefined sales package.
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
                  href="#pathways-list"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#171717] hover:text-[#bd4b25] transition-colors"
                >
                  <span>Browse all 7 pathways</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            {/* Right Dark Overview Card */}
            <div className="bg-[#171717] text-white rounded-xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bd4b25]">
                  ENGAGEMENT ARCHITECTURE
                </span>
                <span className="text-[11px] font-mono text-[#d58c1e]">
                  07 Pathways
                </span>
              </div>

              <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.6] text-white/90">
                ProsPertize is a principal-led restaurant operating advisory firm
                working alongside founders, franchisors and independent
                franchisees to strengthen operating judgment, systems and
                execution.
              </p>

              <p className="mt-3 font-serif italic text-[15px] text-[#d58c1e]">
                Strategy that can survive Friday night.
              </p>

              <div className="mt-5 pt-4 border-t border-white/10 flex flex-col gap-2">
                {servicePathways.map((item) => (
                  <a
                    key={item.index}
                    href={`#service-${item.index}`}
                    onClick={() => setActiveCategory("all")}
                    className="flex items-center justify-between gap-3 text-[12.5px] text-white/75 hover:text-white transition-colors py-0.5"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-[#bd4b25] text-[11px] shrink-0">
                        {item.index}
                      </span>
                      <span className="truncate">{item.title}</span>
                    </span>
                    <span aria-hidden="true" className="text-white/40 shrink-0">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive 7-Pathway Grid */}
      <section
        id="pathways-list"
        className="bg-[#fafaf8] border-y border-[#dededb] py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="pathways-list-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#dededb]">
            <div className="max-w-2xl">
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
                <span
                  className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                OPERATING ADVISORY SERVICES
              </p>
              <h2
                id="pathways-list-heading"
                className="text-[30px] sm:text-[40px] md:text-[48px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717]"
              >
                Seven ways we{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  step into the business.
                </em>
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter operating advisory services"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#dededb] rounded-lg self-start lg:self-auto"
            >
              {serviceCategories.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    id={`svc-tab-${cat.id}`}
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-md text-[12.5px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "bg-[#171717] text-white shadow-xs"
                        : "text-[#626262] hover:text-[#171717] hover:bg-[#fafaf8]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeCategory}
            className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 animate-fade-rise"
          >
            {visibleServices.map((service, idx) => {
              const isFullSpan =
                visibleServices.length % 2 === 1 &&
                idx === visibleServices.length - 1;
              return (
                <article
                  key={service.index}
                  id={`service-${service.index}`}
                  className={`bg-white border border-[#dededb] rounded-xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#171717] hover:shadow-sm transition-all duration-200 scroll-mt-[96px] group ${
                    isFullSpan ? "md:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="px-2.5 py-1 rounded bg-[#fafaf8] border border-[#dededb] text-[11px] font-mono font-semibold text-[#bd4b25]">
                        {service.index} / 07
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#d58c1e]">
                        {service.categoryLabel}
                      </span>
                    </div>

                    <h3 className="text-[22px] sm:text-[26px] font-medium leading-[1.2] tracking-[-0.5px] text-[#171717] group-hover:text-[#bd4b25] transition-colors">
                      {service.title}
                    </h3>

                    <p
                      className={`mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#626262] ${
                        isFullSpan ? "max-w-3xl" : ""
                      }`}
                    >
                      {service.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-[#fafaf8] border border-[#dededb] text-[11.5px] font-medium text-[#171717]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#f0f0ed] flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href={service.ctaHref}
                      className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#171717] hover:text-[#bd4b25] transition-colors"
                    >
                      <span>{service.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </Link>

                    <a
                      href="https://calendly.com/vedseem-contact/30min"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12px] font-mono text-[#8a8a86] hover:text-[#171717] transition-colors"
                    >
                      Scope this engagement ↗
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Closing Consultation & Direct Contact Strip */}
      <section className="bg-white py-14 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="rounded-xl border border-[#dededb] bg-[#fafaf8] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-3">
                BESPOKE ENGAGEMENT SCOPE
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-medium leading-[1.15] tracking-[-1px] text-[#171717]">
                The right starting point{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  depends on your business.
                </em>
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#626262] max-w-[580px]">
                We never force operators into a one-size-fits-all retainer. Tell
                us where the operational pressure sits today, and we will help
                map the cleanest first step.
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
