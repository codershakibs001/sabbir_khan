"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal, ScrollWords } from "./motion";

const HISTORY = [
  { company: "Maktech", role: "Sr. Consultant | Web Development", period: "2025–Present" },
  { company: "Maktech", role: "Jr. Consultant | Web Development", period: "2024" },
  { company: "Maktech", role: "Web Developer", period: "2024" },
  { company: "Forever Engineering Limited", role: "Web Developer", period: "2023–2024" },
  { company: "IBCS-Primax Software Bangladesh Ltd.", role: "ICT Teacher", period: "2023" },
];

const ABOUT = [
  {
    lead: "I love turning ideas into products that actually work.",
    body: "What started as writing code for fun turned into a career building web apps, SaaS platforms and mobile apps that businesses depend on every day.",
  },
  {
    lead: "I run a small team that covers every layer of the stack,",
    body: "from backend architecture to frontend polish, WordPress builds to Flutter apps, so you never have to hire five different freelancers for one project.",
  },
];

export function About() {
  const [showAll, setShowAll] = useState(false);
  const rows = showAll ? HISTORY : HISTORY.slice(0, 1);

  return (
    <section id="about" className="relative z-10 hairline">
      <div className="site-container py-20 sm:py-24">
        <ScrollWords
          text="Building products that solve real problems."
          lead={1}
          className="display-lg max-w-[16ch]"
        />

        <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,18rem)_1fr]">
          <Reveal>
            <Image
              src="/images/about-portrait.jpg"
              alt="SABBIR KHAN, Full-Stack Developer & Digital Consultant"
              width={720}
              height={900}
              className="w-full rounded-xl object-cover"
            />
            <h3 className="mt-4 text-sm font-medium">SABBIR KHAN</h3>
            <p className="text-[0.8125rem] text-muted-ink">
              Full-Stack Developer & Digital Consultant
            </p>
          </Reveal>

          <div>
            {ABOUT.map((item, index) => (
              <Reveal key={item.lead} delay={80 + index * 80} className={index ? "mt-8" : ""}>
                <p className="max-w-[36ch] text-[0.95rem] leading-relaxed">
                  {item.lead}
                  <span className="text-muted-ink"> {item.body}</span>
                </p>
              </Reveal>
            ))}

            <Reveal delay={320} className="mt-12">
              <p className="eyebrow">My work history</p>
              <div className="mt-4 max-w-[24rem] overflow-hidden rounded-xl border border-line bg-surface">
                {rows.map((h) => (
                  <div
                    key={`${h.company}-${h.role}-${h.period}`}
                    className="flex items-start justify-between gap-3 border-b border-line px-4 py-3 last:border-0"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-sm font-medium">{h.company}</p>
                      <p className="text-[0.75rem] text-muted-ink">{h.role}</p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap pt-0.5 font-mono text-[0.6875rem] text-muted-ink">
                      {h.period}
                    </span>
                  </div>
                ))}
              </div>
              {!showAll ? (
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="mx-auto mt-4 flex max-w-[24rem] items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs transition-colors duration-300 hover:bg-surface-2"
                >
                  Show all <Plus className="size-3.5" />
                </button>
              ) : null}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
