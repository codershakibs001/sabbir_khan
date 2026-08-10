import Image from "next/image";
import { Check, FileText, Inbox, RefreshCw, Rocket } from "lucide-react";
import { Marquee, Reveal, ScrollWords } from "./motion";

const STEPS = [
  {
    Icon: RefreshCw,
    title: "Subscribe",
    body: "Subscribe and start requesting through my shared project board.",
  },
  {
    Icon: Inbox,
    title: "Request",
    body: "Request whatever you need, from a landing page to a full SaaS build.",
  },
  {
    Icon: Rocket,
    title: "Receive",
    body: "Receive production-ready work within 48 hours on average.",
  },
];

const PERKS = [
  "Pause or cancel anytime",
  "Multiple projects & products",
  "Unlimited requests",
  "Avg 48 hour turnaround",
  "Full source code ownership",
];

const PROJECT_PERKS = [
  "Clearly defined scope",
  "Fixed timeline",
  "3 revision rounds",
  "Milestone updates",
];

const TRUSTED = ["React", "Next.js", "Node.js", "Flutter", "WordPress", "AWS"];

export function Pricing() {
  return (
    <section id="pricing" className="relative z-10 hairline">
      <div className="site-container py-20 sm:py-24">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <ScrollWords
            text="Simple pricing. Standout results."
            lead={1}
            className="display-lg max-w-[12ch]"
          />
          <Reveal delay={60}>
            <p className="max-w-[24ch] text-[0.8125rem] leading-relaxed">
              <strong className="font-semibold">Clear costs, no hidden fees.</strong>
              <span className="text-muted-ink">
                {" "}
                Select from monthly subscriptions or individual project rates.
              </span>
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {STEPS.map(({ Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 80}>
              <Icon className="size-4" strokeWidth={1.75} />
              <h3 className="mt-3 text-sm font-medium">{title}</h3>
              <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted-ink">
                {body}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 grid gap-4 md:grid-cols-[minmax(0,20rem)_1fr]">
          <div className="flex flex-col justify-between rounded-2xl bg-ink p-5 text-surface">
            <div className="flex items-start justify-between">
              <span className="rounded-full border border-white/20 px-2.5 py-1 text-[0.6875rem]">
                No contracts or commitments
              </span>
            </div>
            <Image
              src="/images/bolt.png"
              alt=""
              width={420}
              height={420}
              className="mx-auto my-4 w-32 opacity-90 [animation:lf-rise_1s_cubic-bezier(0.16,1,0.3,1)_both]"
            />
            <p className="text-[1.0625rem] leading-snug">
              <span className="opacity-60">Subscription development services</span>
              <br />
              <span className="font-semibold">for brands who move fast.</span>
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="text-xl font-medium tracking-[-0.02em]">
              Unlimited Development
            </h3>
            <p className="mt-2 max-w-[38ch] text-[0.8125rem] leading-relaxed text-muted-ink">
              One flat monthly rate for unlimited dev and design requests. Ideal for ongoing
              product and marketing needs.
            </p>
            <p className="mt-5 text-4xl font-semibold tracking-[-0.04em]">
              $8,000
              <span className="ml-1 align-super text-[0.6875rem] font-normal text-muted-ink">
                /month
              </span>
            </p>
            <ul className="mt-5 grid gap-2 border-t border-line pt-5 sm:grid-cols-2">
              {PERKS.map((p) => (
                <li key={p} className="flex items-center gap-2 text-[0.8125rem]">
                  <Check className="size-3.5 shrink-0" strokeWidth={2.25} />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-[0.8125rem] font-medium text-surface transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
              >
                <FileText className="size-3.5" /> Get Started
              </a>
              <span className="text-[0.75rem] text-muted-ink">Direct</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-4">
          <div className="grid items-start gap-6 rounded-2xl bg-ink p-5 text-surface sm:p-6 md:grid-cols-[1fr_auto] md:items-center">
            <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <h3 className="text-xl font-medium tracking-[-0.02em]">
                  Single Project
                </h3>
                <p className="mt-2 max-w-[42ch] text-[0.8125rem] leading-relaxed opacity-60">
                  End-to-end development for any project scope. Ideal for one-time builds like a
                  website, app or SaaS MVP.
                </p>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {PROJECT_PERKS.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-[0.8125rem]">
                    <Check className="size-3.5 shrink-0" strokeWidth={2.25} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-surface px-4 py-2.5 text-[0.8125rem] font-medium text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
            >
              <FileText className="size-3.5" /> Get quote
            </a>
          </div>
        </Reveal>
      </div>

      <div className="hairline">
        <div className="site-container flex items-center gap-8 py-5">
          <p className="shrink-0 text-[0.8125rem]">
            <span className="text-muted-ink">Trusted by</span>{" "}
            <strong className="font-semibold">many</strong>
          </p>
          <Marquee duration={32} className="min-w-0 flex-1">
            {TRUSTED.map((t) => (
              <span
                key={t}
                className="whitespace-nowrap px-7 text-sm font-semibold tracking-[-0.02em] text-muted-ink transition-colors duration-500 hover:text-ink"
              >
                {t}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
