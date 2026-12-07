"use client";

import { useState } from "react";

const solutionGroups = [
  {
    id: "restaurants",
    index: "01",
    label: "Restaurants",
    tagline: "Stabilize unit margins and build founder-free daily systems.",
    solutions: [
      {
        code: "S-01",
        fixes: "Margin erosion despite busy hours",
        title: "Menu Engineering & Recipe Cost Control",
        summary:
          "We rebuild food-cost visibility from ingredient purchase to plated portion so every busy shift translates into real EBITDA.",
        steps: [
          {
            n: "01",
            heading: "Recipe & yield locking",
            detail:
              "Standardize gram-level recipe cards, trim loss benchmarks, and batch portion tools across the line.",
          },
          {
            n: "02",
            heading: "Menu matrix repricing",
            detail:
              "Map every SKU by popularity vs. contribution margin to prune dead items and highlight high-margin stars.",
          },
          {
            n: "03",
            heading: "Purchase & waste variance",
            detail:
              "Introduce par-level ordering, supplier rate benchmarking, and daily variance tracking for top-cost proteins and dairy.",
          },
        ],
        outcomeNum: "+3–6%",
        outcomeLabel: "Food cost & margin recovery",
        deliverables: ["Recipe cost cards", "Menu matrix", "Par-level sheets"],
      },
      {
        code: "S-02",
        fixes: "Founder-dependent daily execution",
        title: "Role-Based SOPs & Daily Shift Cadence",
        summary:
          "We convert institutional know-how out of the founder's head into practical floor systems any trained manager can run reliably.",
        steps: [
          {
            n: "01",
            heading: "Station-wise SOP manuals",
            detail:
              "Document opening, prep, peak-service, hygiene, and closing routines tailored to your exact kitchen and floor.",
          },
          {
            n: "02",
            heading: "Digital daily checklists",
            detail:
              "Replace verbal reminders with shift handover logs, temperature checks, and closing sign-offs.",
          },
          {
            n: "03",
            heading: "Weekly review rhythm",
            detail:
              "Set a concise weekly scorecard covering food cost, ticket time, wastage, and guest feedback.",
          },
        ],
        outcomeNum: "100%",
        outcomeLabel: "Owner-independent shift rhythm",
        deliverables: ["Operations SOPs", "Shift checklists", "Weekly MIS"],
      },
      {
        code: "S-03",
        fixes: "Peak-hour kitchen & staff churn",
        title: "Ergonomic Kitchen Zoning & Crew Onboarding",
        summary:
          "We remove back-of-house bottlenecks and pair clear crew roles with structured station training so teams stay longer and move faster.",
        steps: [
          {
            n: "01",
            heading: "Line flow & pass zoning",
            detail:
              "Re-sequence cold, hot, assembly, and dispatch zones around peak-hour order volume to cut cross-traffic.",
          },
          {
            n: "02",
            heading: "Role clarity & KRAs",
            detail:
              "Define an org chart derived from shift covers with clear ownership and realistic station ratios.",
          },
          {
            n: "03",
            heading: "14-day crew onboarding",
            detail:
              "Roll out hands-on skill modules and station certifications so new hires reach speed without guesswork.",
          },
        ],
        outcomeNum: "~30%",
        outcomeLabel: "Faster peak ticket turnaround",
        deliverables: ["Kitchen zoning", "Org & KRA map", "Skill assessments"],
      },
      {
        code: "S-04",
        fixes: "Blind second-outlet expansion",
        title: "Unit Economics & Catchment Validation",
        summary:
          "Before signing a second lease, we stress-test flagship profitability and validate whether the next micro-market can sustain target returns.",
        steps: [
          {
            n: "01",
            heading: "Flagship P&L audit",
            detail:
              "Separate true unit profitability from founder subsidies, central overheads, and seasonal spikes.",
          },
          {
            n: "02",
            heading: "Micro-market demand study",
            detail:
              "Evaluate day-part footfall, delivery density, competition pricing, and cannibalization radius.",
          },
          {
            n: "03",
            heading: "Capex & payback gate",
            detail:
              "Build a hard capex budget and 12-month cashflow model before any lease deposit is paid.",
          },
        ],
        outcomeNum: "Pre-lease",
        outcomeLabel: "Data-backed expansion sign-off",
        deliverables: ["Feasibility model", "Catchment study", "Capex budget"],
      },
    ],
  },
  {
    id: "franchisees",
    index: "02",
    label: "Franchisees",
    tagline: "De-risk capital, lock the right site, and hit payback faster.",
    solutions: [
      {
        code: "S-01",
        fixes: "Inflated ROI & payback assumptions",
        title: "Independent Financial Feasibility & Stress-Test",
        summary:
          "We test franchisor projections against real local operating costs so you invest with realistic unit economics, not optimistic pitch slides.",
        steps: [
          {
            n: "01",
            heading: "Channel-adjusted revenue",
            detail:
              "Model dine-in, takeaway, and aggregator splits net of platform commissions, discounts, and packaging.",
          },
          {
            n: "02",
            heading: "Local cost benchmarking",
            detail:
              "Stress-test city-specific rentals, utility loads, local staffing wages, and royalty payouts.",
          },
          {
            n: "03",
            heading: "Break-even sensitivity",
            detail:
              "Map best, base, and conservative ramp-up scenarios so working-capital reserves are sized accurately.",
          },
        ],
        outcomeNum: "Verified",
        outcomeLabel: "Conservative payback timeline",
        deliverables: ["3-scenario P&L", "Working capital plan", "ROI audit"],
      },
      {
        code: "S-02",
        fixes: "Wrong site & rigid lease terms",
        title: "Site Audit & Commercial Lease Structuring",
        summary:
          "We score shortlisted properties on visibility, delivery reach, and technical MEP readiness while flagging costly lease traps early.",
        steps: [
          {
            n: "01",
            heading: "40-point site scorecard",
            detail:
              "Assess frontage, parking, delivery rider access, competing clusters, and anchor footfall generators.",
          },
          {
            n: "02",
            heading: "MEP & exhaust inspection",
            detail:
              "Verify electrical load, drainage, gas bank, and fresh-air/exhaust routing before signing the LOI.",
          },
          {
            n: "03",
            heading: "Lease risk guardrails",
            detail:
              "Benchmark rent-to-revenue caps, rent-free fit-out periods, escalation ceilings, and lock-in clauses.",
          },
        ],
        outcomeNum: "≤12–15%",
        outcomeLabel: "Target rent-to-revenue ceiling",
        deliverables: ["Site scorecard", "Utility check", "Lease checklist"],
      },
      {
        code: "S-03",
        fixes: "Fit-out & licensing delays",
        title: "Critical-Path Launch & Compliance Management",
        summary:
          "We coordinate civil handover, equipment procurement, and statutory licences on one dated schedule so opening day doesn't slip.",
        steps: [
          {
            n: "01",
            heading: "Dated critical path",
            detail:
              "Sequence MEP work, kitchen fabrication, POS setup, and signage dependencies week by week.",
          },
          {
            n: "02",
            heading: "Statutory licence tracker",
            detail:
              "Stay ahead of FSSAI, fire safety, municipal trade, and music/signage approvals without last-minute holds.",
          },
          {
            n: "03",
            heading: "Trial & soft-launch audit",
            detail:
              "Run stress-tested trial covers to catch equipment snag lists and service gaps prior to paid marketing.",
          },
        ],
        outcomeNum: "On-time",
        outcomeLabel: "Controlled pre-opening spend",
        deliverables: ["Launch Gantt", "Licence tracker", "Go-live audit"],
      },
      {
        code: "S-04",
        fixes: "Thin post-launch operational support",
        title: "First-90-Day Stabilization & MIS Setup",
        summary:
          "We equip franchisee operators with independent visibility over food cost, hygiene scores, and team rhythm after launch week ends.",
        steps: [
          {
            n: "01",
            heading: "Weekly unit P&L pulse",
            detail:
              "Track daily sales mix, prime cost %, voids, and discounts without waiting for month-end accounting.",
          },
          {
            n: "02",
            heading: "Mystery & hygiene audits",
            detail:
              "Run structured quality and food-safety audits to catch portion drift or cleanliness slips early.",
          },
          {
            n: "03",
            heading: "Refresher floor coaching",
            detail:
              "Retrain managers on guest complaint recovery, upselling, and shift-level labour scheduling.",
          },
        ],
        outcomeNum: "90-day",
        outcomeLabel: "Stabilized unit operating rhythm",
        deliverables: ["Unit MIS template", "Audit scorecard", "Manager playbook"],
      },
    ],
  },
  {
    id: "franchisors",
    index: "03",
    label: "Franchisors",
    tagline: "Replicate brand quality, supply chain, and control across cities.",
    solutions: [
      {
        code: "S-01",
        fixes: "Inconsistent taste across outlets",
        title: "Centralized Culinary Specs & Training Academy",
        summary:
          "We codify your flagship's magic into tamper-proof prep specs, batch recipes, and a repeatable franchisee training curriculum.",
        steps: [
          {
            n: "01",
            heading: "Locked master recipe bank",
            detail:
              "Standardize batch yields, cooking temperatures, shelf-life labels, and plating visuals for every SKU.",
          },
          {
            n: "02",
            heading: "Train-the-trainer kit",
            detail:
              "Build structured classroom + kitchen certification modules so franchisees train staff to one standard.",
          },
          {
            n: "03",
            heading: "Launch shadow certification",
            detail:
              "Require mandatory operational sign-off before any new franchise unit is cleared for public opening.",
          },
        ],
        outcomeNum: "Uniform",
        outcomeLabel: "Taste & presentation across cities",
        deliverables: ["Master recipe book", "Training kit", "Certification audit"],
      },
      {
        code: "S-02",
        fixes: "Fragile supply chain & vendor drift",
        title: "Hub-and-Spoke Supply & Vendor Governance",
        summary:
          "We design scalable sourcing architecture so new cities never face stock-outs, unapproved substitutes, or cold-chain breaks.",
        steps: [
          {
            n: "01",
            heading: "Commissary vs. store split",
            detail:
              "Decide which base gravies, sauces, or baked goods centralize to protect secret IP and cut store skill load.",
          },
          {
            n: "02",
            heading: "Approved vendor matrix",
            detail:
              "Qualify primary and backup regional suppliers with locked quality specs, MOQs, and rate cards.",
          },
          {
            n: "03",
            heading: "Cold-chain & receiving SLAs",
            detail:
              "Enforce delivery temperature logs, rejection rules, and shelf-life rotation across every outlet.",
          },
        ],
        outcomeNum: "Zero",
        outcomeLabel: "Unapproved SKU substitutions",
        deliverables: ["Commissary blueprint", "Vendor SLAs", "SKU spec sheets"],
      },
      {
        code: "S-03",
        fixes: "Unvetted partners & territory overlap",
        title: "Franchise Partner Scoring & Territory Mapping",
        summary:
          "We replace ad-hoc franchise sales with disciplined partner qualification and protected geographic territory planning.",
        steps: [
          {
            n: "01",
            heading: "Partner qualification rubric",
            detail:
              "Score prospective franchisees on liquid capital, local operating bandwidth, and multi-unit mindset.",
          },
          {
            n: "02",
            heading: "Delivery & catchment polygons",
            detail:
              "Map non-overlapping store territories and aggregator delivery radii to prevent internal cannibalization.",
          },
          {
            n: "03",
            heading: "Format & playbook tiers",
            detail:
              "Match kiosk, express, and flagship dine-in formats to the right city tier and partner capex profile.",
          },
        ],
        outcomeNum: "Protected",
        outcomeLabel: "Unit economics & partner trust",
        deliverables: ["Partner rubric", "Territory map", "Format playbook"],
      },
      {
        code: "S-04",
        fixes: "No real-time audit & P&L visibility",
        title: "Central Audit Cadence & Multi-Unit MIS",
        summary:
          "We give brand headquarters live visibility into food safety, mystery guest scores, and unit profitability across the entire network.",
        steps: [
          {
            n: "01",
            heading: "FSSAI & SOP audit grid",
            detail:
              "Deploy recurring 100-point operational and food-safety inspections with photo-backed corrective actions.",
          },
          {
            n: "02",
            heading: "Network MIS benchmarking",
            detail:
              "Compare same-store sales, food cost %, and aggregator ratings side by side across all franchise units.",
          },
          {
            n: "03",
            heading: "Early-warning playbooks",
            detail:
              "Trigger rapid turnaround sprints whenever a unit dips below margin or compliance thresholds.",
          },
        ],
        outcomeNum: "Live",
        outcomeLabel: "Multi-city network governance",
        deliverables: ["Audit system", "Network dashboard", "Turnaround SOP"],
      },
    ],
  },
];

export default function ProblemSolving() {
  const [roleId, setRoleId] = useState("restaurants");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const activeGroup =
    solutionGroups.find((g) => g.id === roleId) || solutionGroups[0];
  const activeSolution =
    activeGroup.solutions[selectedIdx] || activeGroup.solutions[0];

  const handleRoleChange = (newRoleId) => {
    setRoleId(newRoleId);
    setSelectedIdx(0);
  };

  const handlePrevFix = () => {
    setSelectedIdx((prev) =>
      prev > 0 ? prev - 1 : activeGroup.solutions.length - 1
    );
  };

  const handleNextFix = () => {
    setSelectedIdx((prev) => (prev + 1) % activeGroup.solutions.length);
  };

  return (
    <section
      id="services"
      className="bg-white py-12 sm:py-16 md:py-20 scroll-mt-[76px]"
      aria-labelledby="solutions-heading"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10 pb-8 border-b border-[#dededb]">
          <div className="max-w-2xl">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              HOW WE SOLVE IT
            </p>

            <h2
              id="solutions-heading"
              className="text-[32px] sm:text-[42px] md:text-[50px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.4px] text-[#171717] mb-3"
            >
              Systems that turn friction into{" "}
              <em className="font-serif italic font-normal text-[#bd4b25]">
                repeatable profit.
              </em>
            </h2>

            <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-[1.65] text-[#626262] max-w-[590px]">
              We don&apos;t hand over generic slide decks. Every growth problem
              gets a field-tested operating fix, clear deliverables, and
              measurable unit benchmarks.
            </p>
          </div>

          {/* Role Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter solutions by business role"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1.5 bg-[#fafaf8] border border-[#dededb] rounded-lg self-start lg:self-auto"
          >
            {solutionGroups.map((group) => {
              const isSelected = group.id === roleId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  id={`solve-tab-${group.id}`}
                  aria-selected={isSelected}
                  aria-controls={`solve-panel-${group.id}`}
                  onClick={() => handleRoleChange(group.id)}
                  className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-md text-[13px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[#bd4b25] text-white shadow-xs"
                      : "text-[#626262] hover:text-[#171717] hover:bg-white"
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? "text-white/80" : "text-[#bd4b25]"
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

        {/* Interactive Problem -> Solution Workbench */}
        <div
          id={`solve-panel-${activeGroup.id}`}
          role="tabpanel"
          aria-labelledby={`solve-tab-${activeGroup.id}`}
          className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start"
        >
          {/* Left Column (5 cols): Selectable Problem -> Solution Tracks */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex items-center justify-between px-1 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#8a8a86]">
                Select a bottleneck to inspect fix
              </span>
              <span className="text-[11px] font-mono text-[#bd4b25]">
                {selectedIdx + 1} / {activeGroup.solutions.length}
              </span>
            </div>

            {activeGroup.solutions.map((item, idx) => {
              const isActive = idx === selectedIdx;
              return (
                <button
                  key={`${activeGroup.id}-${item.code}`}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-pressed={isActive}
                  className={`w-full text-left rounded-xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer group ${
                    isActive
                      ? "bg-[#171717] border-[#171717] text-white shadow-sm"
                      : "bg-white border-[#dededb] text-[#171717] hover:border-[#171717] hover:bg-[#fafaf8]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span
                      className={`text-[11px] font-mono font-semibold tracking-wider ${
                        isActive ? "text-[#d58c1e]" : "text-[#bd4b25]"
                      }`}
                    >
                      {item.code} · FIX
                    </span>

                    <span
                      className={`text-[11px] font-medium transition-transform duration-200 ${
                        isActive
                          ? "text-[#d58c1e] translate-x-0.5"
                          : "text-[#8a8a86] group-hover:text-[#171717] group-hover:translate-x-0.5"
                      }`}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>

                  <p
                    className={`text-[11px] uppercase tracking-wider mb-1 ${
                      isActive ? "text-white/55" : "text-[#8a8a86]"
                    }`}
                  >
                    Fixes: {item.fixes}
                  </p>

                  <h3
                    className={`text-[16px] sm:text-[17px] font-medium leading-snug ${
                      isActive ? "text-white" : "text-[#171717]"
                    }`}
                  >
                    {item.title}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Right Column (7 cols): Active Solution Blueprint Card */}
          <div className="lg:col-span-7">
            <div
              key={`${activeGroup.id}-${activeSolution.code}`}
              className="bg-[#fafaf8] border border-[#dededb] rounded-xl p-6 sm:p-8 md:p-9 shadow-xs animate-fade-rise"
            >
              {/* Blueprint Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#dededb]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded bg-[#171717] text-white text-[11px] font-mono font-semibold">
                    {activeSolution.code}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#bd4b25]">
                    {activeGroup.label} Solution Playbook
                  </span>
                </div>

                {/* Prev / Next Fix Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevFix}
                    aria-label="Previous solution"
                    className="w-8 h-8 flex items-center justify-center rounded-md bg-white border border-[#dededb] text-[#171717] hover:border-[#171717] hover:bg-[#171717] hover:text-white transition-colors cursor-pointer text-xs"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={handleNextFix}
                    aria-label="Next solution"
                    className="w-8 h-8 flex items-center justify-center rounded-md bg-white border border-[#dededb] text-[#171717] hover:border-[#171717] hover:bg-[#171717] hover:text-white transition-colors cursor-pointer text-xs"
                  >
                    →
                  </button>
                </div>
              </div>

              {/* Problem Addressed Callout */}
              <div className="mt-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#dededb] text-[12px] text-[#626262]">
                <span
                  className="size-1.5 rounded-full bg-[#bd4b25]"
                  aria-hidden="true"
                />
                <span>
                  Resolves:{" "}
                  <strong className="font-semibold text-[#171717]">
                    {activeSolution.fixes}
                  </strong>
                </span>
              </div>

              {/* Solution Title & Overview */}
              <h3 className="mt-4 text-[24px] sm:text-[28px] font-medium text-[#171717] leading-snug tracking-[-0.5px]">
                {activeSolution.title}
              </h3>

              <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.7] text-[#626262]">
                {activeSolution.summary}
              </p>

              {/* 3-Step Execution Sequence */}
              <div className="mt-6">
                <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#171717] mb-3">
                  How we execute this
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {activeSolution.steps.map((step) => (
                    <div
                      key={step.n}
                      className="bg-white border border-[#dededb] rounded-lg p-4 flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[11px] font-mono font-semibold text-[#bd4b25]">
                          Step {step.n}
                        </span>
                        <h4 className="mt-1.5 text-[14px] font-semibold text-[#171717] leading-snug">
                          {step.heading}
                        </h4>
                        <p className="mt-2 text-[12.5px] leading-relaxed text-[#626262]">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcome Metric, Deliverables & CTA */}
              <div className="mt-7 pt-6 border-t border-[#dededb] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="text-[28px] sm:text-[32px] font-medium leading-none tabular-nums text-[#d58c1e]">
                      {activeSolution.outcomeNum}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#626262]">
                      {activeSolution.outcomeLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeSolution.deliverables.map((deliv) => (
                      <span
                        key={deliv}
                        className="px-3 py-1 rounded-full bg-white border border-[#dededb] text-[11.5px] font-medium text-[#171717]"
                      >
                        {deliv}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="https://calendly.com/vedseem-contact/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-md bg-[#171717] text-white text-[13px] font-semibold hover:bg-[#bd4b25] transition-colors whitespace-nowrap self-start sm:self-end"
                >
                  <span>Discuss this fix</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
