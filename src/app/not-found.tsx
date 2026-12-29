import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="contenuto" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <h1 className="font-display text-5xl font-bold">Questa pagina non c’è.</h1>
        <p className="mt-5 text-lg">Forse l’indirizzo è cambiato con il nuovo sito.</p>
        <Link href="/" className="mt-8 inline-block bg-blue px-7 py-4 font-semibold text-stage hover:bg-light">
          Vai alla home
        </Link>
      </main>
    </>
  );
}
