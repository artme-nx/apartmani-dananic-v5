"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#pocetna", label: "Početna" },
  { href: "#apartmani", label: "Apartmani" },
  { href: "#sadrzaj", label: "Sadržaj" },
  { href: "#lokacija", label: "Lokacija" },
  { href: "#galerija", label: "Galerija" },
  { href: "#kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--teal-deep)]/95 backdrop-blur-sm py-2.5 shadow-[0_2px_0_var(--terracotta)]"
            : "bg-[var(--teal-deep)] py-4"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="#pocetna" className="font-display text-xl tracking-wide text-[var(--cream,#F5EAD0)]" style={{ color: "#F5EAD0" }}>
            DANANIĆ <span className="text-label align-middle text-[0.6rem] text-[var(--mustard)]">VODICE</span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-label text-[0.7rem] text-[#DCEAE8] transition-colors hover:text-[var(--mustard)]"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+385917203959"
              className="rounded-md bg-[var(--terracotta)] px-4 py-2 text-label text-[0.7rem] text-[#FBF5E6] transition-colors hover:bg-[var(--mustard)] hover:text-[var(--teal-deep)]"
            >
              Pozovite nas
            </a>
          </nav>

          <button
            aria-label={open ? "Zatvori izbornik" : "Otvori izbornik"}
            aria-expanded={open}
            className="z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-[3px] w-7 rounded-full bg-[#F5EAD0] transition-transform duration-300 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[3px] w-7 rounded-full bg-[#F5EAD0] transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[3px] w-7 rounded-full bg-[#F5EAD0] transition-transform duration-300 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile nav: sibling of <header>, never a child — backdrop-blur on the
          header creates a new containing block that would clip a fixed
          descendant to the header's own small box. */}
      <nav
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-[var(--teal-deep)] transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-display text-3xl tracking-wide text-[#F5EAD0]"
          >
            {l.label}
          </a>
        ))}
        <a
          href="tel:+385917203959"
          onClick={() => setOpen(false)}
          className="text-label rounded-md bg-[var(--terracotta)] px-6 py-3 text-sm text-[#FBF5E6]"
        >
          Pozovite nas
        </a>
      </nav>
    </>
  );
}
