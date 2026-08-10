import Link from "next/link";
import { Github, Instagram, Linkedin } from "lucide-react";
import { RotatingWord } from "./motion";

const SOCIALS = [
  {
    Icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/sabbirkhanx3/",
  },
  {
    Icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sabbirkhanx3/",
  },
  {
    Icon: Github,
    label: "GitHub",
    href: "https://github.com/sabbirkhanx3",
  },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative z-10 overflow-x-clip overflow-y-visible bg-ink text-surface"
    >
      <div className="site-container relative pt-20 pb-14 sm:pt-24 sm:pb-0">
        <div>
          <h2 className="display-lg">
              <span className="opacity-45">
                Lets <RotatingWord words={["create", "build", "ship", "design"]} />
              </span>
              <br />
              <span className="font-semibold">incredible work together.</span>
            </h2>

            <div className="mt-10 grid gap-7 sm:mt-12 sm:grid-cols-3 sm:gap-8">
              <div>
                <p className="text-[0.6875rem] opacity-50">Email</p>
                <a
                  href="mailto:sabbirkhanx3@gmail.com"
                  className="mt-1 block text-[0.8125rem] font-medium transition-opacity duration-300 hover:opacity-70"
                >
                  sabbirkhanx3@gmail.com
                </a>
              </div>
              <div>
                <p className="text-[0.6875rem] opacity-50">Call me</p>
                <a
                  href="https://calendly.com/sabbirkhanx3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-[0.8125rem] font-medium transition-opacity duration-300 hover:opacity-70"
                >
                  Book Now
                </a>
              </div>
              <div className="sm:justify-self-end">
                <p className="text-[0.6875rem] opacity-50">Social</p>
                <div className="mt-2 flex items-center gap-2">
                  {SOCIALS.map(({ Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} - Sabbir Khan`}
                      className="flex size-7 items-center justify-center rounded-full border border-white/20 transition-colors duration-300 hover:bg-white/10"
                    >
                      <Icon className="size-3.5" strokeWidth={1.75} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-9 grid gap-7 border-t sm:mt-10 sm:gap-8 border-white/10 pt-6 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5 text-[0.75rem]">
                <p className="text-[0.6875rem] opacity-50">Menu</p>
                <a href="/#work" className="hover:opacity-70">Work</a>
                <a href="/#pricing" className="hover:opacity-70">Pricing</a>
              </div>
              <div className="flex flex-col gap-1.5 text-[0.75rem]">
                <p className="text-[0.6875rem] opacity-50">Call me</p>
                <a
                  href="https://calendly.com/sabbirkhanx3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70"
                >
                  Book Now
                </a>
              </div>
              <div className="flex flex-col gap-1.5 text-[0.75rem] sm:justify-self-end">
                <p className="text-[0.6875rem] opacity-50">Legal</p>
                <Link href="/terms-of-service" className="hover:opacity-70">Terms of service</Link>
                <Link href="/privacy-policy" className="hover:opacity-70">Privacy Policy</Link>
              </div>
            </div>
        </div>

        <p className="mt-10 text-[0.6875rem] text-white/65">
          © 2026 SABBIR KHAN
        </p>

        <div
          aria-hidden
          className="pointer-events-none mb-0 select-none overflow-hidden text-center font-semibold leading-[0.78] tracking-[-0.055em] text-white/[0.10] sm:-mb-[0.18em]"
          style={{ fontSize: "clamp(4rem, 17vw, 13rem)" }}
        >
          SABBIR
        </div>
      </div>
    </footer>
  );
}