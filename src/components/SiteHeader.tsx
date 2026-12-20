import Link from "next/link";
import { profile } from "@/content/profile";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-display text-xl tracking-wide">
          {profile.name}
        </Link>
        <nav aria-label="Principale" className="flex gap-5 text-sm text-muted">
          <Link href="/#showreel" className="hover:text-foreground">Showreel</Link>
          <Link href="/#eventi" className="hover:text-foreground">Eventi</Link>
          <Link href="/press-kit" className="hover:text-foreground">Press kit</Link>
          <Link href="/#contatti" className="hover:text-foreground">Contatti</Link>
        </nav>
      </div>
    </header>
  );
}
