"use client";

const coFounders = [
  {
    name: "Mohammad Anas",
    role: "Co-Founder & Strategic Advisor",
    // focus: "Co-Founder & Strategic Advisor",
    // focus: "Strategy, Franchising & Growth Systems",
    image: "/mohammad-anas.jpg",
    statNum: "550+",
    statLabel: "Brands guided across India & beyond",
    bio: "Three decades of QSR and restaurant experience across frontline operations, multi-unit leadership, launches and operating-system development.",
  },
  {
    name: "Prabhakar",
    role: "Co-Founder & Strategic Advisor",
    // focus: "Co-Founder & Strategic Advisor",
    image: "/prabhakar.jpg",
    statNum: "18 yrs",
    statLabel: "Practice depth in hospitality execution",
    bio: "Operating experience across QSR, multiplex and high-volume service environments, guest flow and commercial execution.",
  },
];

export default function CoFounders() {
  return (
    <section
      id="about"
      className="bg-white border-t border-[#dededb] py-14 sm:py-16 md:py-24 scroll-mt-[76px]"
      aria-labelledby="cofounders-heading"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#dededb]">
          <div className="max-w-2xl">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-[#171717] mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              LEADERSHIP &amp; PRACTICE
            </p>

            <h2
              id="cofounders-heading"
              className="text-[32px] sm:text-[42px] md:text-[50px] font-medium leading-[1.08] tracking-[-1.6px] sm:tracking-[-2.4px] text-[#171717]"
            >
              Meet the co-founders{" "}
              <em className="font-serif italic font-normal text-[#bd4b25]">
                behind the practice.
              </em>
            </h2>
          </div>
        </div>

        {/* Two Co-Founder Cards */}
        <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {coFounders.map((founder) => (
            <article
              key={founder.name}
              className="bg-[#fafaf8] border border-[#dededb] rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#171717] hover:shadow-sm group"
            >
              <div>
                {/* Top Portrait + Identity Split */}
                <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start sm:items-center">
                  {/* Framed Portrait */}
                  <div className="relative w-35 h-32 sm:w-40 sm:h-40 shrink-0 rounded-xl bg-white border border-[#dededb] overflow-hidden shadow-2xs">
                    <img
                      src={founder.image}
                      alt={`${founder.name} — ${founder.role}`}
                      className="w-full h-full object-cover object-top block transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Name, Role & Metric */}
                  <div className="flex-1 min-w-0">
                    {/* <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[1.5px] text-[#bd4b25]">
                      {founder.role}
                    </p> */}

                    <h3 className="mt-1.5 text-[26px] sm:text-[30px] font-medium leading-[1.12] tracking-[-0.8px] text-[#171717]">
                      {founder.name}
                    </h3>

                    <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[1.5px] text-[#bd4b25]">
                      {founder.role}
                    </p>

                    {/* <p className="mt-1 font-serif italic text-[15px] sm:text-[16px] text-[#626262]">
                      {founder.focus}
                    </p> */}

                    <div className="mt-4 pt-3.5 border-t border-[#dededb] flex items-baseline gap-3">
                      <span className="text-[24px] sm:text-[26px] font-medium leading-none tabular-nums text-[#d58c1e]">
                        {founder.statNum}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#626262]">
                        {founder.statLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Narrative Bio */}
                <p className="mt-6 text-[14px] sm:text-[15px] leading-[1.7] text-[#626262]">
                  {founder.bio}
                </p>
              </div>

              {/* Focus Specialties Pills */}
              {/* <div className="mt-6 pt-5 border-t border-[#dededb]">
                <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#8a8a86] mb-3">
                  Core Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {founder.specialties.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-[#dededb] text-[12px] font-medium text-[#171717]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div> */}
            </article>
          ))}
        </div>

        {/* Bottom Direct Advisory Strip */}
        {/* <div className="mt-8 rounded-xl bg-[#171717] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-2">
              SENIOR ADVISORY, HANDS-ON DELIVERY
            </p>
            <h3 className="text-[20px] sm:text-[24px] font-medium leading-snug text-white">
              Work directly with our founding leadership.
            </h3>
            <p className="mt-2 text-[13.5px] sm:text-[14px] leading-relaxed text-[#a3a3a3]">
              Every restaurant, franchisee, and franchisor engagement stays guided
              by senior practitioners from initial feasibility through launch and
              multi-outlet scale.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://calendly.com/vedseem-contact/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-3.5 rounded-md bg-white text-[#171717] hover:bg-[#bd4b25] hover:text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap"
            >
              <span>Book a discovery call</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div> */}
      </div>
    </section>
  );
}
