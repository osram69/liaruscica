import Link from "next/link";
import { profile } from "@/content/profile";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:py-4">
        <Link href="/" className="whitespace-nowrap font-display text-xl tracking-wide">
          {profile.name}
        </Link>
        <nav aria-label="Principale" className="flex flex-wrap gap-x-4 gap-y-1 whitespace-nowrap text-sm text-muted sm:gap-x-5">
          <Link href="/#showreel" className="hover:text-foreground">Showreel</Link>
          <Link href="/#eventi" className="hover:text-foreground">Eventi</Link>
          <Link href="/press-kit" className="hover:text-foreground">Press kit</Link>
          <Link href="/#contatti" className="hover:text-foreground">Contatti</Link>
        </nav>
      </div>
    </header>
  );
}
