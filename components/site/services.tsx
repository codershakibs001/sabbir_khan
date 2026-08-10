import { ArrowUpRight } from "lucide-react";
import { Marquee, Reveal, ScrollWords } from "./motion";

const SERVICES = [
  "Full-Stack Web Applications",
  "SaaS Platforms",
  "WordPress & Elementor Sites",
  "Flutter Mobile Apps",
  "Branding & UI/UX Design",
  "SEO & Google Ads",
  "API & Cloud Integration",
];

const STACK = [
  "React",
  "Next.js",
  "Node.js",
  "Flutter",
  "WordPress",
  "Elementor",
  "Firebase",
  "AWS",
];

export function Services() {
  return (
    <section id="services" className="relative z-10 hairline">
      <div className="site-container py-20 sm:py-24">
        <div className="max-w-3xl">
          <ScrollWords
            text="Services that supercharge your brand."
            lead={1}
            className="display-lg max-w-[12ch]"
          />

          <div className="mt-12">
            <p className="eyebrow">My tech stack</p>

            <Marquee duration={26} className="mt-4 w-full">
              {STACK.map((s) => (
                <span
                  key={s}
                  className="whitespace-nowrap rounded-full border border-line px-4 py-2 font-mono text-xs text-muted-ink"
                >
                  {s}
                </span>
              ))}
            </Marquee>
          </div>
        </div>

        <ul className="mt-10 border-t border-line">
          {SERVICES.map((label, i) => (
            <Reveal as="li" key={label} delay={i * 70}>
              <div className="group flex min-h-[4.35rem] items-center border-b border-line">
                <span className="w-12 shrink-0 font-mono text-[0.625rem] text-muted-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="text-[1.15rem] font-medium tracking-[-0.02em] sm:text-[1.3rem]">
                  {label}
                </span>

                <ArrowUpRight
                  className="ml-auto size-4 text-muted-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  strokeWidth={1.5}
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
