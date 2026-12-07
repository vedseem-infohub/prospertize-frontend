"use client";

import { useState } from "react";
import Link from "next/link";

const franchisorWorkItems = [
  "Operating-model and franchise-readiness review",
  "Brand standards, brand bible and operating manuals",
  "Restaurant SOPs, controls and quality routines",
  "Opening and franchisee onboarding systems",
  "Field and corporate training pathways",
  "Operating roles, governance and decision rights",
  "Supply, food-safety and quality-control routines",
  "Field-support visits, performance reviews and corrective actions",
  "Reporting, escalation and ongoing network-support cadence",
];

const franchiseeHelpItems = [
  "Outlet-level unit economics and cost discipline",
  "Labour deployment, scheduling and team capability",
  "Kitchen, service and guest-experience execution",
  "Inventory, wastage and operating controls",
  "Manager routines and frontline training",
  "Local performance diagnosis and corrective action",
  "Issue escalation and implementation within the franchise agreement",
];

const faqs = [
  {
    q: "Does our franchisor need to be a ProsPertize client?",
    a: "No. Independent franchisees may engage ProsPertize for permitted outlet-level operating support even when their franchisor has no relationship with us.",
  },
  {
    q: "Do you develop the full franchise business and legal structure?",
    a: "We focus on restaurant operating architecture, documentation, implementation and support systems. Franchise agreements, disclosure documents and other regulated legal requirements remain with appropriately qualified specialists.",
  },
  {
    q: "Can ProsPertize support a network after system development?",
    a: "Yes, where agreed. The scope may include field support, operating reviews, training, standards adoption and performance-improvement routines. Responsibilities and decision rights are defined for each engagement.",
  },
  {
    q: "Do you guarantee franchise performance?",
    a: "No. Results depend on the business model, execution, people, economics and market conditions. We focus on sound operating decisions, workable systems and disciplined support.",
  },
];

export default function FranchiseSystemsContent() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* 1. Hero Banner */}
      <section
        className="bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20"
        aria-labelledby="franchise-systems-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_0.92fr] gap-8 lg:gap-14 items-center">
            <div>
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-4">
                <span
                  className="inline-block bg-[#bd4b25] w-[24px] h-[2px] mr-2.5 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                FRANCHISE OPERATING SYSTEMS &amp; SUPPORT
              </p>

              <h1
                id="franchise-systems-heading"
                className="text-[34px] sm:text-[46px] md:text-[54px] font-medium leading-[1.06] tracking-[-1.8px] sm:tracking-[-2.6px] text-[#171717] mb-5 md:mb-6"
              >
                Practical operating support for{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  franchisors and independent franchisees.
                </em>
              </h1>

              <p className="text-[16px] sm:text-[17px] md:text-[18px] leading-[1.65] text-[#626262] max-w-[620px] mb-8">
                Franchisors and individual franchisees need different kinds of
                help. ProsPertize serves both as separate client groups. A
                franchisee does not need to belong to a franchisor we work with;
                a franchisor does not need to engage us to support every outlet
                in its network.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <a
                  href="https://calendly.com/vedseem-contact/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-4 px-5 py-3.5 text-[14px] font-semibold bg-[#171717] text-white hover:bg-[#bd4b25] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Discuss a franchise operating challenge</span>
                  <span aria-hidden="true" className="text-base font-normal">
                    ↗
                  </span>
                </a>

                <div className="flex flex-wrap items-center gap-4 text-[13.5px] font-semibold text-[#171717]">
                  <a
                    href="#franchisors"
                    className="hover:text-[#bd4b25] transition-colors inline-flex items-center gap-1"
                  >
                    <span>For franchisors</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <span className="text-[#dededb]">|</span>
                  <a
                    href="#franchisees"
                    className="hover:text-[#bd4b25] transition-colors inline-flex items-center gap-1"
                  >
                    <span>For franchisees</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Dual Pathway Summary Card */}
            <div className="bg-[#171717] text-white rounded-xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bd4b25]">
                  SEPARATE CLIENT PATHWAYS
                </span>
                <span className="text-[11px] font-mono text-[#d58c1e]">
                  02 Tracks
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-4">
                <a
                  href="#franchisors"
                  className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-[#bd4b25] transition-colors block group"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#d58c1e] mb-1">
                    <span>TRACK 01 · NETWORK ARCHITECTURE</span>
                    <span aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">
                      →
                    </span>
                  </div>
                  <p className="text-[15px] font-medium text-white">
                    For Franchisors
                  </p>
                  <p className="mt-1 text-[12.5px] text-white/70 leading-relaxed">
                    Build replicable operating systems, manuals, onboarding, and
                    ongoing network support routines.
                  </p>
                </a>

                <a
                  href="#franchisees"
                  className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-[#bd4b25] transition-colors block group"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#d58c1e] mb-1">
                    <span>TRACK 02 · OUTLET EXECUTION</span>
                    <span aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">
                      →
                    </span>
                  </div>
                  <p className="text-[15px] font-medium text-white">
                    For Independent Franchisees
                  </p>
                  <p className="mt-1 text-[12.5px] text-white/70 leading-relaxed">
                    Improve outlet unit economics and daily execution within the
                    franchisor&apos;s existing standards.
                  </p>
                </a>
              </div>

              <p className="mt-5 pt-4 border-t border-white/10 font-serif italic text-[14.5px] text-[#d58c1e]">
                Strategy that can survive Friday night.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. For Franchisors */}
      <section
        id="franchisors"
        className="bg-[#fafaf8] border-y border-[#dededb] py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="franchisors-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl pb-8 border-b border-[#dededb]">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              01 · FOR FRANCHISORS
            </p>
            <h2
              id="franchisors-heading"
              className="text-[30px] sm:text-[40px] md:text-[46px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717] mb-4"
            >
              For franchisors: build the system and{" "}
              <em className="font-serif italic font-normal text-[#bd4b25]">
                support its operation.
              </em>
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#626262]">
              A franchise grows through a model that other people can
              understand, learn, operate and review. We work with franchisors to
              build the operating architecture behind that repeatability and,
              where engaged, remain involved in supporting the network.
            </p>
          </div>

          {/* What the work can include */}
          <div className="mt-8 md:mt-10">
            <h3 className="text-[12px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-4">
              What the work can include
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {franchisorWorkItems.map((item, idx) => (
                <div
                  key={item}
                  className="bg-white border border-[#dededb] rounded-xl p-5 flex items-start gap-3.5 hover:border-[#171717] transition-colors"
                >
                  <span className="px-2 py-0.5 rounded bg-[#fafaf8] border border-[#dededb] text-[11px] font-mono font-semibold text-[#bd4b25] shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[14px] sm:text-[14.5px] font-medium text-[#171717] leading-snug">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How we work */}
          <div className="mt-8 bg-white border border-[#dededb] rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <h3 className="text-[18px] sm:text-[20px] font-medium text-[#171717] mb-3">
                How we work
              </h3>
              <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#626262]">
                The scope is shaped around the brand’s maturity, existing team
                and expansion plan. We work with leadership to identify what
                needs to be built or strengthened, develop usable tools, test
                them in operating conditions where possible, and support
                adoption. Ongoing network support is a separately agreed
                responsibility.
              </p>
              <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.7] text-[#171717] font-medium">
                The objective is an operating architecture with clearer
                standards, responsibilities and support routines. Documentation
                alone is not proof that a model is ready to replicate.
              </p>
            </div>

            <a
              href="https://calendly.com/vedseem-contact/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-5 py-3.5 rounded-md bg-[#171717] text-white hover:bg-[#bd4b25] text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
            >
              <span>Discuss franchisor system development</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. For Independent Franchisees */}
      <section
        id="franchisees"
        className="bg-white py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="franchisees-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl pb-8 border-b border-[#dededb]">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              02 · FOR INDEPENDENT FRANCHISEES
            </p>
            <h2
              id="franchisees-heading"
              className="text-[30px] sm:text-[40px] md:text-[46px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717] mb-4"
            >
              For independent franchisees: improve performance{" "}
              <em className="font-serif italic font-normal text-[#bd4b25]">
                within the brand system.
              </em>
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#626262]">
              An individual franchise owner may need practical operating help
              even when the franchisor has already defined the business model.
              We work with franchisees on the factors they can manage, without
              attempting to rewrite the brand’s standards, market positioning or
              franchisor-controlled strategy.
            </p>
          </div>

          <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 md:gap-8 items-start">
            {/* Where we can help */}
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-4">
                Where we can help
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {franchiseeHelpItems.map((item, idx) => (
                  <div
                    key={item}
                    className={`bg-[#fafaf8] border border-[#dededb] rounded-xl p-5 flex items-start gap-3.5 hover:border-[#171717] transition-colors ${
                      idx === franchiseeHelpItems.length - 1
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <span className="px-2 py-0.5 rounded bg-white border border-[#dededb] text-[11px] font-mono font-semibold text-[#bd4b25] shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[14px] sm:text-[14.5px] font-medium text-[#171717] leading-snug">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Operating Boundaries Card */}
            <div className="bg-[#171717] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#d58c1e]">
                  CLEAR GOVERNANCE
                </span>
                <h3 className="mt-2.5 text-[22px] sm:text-[24px] font-medium text-white leading-snug">
                  Operating boundaries
                </h3>
                <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.7] text-[#b8b8b4]">
                  We respect the franchisor’s documented standards, operating
                  obligations and decision rights. We do not represent the
                  franchisor, override brand controls or make changes requiring
                  franchisor approval without that approval.
                </p>
              </div>

              <div className="mt-7 pt-6 border-t border-white/10">
                <a
                  href="https://calendly.com/vedseem-contact/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 w-full sm:w-auto px-5 py-3.5 rounded-md bg-[#bd4b25] text-white hover:bg-white hover:text-[#171717] text-[13.5px] font-semibold transition-colors"
                >
                  <span>Discuss franchisee operating support</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Frequently Asked Questions */}
      <section
        id="franchise-faq"
        className="bg-[#fafaf8] border-y border-[#dededb] py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="faq-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12 items-start">
            <div>
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
                <span
                  className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                CLARITY UPFRONT
              </p>
              <h2
                id="faq-heading"
                className="text-[30px] sm:text-[40px] md:text-[46px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717] mb-4"
              >
                Frequently asked{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  questions.
                </em>
              </h2>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#626262] max-w-[380px]">
                Clear boundaries on who we work with, legal vs. operating scope,
                and ongoing network support.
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
                      id={`faq-btn-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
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
                        id={`faq-panel-${idx}`}
                        role="region"
                        aria-labelledby={`faq-btn-${idx}`}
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

      {/* 5. Closing CTA Strip */}
      <section className="bg-white py-14 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="rounded-xl border border-[#dededb] bg-[#fafaf8] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-3">
                START THE CONVERSATION
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-medium leading-[1.15] tracking-[-1px] text-[#171717]">
                Tell us which operating responsibility{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  you are carrying.
                </em>
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#626262] max-w-[580px]">
                Whether you are building a franchise system or operating within
                one, describe the challenge. We will identify the most relevant
                starting conversation.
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
                Franchisors &amp; Independent Franchisees · Strategy that can
                survive Friday night.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
