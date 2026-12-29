import Link from "next/link";
import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="bg-stage text-light print:hidden">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={`mailto:${profile.contact.email}`} className="underline-offset-4 hover:underline">
            {profile.contact.email}
          </a>
          <Link href="/press-kit" className="underline-offset-4 hover:underline">
            Press kit
          </Link>
          <Link href="/privacy" className="underline-offset-4 hover:underline">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
