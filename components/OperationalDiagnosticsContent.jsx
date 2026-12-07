"use client";

import { useState } from "react";
import Link from "next/link";

const diagnoseAreas = [
  {
    index: "01",
    title: "Execution Reality",
    desc: "How service, kitchen, managers, shifts, standards, and handovers actually perform during pressure.",
  },
  {
    index: "02",
    title: "Unit Economics Reality",
    desc: "Whether sales convert into contribution after food cost, labour, discounts, delivery, wastage, and overhead behaviour.",
  },
  {
    index: "03",
    title: "Channel Reality",
    desc: "How dine-in, delivery, takeaway, direct ordering, aggregators, and promotions affect margin and operating load.",
  },
  {
    index: "04",
    title: "People and Leadership Reality",
    desc: "Where founder dependency, manager capability, ownership, training gaps, and decision rights affect performance.",
  },
  {
    index: "05",
    title: "Guest and Experience Reality",
    desc: "What guests experience across order flow, speed, accuracy, consistency, service recovery, and repeatability.",
  },
  {
    index: "06",
    title: "Scale Reality",
    desc: "Whether the brand can grow without multiplying weak systems, weak controls, and inconsistent outlet behaviour.",
  },
];

const separationStages = [
  {
    step: "01",
    title: "Symptoms",
    desc: "Visible problems such as complaints, delays, losses, inconsistency, pressure, or weak performance.",
  },
  {
    step: "02",
    title: "Patterns",
    desc: "The repeated behaviours and operating situations behind recurring breakdowns.",
  },
  {
    step: "03",
    title: "Root Causes",
    desc: "The system gaps, capability gaps, decision gaps, and control gaps creating the issue.",
  },
  {
    step: "04",
    title: "Pathway",
    desc: "What should be fixed, built, redesigned, stabilised, or scaled first.",
  },
];

const bestFitItems = [
  "Founders unsure what is really blocking performance.",
  "Restaurants where sales are present but profit is weak.",
  "Brands preparing to expand but unsure whether the operating base is ready.",
  "Teams struggling with consistency, execution, or accountability.",
  "Concepts that need clarity before deeper strategy or investment.",
];

const diagnosticPathways = [
  {
    index: "01",
    title: "Founder Operating Reality Diagnostic",
    desc: "For founders who need to understand what is really happening before deciding what to fix.",
    href: "/services#service-02",
  },
  {
    index: "02",
    title: "Concept-to-Operating Model Blueprint",
    desc: "For founders building from idea stage who need to turn concept into an executable operating model.",
    href: "/services#service-01",
  },
  {
    index: "03",
    title: "Restaurant Operating Strategy Blueprint",
    desc: "For brands that need a clear operating model across concept, menu, service, channels, team, and economics.",
    href: "/services#service-06",
  },
  {
    index: "04",
    title: "Boardroom-to-Floor Execution System",
    desc: "For teams that understand the plan but struggle to execute consistently during real service pressure.",
    href: "/services#service-04",
  },
  {
    index: "05",
    title: "Unit Economics & Margin Discipline Audit",
    desc: "For restaurants where sales, cost, labour, discounts, delivery, or pricing are not converting into contribution.",
    href: "/services#service-03",
  },
  {
    index: "06",
    title: "Scale Readiness Diagnostic",
    desc: "For brands preparing to expand, franchise, or add outlets without multiplying hidden weaknesses.",
    href: "/services#service-05",
  },
];

const faqs = [
  {
    q: "What is Operational Diagnostics?",
    a: "Operational Diagnostics is ProsPertize’s method for reading restaurant operating reality before recommending strategy, systems, recovery, margin action, or scale.",
  },
  {
    q: "Is this the same as a normal audit?",
    a: "No. A normal audit usually checks compliance or surface-level gaps. Operational Diagnostics looks for patterns, root causes, and the operating decisions creating the visible problem.",
  },
  {
    q: "When should a founder use Operational Diagnostics?",
    a: "Use it when performance feels unclear, when problems keep repeating, when growth is being considered, or when the founder needs a clear pathway before investing more money or effort.",
  },
  {
    q: "Is it only for troubled restaurants?",
    a: "No. It is useful for early concepts, operating restaurants, profitable brands, recovering units, and brands preparing to scale.",
  },
  {
    q: "What happens after the diagnostic?",
    a: "The diagnostic identifies the right pathway. That may be operating strategy, execution discipline, margin control, recovery, concept-to-operating model work, or scale readiness.",
  },
];

export default function OperationalDiagnosticsContent() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* 1. Hero & Why Diagnosis Comes First */}
      <section
        className="bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20"
        aria-labelledby="diagnostics-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_0.92fr] gap-8 lg:gap-14 items-center">
            <div>
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-4">
                <span
                  className="inline-block bg-[#bd4b25] w-[24px] h-[2px] mr-2.5 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                PROSPERTIZE SIGNATURE METHOD
              </p>

              <h1
                id="diagnostics-heading"
                className="text-[34px] sm:text-[46px] md:text-[54px] font-medium leading-[1.06] tracking-[-1.8px] sm:tracking-[-2.6px] text-[#171717] mb-5 md:mb-6"
              >
                Operational Diagnostics{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  before operating decisions.
                </em>
              </h1>

              <p className="text-[16px] sm:text-[17px] md:text-[18px] leading-[1.65] text-[#626262] max-w-[620px] mb-8">
                Most restaurant problems show up as sales, cost, staff, service,
                delivery, or consistency issues. Operational Diagnostics looks
                beneath the symptoms to find the operating patterns, behaviours,
                systems, and decisions creating them.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <a
                  href="https://calendly.com/vedseem-contact/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-4 px-5 py-3.5 text-[14px] font-semibold bg-[#171717] text-white hover:bg-[#bd4b25] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Discuss this challenge</span>
                  <span aria-hidden="true" className="text-base font-normal">
                    ↗
                  </span>
                </a>

                <a
                  href="#diagnostic-pathways"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#171717] hover:text-[#bd4b25] transition-colors"
                >
                  <span>Explore the Diagnostic Pathways</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            {/* Right Dark Anchor: Why diagnosis comes first */}
            <div className="bg-[#171717] text-white rounded-xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bd4b25]">
                  WHY DIAGNOSIS COMES FIRST
                </span>
                <span className="text-[11px] font-mono text-[#d58c1e]">
                  06 Lenses
                </span>
              </div>

              <p className="mt-5 text-[15px] sm:text-[16.5px] leading-[1.65] text-white/95">
                A restaurant can look busy and still be weak underneath. A brand
                can grow sales while losing margin. A team can follow SOPs and
                still fail under pressure. Operational Diagnostics gives founders
                a clear reading of what is really happening before they invest
                more time, money, people, or expansion effort.
              </p>

              <p className="mt-4 font-serif italic text-[15.5px] text-[#d58c1e]">
                Strategy that can survive Friday night.
              </p>

              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                {["Symptoms", "Patterns", "Root Causes", "Pathway"].map(
                  (step, i) => (
                    <span
                      key={step}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[11.5px] text-white/85 font-mono"
                    >
                      {String(i + 1).padStart(2, "0")} · {step}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What We Diagnose (6 Realities) */}
      <section
        id="what-we-diagnose"
        className="bg-[#fafaf8] border-y border-[#dededb] py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="diagnose-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl pb-8 border-b border-[#dededb]">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              SIX DIAGNOSTIC LENSES
            </p>
            <h2
              id="diagnose-heading"
              className="text-[30px] sm:text-[40px] md:text-[48px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717] mb-3"
            >
              What we{" "}
              <em className="font-serif italic font-normal text-[#bd4b25]">
                diagnose.
              </em>
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#626262]">
              We diagnose the operating reality behind visible business
              symptoms.
            </p>
          </div>

          <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {diagnoseAreas.map((area) => (
              <article
                key={area.index}
                className="bg-white border border-[#dededb] rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#171717] hover:shadow-sm transition-all duration-200 group"
              >
                <div>
                  <span className="inline-flex px-2.5 py-1 rounded bg-[#fafaf8] border border-[#dededb] text-[11px] font-mono font-semibold text-[#bd4b25] mb-4">
                    {area.index} / 06
                  </span>
                  <h3 className="text-[20px] sm:text-[22px] font-medium text-[#171717] leading-snug group-hover:text-[#bd4b25] transition-colors">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-[14px] sm:text-[14.5px] leading-[1.7] text-[#626262]">
                    {area.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#f0f0ed] flex items-center justify-between text-[11px] text-[#8a8a86] uppercase tracking-wider">
                  <span>Operating Lens</span>
                  <span className="h-[2px] w-6 bg-[#dededb] group-hover:w-10 group-hover:bg-[#bd4b25] transition-all duration-200 rounded-full" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What the Diagnostic Separates */}
      <section
        className="bg-white py-14 sm:py-16 md:py-20"
        aria-labelledby="separates-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl pb-8 border-b border-[#dededb]">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              ROOT-CAUSE CLARITY
            </p>
            <h2
              id="separates-heading"
              className="text-[30px] sm:text-[40px] md:text-[48px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717]"
            >
              What the diagnostic{" "}
              <em className="font-serif italic font-normal text-[#bd4b25]">
                separates.
              </em>
            </h2>
          </div>

          <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {separationStages.map((stage, idx) => (
              <div
                key={stage.step}
                className={`rounded-xl p-6 border flex flex-col justify-between transition-all duration-200 ${
                  idx === separationStages.length - 1
                    ? "bg-[#171717] border-[#171717] text-white"
                    : "bg-[#fafaf8] border-[#dededb] text-[#171717] hover:border-[#171717]"
                }`}
              >
                <div>
                  <span
                    className={`text-[11px] font-mono font-semibold ${
                      idx === separationStages.length - 1
                        ? "text-[#d58c1e]"
                        : "text-[#bd4b25]"
                    }`}
                  >
                    STAGE {stage.step}
                  </span>
                  <h3
                    className={`mt-2.5 text-[22px] font-medium leading-snug ${
                      idx === separationStages.length - 1
                        ? "text-white"
                        : "text-[#171717]"
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-3 text-[13.5px] sm:text-[14px] leading-[1.65] ${
                      idx === separationStages.length - 1
                        ? "text-[#b8b8b4]"
                        : "text-[#626262]"
                    }`}
                  >
                    {stage.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Best Fit */}
      <section
        className="bg-[#fafaf8] border-y border-[#dededb] py-14 sm:py-16 md:py-20"
        aria-labelledby="best-fit-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-14 items-start">
            <div>
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
                <span
                  className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                WHEN TO ENGAGE
              </p>
              <h2
                id="best-fit-heading"
                className="text-[30px] sm:text-[40px] md:text-[48px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717] mb-4"
              >
                Best{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  fit.
                </em>
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#626262] max-w-[400px]">
                Operational Diagnostics is built for founders and teams who want
                factual operating clarity before committing capital or scale
                effort.
              </p>
            </div>

            <ul className="flex flex-col gap-3.5">
              {bestFitItems.map((item, idx) => (
                <li
                  key={item}
                  className="bg-white border border-[#dededb] rounded-xl p-5 flex items-start gap-4 hover:border-[#171717] transition-colors"
                >
                  <span className="px-2.5 py-0.5 rounded bg-[#fafaf8] border border-[#dededb] text-[11px] font-mono font-semibold text-[#bd4b25] shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[15px] sm:text-[16px] font-medium text-[#171717] leading-snug">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Diagnostic Pathways */}
      <section
        id="diagnostic-pathways"
        className="bg-white py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="pathways-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl pb-8 border-b border-[#dededb]">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              NEXT PATHWAYS
            </p>
            <h2
              id="pathways-heading"
              className="text-[30px] sm:text-[40px] md:text-[48px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717] mb-3"
            >
              Diagnostic{" "}
              <em className="font-serif italic font-normal text-[#bd4b25]">
                pathways.
              </em>
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#626262]">
              Operational Diagnostics leads to the right next pathway, not a
              generic solution.
            </p>
          </div>

          <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {diagnosticPathways.map((pathway) => (
              <article
                key={pathway.index}
                className="bg-[#fafaf8] border border-[#dededb] rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#171717] hover:bg-white hover:shadow-sm transition-all duration-200 group"
              >
                <div>
                  <span className="inline-flex px-2.5 py-1 rounded bg-white border border-[#dededb] text-[11px] font-mono font-semibold text-[#bd4b25] mb-4">
                    PATHWAY {pathway.index}
                  </span>
                  <h3 className="text-[19px] sm:text-[21px] font-medium text-[#171717] leading-snug group-hover:text-[#bd4b25] transition-colors">
                    {pathway.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.7] text-[#626262]">
                    {pathway.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#dededb]">
                  <Link
                    href={pathway.href}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#171717] hover:text-[#bd4b25] transition-colors"
                  >
                    <span>Explore pathway</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions */}
      <section
        id="diagnostics-faq"
        className="bg-[#fafaf8] border-y border-[#dededb] py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="diag-faq-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12 items-start">
            <div>
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
                <span
                  className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                QUESTIONS ANSWERED
              </p>
              <h2
                id="diag-faq-heading"
                className="text-[30px] sm:text-[40px] md:text-[46px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717] mb-4"
              >
                Frequently asked{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  questions.
                </em>
              </h2>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#626262] max-w-[380px]">
                How Operational Diagnostics differs from standard compliance
                audits and what happens immediately afterward.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`bg-white rounded-xl border transition-colors ${
                      isOpen ? "border-[#bd4b25]" : "border-[#dededb]"
                    }`}
                  >
                    <button
                      type="button"
                      id={`diag-faq-btn-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`diag-faq-panel-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-[11px] font-mono font-semibold text-[#bd4b25]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[16px] sm:text-[17px] font-medium text-[#171717] leading-snug">
                          {item.q}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[18px] font-mono text-[#bd4b25] shrink-0"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={`diag-faq-panel-${idx}`}
                        role="region"
                        aria-labelledby={`diag-faq-btn-${idx}`}
                        className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 animate-fade-rise"
                      >
                        <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#626262] pl-7 border-l-2 border-[#bd4b25]/30">
                          {item.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final CTA & Direct Contact Strip */}
      <section className="bg-white py-14 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="rounded-xl border border-[#dededb] bg-[#fafaf8] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-3">
                START WITH CLARITY
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-medium leading-[1.15] tracking-[-1px] text-[#171717]">
                Start with{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  operating reality.
                </em>
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#626262] max-w-[560px]">
                Before deciding what to fix, build, or scale, understand what is
                really happening inside the restaurant.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="https://calendly.com/vedseem-contact/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-5 py-3.5 rounded-md bg-[#171717] text-white hover:bg-[#bd4b25] text-[13.5px] font-semibold transition-colors"
                >
                  <span>Start a conversation</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-md bg-white border border-[#dededb] text-[#171717] hover:border-[#171717] text-[13.5px] font-semibold transition-colors"
                >
                  <span>Explore all services</span>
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
                Operational Diagnostics · Strategy that can survive Friday
                night.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
