import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={`mailto:${profile.contact.email}`} className="hover:text-foreground">{profile.contact.email}</a>
          <a href={profile.contact.instagram} className="hover:text-foreground" rel="noopener noreferrer" target="_blank">Instagram</a>
          <a href={profile.contact.facebook} className="hover:text-foreground" rel="noopener noreferrer" target="_blank">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
