import Image from "next/image";
import { MarqueeY, Reveal, ScrollWords } from "./motion";

const QUOTES = [
  {
    quote:
      "The new web app cut our customer support tickets in half. It's been a game-changer for us.",
    name: "Martina Martinez",
    role: "Customer Manager at SupportEase",
    img: "/images/client-avatars/martina.svg",
  },
  {
    quote:
      "Working with Sabbir felt like having a seasoned technical partner who truly understood our vision for The Dress Outlet and turned it into a polished e-commerce experience that made shopping simple and engaging.",
    name: "Judith Somekh",
    role: "Founder of The Dress Outlet",
    img: "/images/client-avatars/thomas.svg",
  },
  {
    quote:
      "Our website conversion rate improved significantly thanks to Sabbir's team.",
    name: "Ben Harper",
    role: "CTO of Nexus",
    img: "/images/client-avatars/ben.svg",
  },
  {
    quote:
      "Sabbir's team brought clarity to our complex data platform. Our users are thrilled with the new dashboard.",
    name: "Michael Wong",
    role: "Data Scientist at DataSphere",
    img: "/images/client-avatars/michael.svg",
  },
  {
    quote:
      "The rebrand and new SaaS dashboard exceeded our expectations. It's given us a competitive edge in our industry.",
    name: "Natalie Rivera",
    role: "Brand Manager at UnityBrands",
    img: "/images/client-avatars/natalie.svg",
  },
  {
    quote:
      "The Flutter app they built for us transformed how customers reach us. We've seen a 30% increase in engagement since launch.",
    name: "Emma Kraft",
    role: "CMO of TechVista",
    img: "/images/client-avatars/emma.svg",
  },
];

function Card({ q }: { q: (typeof QUOTES)[number] }) {
  return (
    <figure className="mb-4 rounded-xl border border-line bg-surface p-5">
      <blockquote className="text-[0.875rem] leading-relaxed">
        {q.quote}
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-2.5">
        <Image
          src={q.img}
          alt={q.name}
          width={64}
          height={64}
          className="size-7 rounded-full object-cover"
        />
        <div>
          <p className="text-[0.8125rem] font-medium">{q.name}</p>
          <p className="max-w-[15rem] text-[0.6875rem] leading-snug text-muted-ink">{q.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function FeaturedQuote() {
  const q = QUOTES[1]!;
  return (
    <section className="relative z-10 hairline">
      <div className="site-container px-4 py-16 text-center sm:px-6 sm:py-24">
        <ScrollWords
          text={`"${q.quote}"`}
          className="mx-auto max-w-[34ch] text-[clamp(1rem,2.2vw,1.5rem)] font-medium leading-snug tracking-[-0.025em]"
        />
        <div className="mt-6 flex items-center justify-center gap-2.5">
          <Image
            src={q.img}
            alt={q.name}
            width={40}
            height={40}
              className="size-10 rounded-full object-cover"
          />
          <div className="text-left">
            <p className="text-[0.8125rem] font-medium">{q.name}</p>
            <p className="max-w-[15rem] text-[0.6875rem] leading-snug text-muted-ink">{q.role}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const columns = [
    QUOTES,
    [...QUOTES].reverse(),
    [...QUOTES.slice(2), ...QUOTES.slice(0, 2)],
  ];

  return (
    <section className="relative z-10 hairline">
      <div className="site-container py-20 sm:py-24">
        <ScrollWords
          text="Hear from what my clients have to say."
          lead={1}
          className="display-lg max-w-[12ch]"
        />

        <Reveal className="edge-fade-y mt-10 grid h-[28rem] gap-4 sm:mt-12 sm:h-[30rem] sm:grid-cols-2 lg:grid-cols-3">
          {columns.map((col, i) => (
            <MarqueeY
              key={i}
              duration={54 + i * 8}
              reverse={i === 1}
              className={i === 2 ? "hidden lg:block" : i === 1 ? "hidden sm:block" : ""}
            >
              {col.map((q, j) => (
                <Card key={`${i}-${j}`} q={q} />
              ))}
            </MarqueeY>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
