"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#proposte", label: "Cosa faccio" },
  { href: "/#percorso", label: "Percorso" },
  { href: "/#eventi", label: "Eventi" },
  { href: "/press-kit", label: "Press kit" },
  { href: "/#contatti", label: "Contatti" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 bg-stage text-light print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" onClick={() => setOpen(false)} className="py-4 font-display text-xl font-bold">
          Lia Ruscica
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="-mr-3 px-3 py-4 font-medium md:hidden"
        >
          {open ? "Chiudi" : "Menu"}
        </button>
        <nav
          id="menu"
          aria-label="Principale"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-line bg-stage px-5 pb-4 md:static md:flex md:flex-row md:gap-8 md:border-0 md:p-0`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 text-lg underline-offset-8 hover:underline md:py-4 md:text-base"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
