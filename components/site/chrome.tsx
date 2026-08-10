"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
];

export function GridLines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 mx-auto hidden md:block"
    >
      <div className="absolute inset-y-0 left-[3.4%] w-px bg-line" />
      <div className="absolute inset-y-0 right-[3.4%] w-px bg-line" />
      <div className="mx-auto h-full w-full max-w-[62.5rem] relative">
        <div className="absolute inset-y-0 left-0 w-px bg-line" />
        <div className="absolute inset-y-0 right-0 w-px bg-line" />
      </div>
    </div>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={`flex w-full max-w-[36rem] items-center justify-between rounded-full border border-line bg-surface/85 py-2 pl-2 pr-2 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          lifted ? "shadow-[0_10px_30px_-18px_rgba(0,0,0,0.45)]" : "shadow-none"
        }`}
      >
        <a href="/" className="flex items-center gap-2 pl-1">
          <Image
            src="/images/sabbir-avatar.jpg"
            alt="SABBIR KHAN"
            width={40}
            height={40}
            className="size-7 rounded-full object-cover"
            priority
          />
          <span className="text-[0.8125rem] font-medium tracking-[-0.01em]">
            SABBIR KHAN
          </span>
        </a>

        <div className="hidden items-center gap-5 sm:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[0.8125rem] text-ink/80 transition-colors duration-300 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/#contact"
            className="rounded-full border border-line px-3.5 py-1.5 text-[0.8125rem] transition-colors duration-300 hover:bg-surface-2"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="mr-1 sm:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open ? (
        <div className="absolute top-16 left-4 right-4 w-auto rounded-3xl border border-line bg-surface p-4 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.5)] sm:hidden">
          <div className="flex flex-col">
            {[...LINKS, { label: "Contact", href: "/#contact" }].map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-sm last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}