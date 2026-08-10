import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal, ScrollWords } from "./motion";

const PROJECTS = [
  {
    name: "Pirate Mobile",
    tag: "Web Application",
    year: "2025",
    img: "/images/mockup-1-pirate-mobile.jpg",
    href: "https://www.piratemobile.gg",
  },
  {
    name: "The Dress Outlet",
    tag: "E-commerce Website",
    year: "2025",
    img: "/images/mockup-3-dress-outlet.jpg",
    href: "https://www.thedressoutlet.com",
  },
  {
    name: "Forever Institut",
    tag: "Beauty & Wellness Website",
    year: "2025",
    img: "/images/mockup-2-forever-institut.jpg",
    href: "https://www.forever-beauty.com",
  },
  {
    name: "Pirate Mobile eSIM",
    tag: "Mobile App",
    year: "2025",
    img: "/images/mockup-4-esim-app-store.jpg",
    href: "https://play.google.com/store/apps/details?id=gg.piratemobile.esim&hl=en",
  },
];

export function Work() {
  return (
    <section id="work" className="relative z-10 hairline">
      <div className="site-container py-20 sm:py-24">
        <ScrollWords
          text="Latest projects that speak for themselves."
          lead={2}
          className="display-lg max-w-[18ch]"
        />

        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                aria-label={`Visit ${p.name} project`}
              >
                <div className="overflow-hidden rounded-xl border border-line bg-surface-2">
                  <Image
                    src={p.img}
                    alt={`${p.name} — ${p.tag}`}
                    width={900}
                    height={640}
                    className="aspect-[7/5] w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="flex items-center gap-1 text-base font-medium">
                      {p.name}
                      <ArrowUpRight className="size-4 -translate-x-1 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                    </h3>
                    <p className="mt-0.5 text-[0.8125rem] text-muted-ink">
                      {p.tag}
                    </p>
                  </div>
                  <span className="font-mono text-[0.6875rem] text-muted-ink">
                    {p.year}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
