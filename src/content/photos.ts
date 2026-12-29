export type Photo = { src: string; alt: string; width: number; height: number };

/**
 * Foto del sito, ridimensionate a max 1600 px in /public/photos. Selezione confermata da Patrick.
 * Prima di pubblicare sul dominio vero: confermare i diritti del fotografo.
 */
const p = (n: number, width: number, height: number, alt: string): Photo => ({ src: `/photos/foto-${n}.jpg`, alt, width, height });

const abito = p(7, 1064, 1600, "Lia Ruscica in scena con un abito blu a pois, la gonna in pieno movimento");
const braccia = p(6, 1274, 947, "Lia Ruscica di profilo in scena, braccia tese in una posa di flamenco");
const sguardo = p(17, 1063, 1600, "Lia Ruscica in scena, lo sguardo basso e una mano vicino al viso");
const sorriso = p(16, 1063, 1600, "Lia Ruscica sorride in scena, la mano in primo piano");
const portamento = p(10, 1034, 1600, "Lia Ruscica in scena, un braccio disteso e il busto inclinato");
const scarpa = p(18, 1600, 1600, "Una scarpa da flamenco sul palco, la gonna blu sfocata dal movimento");

export const photos = {
  hero: abito,
  video: braccia,
  classico: portamento,
  flamenco: scarpa,
  percorso: sguardo,
  gallery: [abito, portamento, sguardo, sorriso, braccia, scarpa],
};
