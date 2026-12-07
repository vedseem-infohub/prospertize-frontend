"use client";

import { useState } from "react";
import Link from "next/link";

const categories = [
  { id: "all", label: "All Topics", externalHref: "https://prospertize.com/insights/" },
  {
    id: "Unit Economics",
    label: "Unit Economics",
    externalHref: "https://prospertize.com/category/unit-economics/",
  },
  {
    id: "Operating Reality",
    label: "Operating Reality",
    externalHref: "https://prospertize.com/category/operating-reality/",
  },
  {
    id: "Operational Diagnostics",
    label: "Operational Diagnostics",
    externalHref: "https://prospertize.com/category/operational-diagnostics/",
  },
  {
    id: "Boardroom-to-Floor Execution",
    label: "Boardroom-to-Floor Execution",
    externalHref: "https://prospertize.com/category/boardroom-to-floor-execution/",
  },
  {
    id: "Revenue Quality",
    label: "Revenue Quality",
    externalHref: "https://prospertize.com/category/revenue-quality/",
  },
  {
    id: "Scale Readiness",
    label: "Scale Readiness",
    externalHref: "https://prospertize.com/category/scale-readiness/",
  },
  {
    id: "Blog",
    label: "Blog",
    externalHref: "https://prospertize.com/category/blog/",
  },
];

const articles = [
  {
    index: "01",
    date: "March 31, 2026",
    category: "Revenue Quality",
    title: "The Aggregator Trap: Why Revenue Growth Is Killing Restaurant Profits",
    href: "https://prospertize.com/news/the-aggregator-trap-why-revenue-growth-is-killing-restaurant-profits/",
  },
  {
    index: "02",
    date: "March 31, 2026",
    category: "Scale Readiness",
    title: "Scale Breaks Restaurants. Systems Decide Which Ones Survive.",
    href: "https://prospertize.com/news/scale-breaks-restaurants-systems-decide-which-ones-survive/",
  },
  {
    index: "03",
    date: "March 31, 2026",
    category: "Unit Economics",
    title: "Four Operating Leaks That Keep Busy Restaurants Unprofitable",
    href: "https://prospertize.com/news/the-real-reason-restaurants-lose-money-even-when-they-are-full-2/",
  },
  {
    index: "04",
    date: "December 26, 2025",
    category: "Unit Economics",
    title: "The Real Reason Restaurants Lose Money Even When They Are Full",
    href: "https://prospertize.com/news/the-real-reason-restaurants-lose-money-even-when-they-are-full/",
  },
  {
    index: "05",
    date: "December 26, 2025",
    category: "Boardroom-to-Floor Execution",
    title: "Systems Over Struggle: How Successful Restaurants Run on Processes, Not Pressure",
    href: "https://prospertize.com/news/systems-over-struggle-how-successful-restaurants-run-on-processes-not-pressure/",
  },
  {
    index: "06",
    date: "December 26, 2025",
    category: "Operational Diagnostics",
    title: "Why Hiring a Restaurant Consultant Is Cheaper Than Running Blind",
    href: "https://prospertize.com/news/why-hiring-a-restaurant-consultant-is-cheaper-than-running-blind/",
  },
  {
    index: "07",
    date: "December 26, 2025",
    category: "Unit Economics",
    title: "Menu Engineering: The Hidden Science Behind Profitable Menus",
    href: "https://prospertize.com/news/menu-engineering-the-hidden-science-behind-profitable-menus/",
  },
  {
    index: "08",
    date: "December 26, 2025",
    category: "Blog",
    title: "From Passion to Profit: Turning a Restaurant Dream Into a Sustainable Business",
    href: "https://prospertize.com/news/from-passion-to-profit-turning-a-restaurant-dream-into-a-sustainable-business/",
  },
  {
    index: "09",
    date: "December 26, 2025",
    category: "Operating Reality",
    title: "Why Most Restaurants Fail — And How Expert Consultation Changes Everything",
    href: "https://prospertize.com/news/lorem-ipsum-is-simply-dummy-text-of-the-printing-and-typesetting-industry/",
  },
];

export default function InsightsContent() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredArticles =
    selectedCategory === "all"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <>
      {/* 1. Insights Hero */}
      <section
        className="bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20"
        aria-labelledby="insights-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_0.92fr] gap-8 lg:gap-14 items-center">
            <div>
              <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-4">
                <span
                  className="inline-block bg-[#bd4b25] w-[24px] h-[2px] mr-2.5 align-middle flex-shrink-0"
                  aria-hidden="true"
                ></span>
                INSIGHTS &amp; PERSPECTIVES
              </p>

              <h1
                id="insights-heading"
                className="text-[34px] sm:text-[46px] md:text-[54px] font-medium leading-[1.06] tracking-[-1.8px] sm:tracking-[-2.6px] text-[#171717] mb-5 md:mb-6"
              >
                Insights That Make{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  Operations Better.
                </em>
              </h1>

              <p className="text-[16px] sm:text-[17px] md:text-[18px] leading-[1.65] text-[#626262] max-w-[620px] mb-8">
                Practical perspectives from ProsPertize on restaurant
                operations, unit economics, operating systems, leadership,
                service execution and controlled growth.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <a
                  href="#insights-feed"
                  className="inline-flex items-center justify-between gap-4 px-5 py-3.5 text-[14px] font-semibold bg-[#171717] text-white hover:bg-[#bd4b25] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Explore all 9 articles</span>
                  <span aria-hidden="true" className="text-base font-normal">
                    ↓
                  </span>
                </a>

                <a
                  href="https://calendly.com/vedseem-contact/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#171717] hover:text-[#bd4b25] transition-colors"
                >
                  <span>Discuss an operating challenge</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            {/* Right Dark Card: Categories Directory */}
            <div className="bg-[#171717] text-white rounded-xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bd4b25]">
                  CATEGORIES COVERED
                </span>
                <span className="text-[11px] font-mono text-[#d58c1e]">
                  09 Essays
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {categories
                  .filter((c) => c.id !== "all")
                  .map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        document
                          .getElementById("insights-feed")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`px-3 py-1.5 rounded-full border text-[12px] font-medium transition-colors cursor-pointer ${
                        selectedCategory === cat.id
                          ? "bg-[#bd4b25] border-[#bd4b25] text-white"
                          : "bg-white/5 border-white/15 text-white/85 hover:border-[#d58c1e] hover:text-white"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
              </div>

              <p className="mt-6 pt-5 border-t border-white/10 text-[14px] leading-[1.6] text-white/80">
                Principal-led restaurant operating advisory firm working
                alongside founders, franchisors and independent franchisees.
              </p>

              <p className="mt-3 font-serif italic text-[15px] text-[#d58c1e]">
                Strategy that can survive Friday night.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filterable Insights Feed */}
      <section
        id="insights-feed"
        className="bg-[#fafaf8] border-y border-[#dededb] py-14 sm:py-16 md:py-20 scroll-mt-[76px]"
        aria-labelledby="feed-heading"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex flex-col gap-6 pb-8 border-b border-[#dededb]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
                  <span
                    className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                    aria-hidden="true"
                  ></span>
                  PUBLISHED FIELD NOTES
                </p>
                <h2
                  id="feed-heading"
                  className="text-[30px] sm:text-[40px] md:text-[46px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.2px] text-[#171717]"
                >
                  Articles &amp;{" "}
                  <em className="font-serif italic font-normal text-[#bd4b25]">
                    operating briefs.
                  </em>
                </h2>
              </div>

              <span className="text-[12px] font-mono font-semibold text-[#626262]">
                Showing {filteredArticles.length} of {articles.length} insights
              </span>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter insights by category"
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    id={`ins-tab-${cat.id.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-lg text-[12.5px] font-semibold border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#171717] border-[#171717] text-white shadow-xs"
                        : "bg-white border-[#dededb] text-[#626262] hover:border-[#171717] hover:text-[#171717]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Articles Grid */}
          <div
            key={selectedCategory}
            className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-rise"
          >
            {filteredArticles.map((article) => (
              <article
                key={article.href}
                className="bg-white border border-[#dededb] rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#171717] hover:shadow-sm transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="px-2.5 py-1 rounded bg-[#fafaf8] border border-[#dededb] text-[11px] font-mono font-semibold text-[#bd4b25]">
                      {article.index}
                    </span>
                    <span className="text-[11px] font-mono text-[#8a8a86]">
                      {article.date}
                    </span>
                  </div>

                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#d58c1e] mb-2">
                    {article.category}
                  </p>

                  <h3 className="text-[19px] sm:text-[20px] font-medium text-[#171717] leading-snug group-hover:text-[#bd4b25] transition-colors">
                    <a
                      href={article.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-visible:outline-2 focus-visible:outline-[#bd4b25]"
                    >
                      {article.title}
                    </a>
                  </h3>
                </div>

                <div className="mt-7 pt-4 border-t border-[#f0f0ed] flex items-center justify-between gap-4">
                  <a
                    href={article.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#171717] group-hover:text-[#bd4b25] transition-colors"
                  >
                    <span>Read insight</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <span
                    aria-hidden="true"
                    className="block w-4 h-[1.5px] bg-[#dededb] group-hover:w-7 group-hover:bg-[#bd4b25] transition-all duration-200"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Closing Consultation & Direct Contact Strip */}
      <section className="bg-white py-14 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="rounded-xl border border-[#dededb] bg-[#fafaf8] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-3">
                FROM READING TO EXECUTION
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-medium leading-[1.15] tracking-[-1px] text-[#171717]">
                Dealing with one of these{" "}
                <em className="font-serif italic font-normal text-[#bd4b25]">
                  operating pressures?
                </em>
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#626262] max-w-[560px]">
                Talk directly with ProsPertize about unit economics, restaurant
                diagnostics, or building systems that hold up during peak
                service.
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
                  href="/operational-diagnostics"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-md bg-white border border-[#dededb] text-[#171717] hover:border-[#171717] text-[13.5px] font-semibold transition-colors"
                >
                  <span>Explore Operational Diagnostics</span>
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
                Restaurant Operating Insights · Strategy that can survive
                Friday night.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
