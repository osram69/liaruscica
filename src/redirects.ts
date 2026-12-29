/** Vecchie pagine del sito WordPress → nuove pagine. Next.js applica la regola anche con lo slash finale. */
export const redirects = [
  { source: "/curriculum", destination: "/press-kit", permanent: true },
  { source: "/galleria", destination: "/press-kit#foto", permanent: true },
  { source: "/eventi", destination: "/#eventi", permanent: true },
  { source: "/contatti", destination: "/#contatti", permanent: true },
];
