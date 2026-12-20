import { profile } from "@/content/profile";

export function KeyCredits() {
  return (
    <section className="border-y border-line bg-[#101012]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-3">
        {profile.keyCredits.map((c) => (
          <div key={c.label}>
            <p className="text-xs uppercase tracking-[0.25em] text-accent">{c.label}</p>
            <p className="mt-3 text-lg leading-snug">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
