"use client";

import Link from "next/link";

const navigationLinks = [
  { label: "Who we help", href: "/who-we-help" },
  { label: "About us", href: "/about" },
  { label: "Our services", href: "/services" },
  { label: "Franchise Systems", href: "/franchise-operating-systems" },
  { label: "Operational Diagnostics", href: "/operational-diagnostics" },
  { label: "Insights", href: "/insights" },
];

const advisoryFocus = [
  { label: "Independent Restaurants", href: "/who-we-help#card-founders" },
  { label: "Multi-Unit Operators", href: "/who-we-help#card-multi-unit" },
  { label: "Scaling Franchisors", href: "/franchise-operating-systems#franchisors" },
  { label: "Independent Franchisees", href: "/franchise-operating-systems#franchisees" },
  { label: "Audits & Multi-Unit MIS", href: "/#services" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-[#171717] text-white border-t border-white/10"
      aria-label="Site footer"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-8 lg:px-12">
        {/* Top Conversion Band */}
        {/* <div className="py-10 md:py-14 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="flex items-center text-[10px] md:text-[11px] font-bold tracking-[1.5px] uppercase text-white/75 mb-3">
              <span
                className="inline-block bg-[#bd4b25] w-[20px] h-[2px] mr-2 align-middle flex-shrink-0"
                aria-hidden="true"
              ></span>
              START A CONVERSATION
            </p>
            <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-medium leading-[1.1] tracking-[-1.2px] sm:tracking-[-1.8px] text-white">
              Ready to build a more{" "}
              <em className="font-serif italic font-normal text-[#d58c1e]">
                profitable hospitality business?
              </em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://calendly.com/vedseem-contact/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-4 px-5 py-3.5 rounded-md bg-[#bd4b25] text-white hover:bg-white hover:text-[#171717] text-[13.5px] font-semibold transition-colors whitespace-nowrap"
            >
              <span>Book a free call</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="https://wa.me/918976254720?text=Hi%2C%20I%20visited%20the%20website%20and%20would%20like%20to%20discuss%20hospitality%20consulting."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-3 rounded-md bg-white/5 border border-white/15 text-white hover:border-[#25d366] hover:bg-white/10 text-[13.5px] font-medium transition-colors whitespace-nowrap"
            >
              <img
                src="/whatsapp.svg"
                width={18}
                height={18}
                alt=""
                className="w-[18px] h-[18px] block"
                decoding="async"
              />
              <span>WhatsApp us</span>
            </a>
          </div>
        </div> */}

        {/* Main Footer Columns */}
        <div className="py-12 md:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1fr_1.1fr] gap-10 md:gap-12">
          {/* Brand Column */}
          <div>
            <Link
              href="#main"

              aria-label="Back to top"
            >
              <img
                src="/preloader-logo-circle.webp"
                alt="ProsPertize — From Floor to Boardroom"
                className="h-14 sm:h-30 w-70"
                decoding="async"
              />
            </Link>

            <p className="mt-4 text-[13.5px] sm:text-[14px] leading-[1.7] text-[#a3a3a3] max-w-[340px]">
              Eighteen years of hands-on hospitality consulting — helping
              restaurants, franchisees, and franchisors launch well, tighten unit
              economics, and scale with discipline.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-[#d58c1e]">
                18+ Years
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-white/80">
                550+ Brands
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-white/80">
                Pan-India
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-4">
              Explore
            </p>
            <ul className="flex flex-col gap-2.5">
              {navigationLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[13.5px] text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Advisory Scope Column */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-4">
              Practice Areas
            </p>
            <ul className="flex flex-col gap-2.5">
              {advisoryFocus.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[13.5px] text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bd4b25] mb-4">
              Connect
            </p>

            <div className="flex flex-col gap-3 text-[13.5px]">
              <a
                href="https://calendly.com/vedseem-contact/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#d58c1e] font-medium transition-colors inline-flex items-center gap-1.5"
              >
                <span>Schedule 30-min discovery call</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="https://wa.me/918976254720?text=Hi%2C%20I%20visited%20the%20website%20and%20would%20like%20to%20discuss%20hospitality%20consulting."
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-white transition-colors tabular-nums"
              >
                WhatsApp: +91 89762 54720
              </a>

              <p className="pt-3 mt-1 border-t border-white/10 text-[12px] leading-relaxed text-white/50">
                Restaurants · Cafés · QSRs · Cloud Kitchens · Hospitality Groups
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Attribution Bar (extra bottom padding on mobile so fixed WhatsApp button stays clear) */}
        <div className="border-t border-white/10 pt-6 pb-20 sm:pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-white/55">
          <p>© {year} ProsPertize. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span className="font-serif italic text-white/65">
              From Floor to Boardroom
            </span>
            <Link
              href="#main"
              className="text-white/75 hover:text-white font-medium transition-colors inline-flex items-center gap-1"
            >
              <span>Back to top</span>
              <span aria-hidden="true">↑</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
