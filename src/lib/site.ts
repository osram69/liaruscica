const DEFAULT = "https://liaruscica.it";

/** Indirizzo pubblico del sito, senza slash finale. */
export function siteUrl(): string {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL || DEFAULT).origin;
  } catch {
    return DEFAULT;
  }
}

/** Solo il dominio vero va su Google: gli indirizzi di prova no, per non creare doppioni. */
export function isIndexable(): boolean {
  return new URL(siteUrl()).hostname.replace(/^www\./, "") === "liaruscica.it";
}
