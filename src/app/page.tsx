import { ContactForm } from "@/components/ContactForm";
import { EventsSection } from "@/components/EventsSection";
import { Hero } from "@/components/Hero";
import { KeyCredits } from "@/components/KeyCredits";
import { Showreel } from "@/components/Showreel";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getEvents } from "@/lib/events";

// Gli eventi si aggiornano da Supabase: la pagina si rigenera ogni 5 minuti.
export const revalidate = 300;

export default async function Home() {
  const events = await getEvents();
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Showreel />
        <KeyCredits />
        <EventsSection events={events} />
        <section id="contatti" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14">
          <h2 className="font-display text-3xl">Scrivimi</h2>
          <p className="mt-3 max-w-xl text-muted">Per stage, coreografie, giurie e collaborazioni.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
