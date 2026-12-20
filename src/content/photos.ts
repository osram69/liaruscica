export type Photo = { src: string; alt: string; width: number; height: number };

/**
 * Foto del sito (ridimensionate a max 1600 px in /public/photos, originali intatti in
 * D:\Work\Lia\Marketing\Materiale Lia\Foto\foto scelte). Selezione confermata da Patrick il 20/12/2026.
 * Prima di pubblicare: confermare i diritti del fotografo e le liberatorie di chi è ritratto.
 */
export const photos: { hero: Photo | null; gallery: Photo[] } = {
  hero: {
    src: "/photos/foto-10.jpg",
    alt: "Lia Ruscica in una posa di danza spagnola, fotografia in bianco e nero",
    width: 1034,
    height: 1600,
  },
  gallery: [
    { src: "/photos/foto-16.jpg", alt: "Ritratto in bianco e nero con la mano alzata in una posa di flamenco", width: 1063, height: 1600 },
    { src: "/photos/foto-17.jpg", alt: "Danzatrice di flamenco in bianco e nero, con abito a pois", width: 1063, height: 1600 },
    { src: "/photos/foto-6.jpg", alt: "Danzatrice di flamenco in bianco e nero, con le braccia aperte", width: 1274, height: 947 },
    { src: "/photos/foto-7.jpg", alt: "Danzatrice di flamenco con abito blu a pois in movimento sul palco", width: 1064, height: 1600 },
    { src: "/photos/foto-18.jpg", alt: "Dettaglio di un piede con scarpa da flamenco e gonna blu in movimento", width: 1600, height: 1600 },
  ],
};
