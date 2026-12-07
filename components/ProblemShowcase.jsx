"use client";

import { useState } from "react";
import Link from "next/link";

const stakeholderGroups = [
  {
    id: "restaurants",
    index: "01",
    label: "Restaurants",
    eyebrow: "Independent & Emerging Outlets",
    headline: "Full tables shouldn't hide leaking unit margins.",
    summary:
      "Most independent restaurants, cafés, QSRs, and cloud kitchens stall not from weak food, but from invisible margin leaks, owner-dependent routines, and expansion based on instinct rather than unit economics.",
    statNum: "4–7%",
    statLabel: "Typical hidden margin leakage",
    focusTags: ["Menu engineering", "SOP manuals", "Kitchen zoning", "Unit P&L"],
    problems: [
      {
        code: "P-01",
        title: "Margin erosion despite busy hours",
        desc: "Uncalibrated recipe yields, portion drift, and unnegotiated vendor rates quietly compress EBITDA even when dining rooms look full.",
        metric: "Food & waste",
      },
      {
        code: "P-02",
        title: "Founder-dependent daily execution",
        desc: "Without written SOPs, prep checklists, and shift handovers, food consistency and service speed drop the moment the owner steps out.",
        metric: "Zero repeatability",
      },
      {
        code: "P-03",
        title: "Peak-hour kitchen & staff churn",
        desc: "Cramped station ergonomics and unstructured onboarding drive long ticket times, staff burnout, and constant culinary turnover.",
        metric: "High attrition",
      },
      {
        code: "P-04",
        title: "Blind second-outlet expansion",
        desc: "Signing a second lease without catchment validation, capex discipline, or a target payback model drains cash from the flagship store.",
        metric: "Capex risk",
      },
    ],
  },
  {
    id: "franchisees",
    index: "02",
    label: "Franchisees",
    eyebrow: "Unit Investors & Multi-Unit Operators",
    headline: "A proven brand name won't rescue a flawed unit setup.",
    summary:
      "First-time and multi-unit franchisees often commit capital to optimistic pitch-deck projections, lock into expensive leases, and hit post-launch operational gaps without structured local support.",
    statNum: "6–12 mo",
    statLabel: "Common ROI payback drift",
    focusTags: ["Feasibility check", "Site audit", "Pre-opening rhythm", "MIS tracking"],
    problems: [
      {
        code: "P-01",
        title: "Inflated ROI & payback assumptions",
        desc: "Headline sales projections rarely stress-test local rent-to-revenue ratios, aggregator commissions, or realistic ramp-up months.",
        metric: "Payback delay",
      },
      {
        code: "P-02",
        title: "Wrong site & rigid lease terms",
        desc: "Locking into high fixed-rent locations with weak frontage, poor delivery access, or low day-part demand creates structural monthly losses.",
        metric: "Fixed cost trap",
      },
      {
        code: "P-03",
        title: "Fit-out & licensing delays",
        desc: "Uncoordinated FSSAI approvals, utility loads, vendor timelines, and equipment specs burn working capital before day one.",
        metric: "Launch overrun",
      },
      {
        code: "P-04",
        title: "Thin post-launch operational support",
        desc: "Once opening week ends, managing food cost variance, hygiene compliance, and local team retraining becomes an uphill solo battle.",
        metric: "Unit variance",
      },
    ],
  },
  {
    id: "franchisors",
    index: "03",
    label: "Franchisors",
    eyebrow: "Scaling Hospitality Brands",
    headline: "One weak franchise outlet dilutes every outlet in the network.",
    summary:
      "Growing from a successful flagship to 10+ franchised outlets breaks informal systems. Without centralized specs, supply governance, and audit visibility, expansion erodes brand trust fast.",
    statNum: "1 in 4",
    statLabel: "Early-scale outlets slip on SOPs",
    focusTags: ["Replication playbook", "Commissary specs", "Partner vetting", "Audit cadence"],
    problems: [
      {
        code: "P-01",
        title: "Inconsistent taste across outlets",
        desc: "Relying on individual chef memory instead of locked recipes, prep yields, and training modules creates uneven guest experiences across cities.",
        metric: "Brand dilution",
      },
      {
        code: "P-02",
        title: "Fragile supply chain & vendor drift",
        desc: "Scaling without approved vendor matrices, cold-chain SLAs, and central base-gravy or SKU controls leads to stock-outs and quality swings.",
        metric: "Supply friction",
      },
      {
        code: "P-03",
        title: "Unvetted partners & territory overlap",
        desc: "Onboarding under-capitalized franchisees or clustering stores too tightly sparks operator disputes, royalty friction, and early closures.",
        metric: "Partner churn",
      },
      {
        code: "P-04",
        title: "No real-time audit & P&L visibility",
        desc: "Without recurring food-safety checks, mystery audits, and standardized MIS dashboards, head office spots failing units far too late.",
        metric: "Blind spots",
      },
    ],
  },
];

export default function ProblemShowcase() {
  const [activeId, setActiveId] = useState("restaurants");

  const activeIndex = stakeholderGroups.findIndex((g) => g.id === activeId);
  const current = stakeholderGroups[activeIndex] || stakeholderGroups[0];

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % stakeholderGroups.length;
    setActiveId(stakeholderGroups[nextIdx].id);
  };

  return (
    <section
      id="problems"
      className="bg-[#fafaf8] border-y border-[#dededb] py-12 sm:py-16 md:py-20"
      aria-labelledby="problems-heading"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
        {/* Top Header + Interactive Role Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10 pb-8 border-b border-[#dededb]">
          <div className="max-w-2xl">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              WHERE GROWTH BREAKS
            </p>

            <h2
              id="problems-heading"
              className="text-[32px] sm:text-[42px] md:text-[50px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.4px] text-[#171717] mb-3"
            >
              Why food businesses{" "}
              <em className="font-serif italic font-normal text-[#bd4b25]">
                stall before scale.
              </em>
            </h2>

            <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-[1.65] text-[#626262] max-w-[580px]">
              Restaurants, franchisees, and franchisors hit distinct bottlenecks
              as they grow. Select a role to inspect the exact friction points
              that hold unit performance and expansion back.
            </p>
          </div>

          {/* Interactive Role Switcher */}
          <div
            role="tablist"
            aria-label="Select business role to view growth problems"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1.5 bg-white border border-[#dededb] rounded-lg shadow-2xs self-start lg:self-auto"
          >
            {stakeholderGroups.map((group) => {
              const isSelected = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  id={`tab-${group.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${group.id}`}
                  onClick={() => setActiveId(group.id)}
                  className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-md text-[13px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[#171717] text-white shadow-xs"
                      : "text-[#626262] hover:text-[#171717] hover:bg-[#fafaf8]"
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? "text-[#d58c1e]" : "text-[#bd4b25]"
                    }`}
                  >
                    {group.index}
                  </span>
                  <span>{group.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Showcase Panel */}
        <div
          key={current.id}
          id={`panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-6 md:gap-8 items-stretch animate-fade-rise"
        >
          {/* Left: Role Diagnosis Summary Card */}
          <div className="bg-[#171717] text-white rounded-xl p-6 sm:p-8 md:p-9 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div>
              {/* Top Meta */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#bd4b25]">
                  {current.eyebrow}
                </span>
                <span className="text-[11px] font-mono text-white/60 border border-white/15 px-2.5 py-1 rounded">
                  {current.index} / 03
                </span>
              </div>

              {/* Headline */}
              <h3 className="mt-5 text-[24px] sm:text-[28px] font-medium leading-[1.2] tracking-[-0.5px] text-white">
                {current.headline}
              </h3>

              {/* Narrative */}
              <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.7] text-[#b8b8b4]">
                {current.summary}
              </p>

              {/* Key Diagnostic Stat */}
              <div className="mt-7 pt-6 border-t border-white/10 flex items-baseline gap-4">
                <span className="text-[32px] sm:text-[38px] font-medium leading-none tabular-nums text-[#d58c1e]">
                  {current.statNum}
                </span>
                <span className="text-[12px] uppercase tracking-wider text-white/65">
                  {current.statLabel}
                </span>
              </div>
            </div>

            {/* Bottom Focus Tags & Action Row */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-white/50 mb-3">
                What fixes this
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {current.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/8 border border-white/12 text-[12px] text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="#services"
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-white hover:text-[#d58c1e] transition-colors"
                >
                  <span>See how we solve this</span>
                  <span aria-hidden="true">→</span>
                </Link>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 text-[12px] font-mono text-white/65 hover:text-white transition-colors cursor-pointer"
                >
                  <span>
                    Next:{" "}
                    {
                      stakeholderGroups[
                        (activeIndex + 1) % stakeholderGroups.length
                      ].label
                    }
                  </span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: 2x2 Grid of Core Growth Bottlenecks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {current.problems.map((item) => (
              <article
                key={item.code}
                className="bg-white border border-[#dededb] rounded-xl p-5 sm:p-6 flex flex-col justify-between hover:border-[#171717] hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-[#fafaf8] border border-[#dededb] text-[11px] font-mono font-semibold text-[#bd4b25]">
                      {item.code}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#d58c1e]">
                      {item.metric}
                    </span>
                  </div>

                  <h4 className="text-[17px] sm:text-[18px] font-medium text-[#171717] leading-snug group-hover:text-[#bd4b25] transition-colors">
                    {item.title}
                  </h4>

                  <p className="mt-2.5 text-[13px] sm:text-[13.5px] leading-relaxed text-[#626262]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#f0f0ed] flex items-center justify-between text-[11px] text-[#8a8a86]">
                  <span className="font-medium uppercase tracking-wider">
                    {current.label} bottleneck
                  </span>
                  <span
                    aria-hidden="true"
                    className="block w-4 h-[1.5px] bg-[#dededb] group-hover:w-7 group-hover:bg-[#bd4b25] transition-all duration-200"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
