import Image from "next/image";
import { Star } from "lucide-react";
import { Marquee } from "./motion";

const CLIENTS = [
  "React",
  "Next.js",
  "Node.js",
  "Flutter",
  "WordPress",
  "Elementor",
  "Firebase",
  "AWS",
];

const AVATARS = [
  "/images/client-avatars/client-1.jpg",
  "/images/client-avatars/client-2.jpg",
  "/images/client-avatars/client-3.jpg",
  "/images/client-avatars/client-4.jpg",
];

function Fan() {
  const shots = [
    { src: "/images/mockup-1-pirate-mobile.jpg", alt: "Pirate Mobile website case study", cls: "-rotate-6 -translate-x-3 translate-y-2 z-10 sm:-translate-x-6 md:-translate-x-10" },
    { src: "/images/mockup-2-forever-institut.jpg", alt: "Forever Institut website case study", cls: "rotate-6 translate-x-3 translate-y-3 z-10 sm:translate-x-6 md:translate-x-10" },
    { src: "/images/mockup-3-dress-outlet.jpg", alt: "Dress Outlet website case study", cls: "z-20" },
  ];

  return (
    <div className="group relative mx-auto aspect-[4/3] w-[calc(100%-0.75rem)] max-w-[30rem] [perspective:1400px] sm:w-full">
      {shots.map((s, i) => (
        <Image
          key={s.alt}
          src={s.src}
          alt={s.alt}
          width={960}
          height={720}
          priority={i === 2}
          className={`absolute inset-0 size-full rounded-xl object-cover shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${s.cls} ${
            i === 0
              ? "md:group-hover:-translate-x-16 md:group-hover:-rotate-9"
              : i === 1
                ? "md:group-hover:translate-x-16 md:group-hover:rotate-9"
                : "md:group-hover:-translate-y-2"
          }`}
        />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative z-10 pt-32 sm:pt-36">
      <div className="site-container grid items-center gap-12 pb-16 md:grid-cols-[1.05fr_1fr] md:gap-6">
        <div>
          <span
            className="inline-flex animate-[lf-rise_0.8s_cubic-bezier(0.16,1,0.3,1)_both] items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-live" />
            </span>
            Available for new projects
          </span>

          <h1 className="display-xl mt-6 max-w-full animate-[lf-rise_0.9s_cubic-bezier(0.16,1,0.3,1)_0.08s_both]">
            <span className="text-faint-ink">Build that</span>
            <br />
            <span className="font-semibold">delivers results.</span>
          </h1>

          <p className="mt-6 max-w-[26rem] animate-[lf-rise_0.9s_cubic-bezier(0.16,1,0.3,1)_0.16s_both] text-[0.95rem] leading-relaxed text-muted-ink">
            <strong className="font-semibold text-ink">
              Full-stack development, WordPress, SaaS, mobile apps and marketing under one roof.
            </strong>{" "}
            One team, every skill, no juggling freelancers.
          </p>

          <a
            href="#contact"
            className="group/cta mt-8 inline-flex animate-[lf-rise_0.9s_cubic-bezier(0.16,1,0.3,1)_0.24s_both] items-center rounded-full bg-ink py-2 pl-2 pr-6 text-sm font-medium text-surface shadow-[0_18px_35px_-20px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
          >
            <span className="relative z-20 flex shrink-0">
              <Image
                src="/images/sabbir-avatar.jpg"
                alt=""
                width={64}
                height={64}
                className="size-8 rounded-full object-cover ring-2 ring-ink"
              />
            </span>

            <span className="relative z-10 grid grid-cols-[0fr] transition-[grid-template-columns] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:grid-cols-[1fr]">
              <span className="overflow-hidden">
                <span className="flex -translate-x-4 items-center gap-1.5 pl-1.5 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-0 group-hover/cta:opacity-100">
                  <span className="text-base leading-none">+</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-[0.75rem] font-medium text-ink ring-2 ring-ink">
                    You
                  </span>
                </span>
              </span>
            </span>

            <span className="pl-3">Book a call with me</span>
          </a>
        </div>

        <div className="animate-[lf-rise_1.1s_cubic-bezier(0.16,1,0.3,1)_0.2s_both]">
          <Fan />
        </div>
      </div>

      <div className="hairline">
        <div className="site-container flex flex-col items-stretch gap-5 py-5 sm:flex-row sm:items-center sm:gap-8 sm:py-6">
          <div className="flex shrink-0 items-center gap-3">
            <div className="flex -space-x-2.5">
              {AVATARS.map((a, i) => (
                <Image
                  key={i}
                  src={a}
                  alt=""
                  width={64}
                  height={64}
                    className="size-7 rounded-full object-cover ring-2 ring-background"
                />
              ))}
            </div>
            <div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3 fill-ink text-ink" />
                ))}
              </div>
              <p className="mt-0.5 text-[0.6875rem] font-medium">
                99+ Happy clients
              </p>
            </div>
          </div>

          <Marquee duration={30} className="min-w-0 flex-1">
            {CLIENTS.map((c) => (
              <span
                key={c}
                className="whitespace-nowrap px-7 text-lg font-semibold tracking-[-0.02em] text-faint-ink transition-colors duration-500 hover:text-ink"
              >
                {c}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}