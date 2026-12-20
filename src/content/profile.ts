export type Credit = { year: number; text: string };
export type KeyCredit = { label: string; text: string };

export const profile = {
  name: "Lia Ruscica",
  tagline: "Insegnante e coreografa",
  positioning: "Danza spagnola: classico spagnolo e flamenco",
  bioShort:
    "Nata a Torino, si forma tra classico, classico spagnolo e flamenco, con studi a Siviglia accanto a maestri di fama internazionale. Coreografa e insegnante, ha fondato la compagnia Soniquete, ha firmato le coreografie di “W Zorro il musical” e le sue allieve hanno vinto premi a Torino e a Jerez de la Frontera. Insegna alla Peparini Academy.",
  bioLong: [
    "Nata a Torino, si avvicina alla danza classica e spagnola a otto anni. Supera con il massimo dei voti l’ammissione al Conservatorio Giuseppe Verdi di Torino e si specializza nel flamenco con maestri di fama internazionale, stabilendosi inizialmente a Siviglia.",
    "Tornata in Italia, unisce l’insegnamento alla creazione di spettacoli, presentati regolarmente a Siviglia, e continua il lavoro di ricerca a contatto con i principali interpreti del settore.",
    "Ha collaborato con la Dance Company di Renato Greco, con la compagnia di Cristina Benitez, con la Star Dance Academy di Simone Di Pasquale e con il Dance Lab Studio di Natalia Titova. È stata scelta come docente nei corsi ministeriali del Centro Studi Lorenzo Calogero di Reggio Calabria ed è vincitrice del Premio Internazionale d’Arte e Cultura “Omaggio a Cilea” per la promozione della cultura flamenca.",
    "Oggi insegna alla Peparini Academy e alla Scuola di Danza di Ostia, e tiene stage di classico spagnolo e flamenco.",
  ],
  credits: [
    { year: 1997, text: "Coreografa nella prima rassegna “Biennale Off” dei giovani artisti di Torino." },
    { year: 2000, text: "Assistente nella compagnia “Pasion Gitana” di Caterina Lucia Costa, in tournée nazionale." },
    { year: 2008, text: "Fonda la compagnia “Soniquete”, che si esibisce in festival e teatri di rilievo in tutta Italia." },
    { year: 2012, text: "Coreografa e consulente flamenco nel musical “W Zorro il musical” di Stefano D’Orazio e Roby Facchinetti." },
    { year: 2017, text: "Coreografa al Concurso Internacional de Baile Flamenco Puro di Torino: le sue allieve vincono il primo premio nella categoria Grupos no Profesionales Aficionados/Academias." },
    { year: 2018, text: "Le allieve vincitrici si esibiscono al Festival de Jerez de la Frontera con il progetto “Jerez apoya los sueños”." },
    { year: 2019, text: "Due allieve conquistano il secondo e il terzo posto al Concurso Internacional de Baile Flamenco Puro di Jerez de la Frontera." },
    { year: 2023, text: "Primo premio nella categoria Parejas al Concurso Internacional de Baile Flamenco Puro di Jerez per due allieve della sua scuola." },
  ] satisfies Credit[],
  keyCredits: [
    { label: "Musical", text: "Coreografa e consulente flamenco in “W Zorro il musical” (2012)" },
    { label: "Concorsi", text: "Allieve premiate al Concurso Internacional de Baile Flamenco Puro di Jerez (2019, 2023)" },
    { label: "Insegnamento", text: "Docente alla Peparini Academy e negli stage di classico spagnolo e flamenco" },
  ] satisfies KeyCredit[],
  contact: {
    email: "info@liaruscica.it",
    instagram: "https://www.instagram.com/liaruscica/",
    facebook: "https://www.facebook.com/lia.ruscica",
  },
};
