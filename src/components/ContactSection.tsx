import { profile } from "@/content/profile";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  const { email, instagram, facebook } = profile.contact;
  const link = "underline decoration-2 underline-offset-4 hover:decoration-wine";
  return (
    <section id="contatti" className="scroll-mt-14 bg-blue text-stage">
      <div aria-hidden="true" className="lunares h-28 md:h-40" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-16 md:py-24">
        <div>
          <h2 className="font-display text-5xl font-bold leading-[0.95] sm:text-6xl lg:text-7xl">Porta Lia nella tua scuola o sul tuo palco.</h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed">
            Racconta il progetto nel modulo, oppure scrivi direttamente a{" "}
            <a href={`mailto:${email}`} className={`font-semibold ${link}`}>
              {email}
            </a>
            .
          </p>
          <ul className="mt-6 flex gap-6 text-lg font-semibold">
            <li>
              <a href={instagram} target="_blank" rel="noopener noreferrer" className={link}>
                Instagram
              </a>
            </li>
            <li>
              <a href={facebook} target="_blank" rel="noopener noreferrer" className={link}>
                Facebook
              </a>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
