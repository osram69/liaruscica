export type Photo = { src: string; alt: string; width: number; height: number };

/**
 * Foto del sito. Finché non sono confermate (diritti del fotografo, persone riprese),
 * restano vuote e il sito mostra un segnaposto.
 * Candidate pronte in /public/photos-proposte: foto-10, foto-16, foto-17, foto-6, foto-7, foto-18.
 */
export const photos: { hero: Photo | null; gallery: Photo[] } = {
  hero: null,
  gallery: [],
};
