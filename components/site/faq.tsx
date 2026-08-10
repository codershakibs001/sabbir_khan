"use client";

import Image from "next/image";
import { useState } from "react";
import { CalendarDays, Minus, Plus } from "lucide-react";
import { Reveal, ScrollWords } from "./motion";

const FAQS = [
  {
    q: "What kind of projects do you take on?",
    a: "Everything from web applications and SaaS platforms to WordPress/Elementor sites, Flutter mobile apps, branding, SEO and Google Ads. My team covers the full stack, so you don't need to hire separate people for each piece.",
  },
  {
    q: "How long does a typical project take to complete?",
    a: "Project timelines vary based on complexity. A landing page or WordPress site might take 1-2 weeks, while a full web app or SaaS MVP can take 4-8 weeks. I will provide a specific estimate after our initial consultation.",
  },
  {
    q: "Do I need to know if you're the one coding it?",
    a: "No. I run a small team that handles design, development, and marketing under one roof. You get one point of contact, one project, and one team accountable for the result.",
  },
  {
    q: "Can you work with my existing brand and codebase?",
    a: "Absolutely! I'm experienced in working with existing systems and brand guidelines. I will ensure all new work integrates cleanly with what you already have.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes, I provide post-launch support. This includes bug fixes and minor adjustments for up to 30 days after delivery. For longer-term needs, we can set up a maintenance retainer.",
  },
  {
    q: "How do you handle confidentiality and code ownership?",
    a: "I take confidentiality seriously. All client information and project details are kept strictly confidential. Upon project completion, you'll own full rights to the source code and designs.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative z-10 hairline">
      <div className="site-container grid gap-10 py-20 sm:py-24 md:grid-cols-[1fr_minmax(0,20rem)]">
        <div>
          <ScrollWords
            text="Your questions answered."
            lead={1}
            className="display-lg max-w-[10ch]"
          />

          <div className="mt-10 overflow-hidden rounded-xl border border-line bg-surface">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="border-b border-line last:border-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
                  >
                    {!isOpen ? (
                      <span className="font-mono text-[0.6875rem] text-muted-ink">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    ) : null}
                    <span className="flex-1 text-[0.8125rem] font-medium">
                      {f.q}
                    </span>
                    {isOpen ? (
                      <Minus className="size-3.5 shrink-0" />
                    ) : (
                      <Plus className="size-3.5 shrink-0" />
                    )}
                  </button>
                  <div
                    className="grid transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 text-[0.8125rem] leading-relaxed text-muted-ink">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="md:sticky md:top-[5.75rem] md:self-start md:pt-2">
          <Reveal delay={80}>
            <div className="rounded-xl border border-line bg-surface-2 p-5">
              <Image
                src="/images/sabbir-avatar.jpg"
                alt="SABBIR KHAN"
                width={96}
                height={96}
                className="size-10 rounded-full object-cover"
              />
              <p className="mt-4 text-[0.9375rem] text-muted-ink">Still not sure?</p>
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.02em]">
                Book a free discovery call.
              </h3>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted-ink">
                Learn more about how I work and how I can help you and your business take the next step.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="https://calendly.com/sabbirkhanx3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-ink px-3.5 py-2 text-[0.8125rem] font-medium text-surface transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
                >
                  <CalendarDays className="size-3.5" /> Schedule Now
                </a>
                <span className="text-[0.75rem] text-muted-ink">Direct</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
