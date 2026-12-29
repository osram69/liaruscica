import { Career } from "@/components/Career";
import { ContactSection } from "@/components/ContactSection";
import { Disciplines } from "@/components/Disciplines";
import { EventsSection } from "@/components/EventsSection";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Video } from "@/components/Video";
import { photos } from "@/content/photos";
import { profile } from "@/content/profile";
import { embedUrl } from "@/lib/embed";
import { getEvents } from "@/lib/events";
import { siteUrl } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

// Gli eventi si aggiornano da Supabase: la pagina si rigenera ogni 5 minuti.
export const revalidate = 300;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Coreografa e insegnante di danza spagnola",
  description: profile.bioShort,
  url: siteUrl(),
  image: `${siteUrl()}${photos.hero.src}`,
  email: profile.contact.email,
  knowsAbout: ["Classico spagnolo", "Flamenco", "Coreografia"],
  sameAs: [profile.contact.instagram, profile.contact.facebook],
};

export default async function Home() {
  const events = await getEvents();
  const video = embedUrl(process.env.NEXT_PUBLIC_SHOWREEL_URL);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SiteHeader />
      <main id="contenuto">
        <Hero hasVideo={!!video} />
        <Services />
        {video && <Video src={video} />}
        <Disciplines />
        <Career />
        <EventsSection events={events} />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
