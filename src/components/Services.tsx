import { profile } from "@/content/profile";

export function Services() {
  return (
    <section id="proposte" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-20 sm:px-8 md:py-28">
      <h2 className="max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
        Per scuole, teatri e produzioni che cercano la danza spagnola vera.
      </h2>
      <dl className="mt-12 md:mt-16">
        {profile.services.map((s) => (
          <div key={s.title} className="grid gap-2 border-t border-line py-7 md:grid-cols-[5fr_7fr] md:gap-8 md:py-9">
            <dt className="font-display text-2xl font-bold text-blue sm:text-3xl">{s.title}</dt>
            <dd className="max-w-xl text-lg leading-relaxed">{s.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
