export type Credit = { year: number; text: string };
export type Service = { title: string; text: string };

/**
 * Tutti i fatti vengono dal curriculum pubblicato su liaruscica.it,
 * tranne lo stage del 2026 all'Eko Dance Project (riferito da Patrick).
 */
export const profile = {
  name: "Lia Ruscica",
  tagline: "Coreografa e insegnante",
  positioning: "Danza spagnola: classico spagnolo e flamenco",
  bioShort:
    "Lia Ruscica è coreografa e insegnante di classico spagnolo e flamenco. Torinese, si è specializzata a Siviglia e nel 2008 ha fondato la compagnia Soniquete. È stata coreografa e consulente flamenco di “W Zorro il musical”. Le sue allieve sono state premiate al Concurso Internacional de Baile Flamenco Puro, a Torino e a Jerez. Insegna alla Peparini Academy.",
  bioLong: [
    "Lia Ruscica nasce a Torino e comincia a studiare danza classica e spagnola a otto anni. Supera con il massimo dei voti l’ammissione al Conservatorio Giuseppe Verdi, poi si trasferisce a Siviglia per specializzarsi nel flamenco. Studia, tra gli altri, con Manuel Betanzos, Pastora Galván, José Galván, La Moneta, Alicia Márquez e Leonor Leal.",
    "Tornata in Italia, affianca all’insegnamento la creazione di spettacoli. Nel 2008 fonda la compagnia Soniquete, con cui si esibisce in festival e teatri di tutta Italia. Nel 2012 è coreografa e consulente flamenco di “W Zorro il musical”, di Stefano D’Orazio e Roby Facchinetti.",
    "Ha lavorato con la Dance Company di Renato Greco (“Carmen”, “Flamenco – Tango – Jazz”) e con la compagnia di Cristina Benitez, nel ruolo della Madre in “Mi Vida”. Ha collaborato con la Star Dance Academy di Simone Di Pasquale e con il Dance Lab Studio di Natalia Titova.",
    "Ha insegnato nei corsi ministeriali del Centro Studi Lorenzo Calogero di Reggio Calabria e ha ricevuto il Premio Internazionale d’Arte e Cultura “Omaggio a Cilea” per la promozione della cultura flamenca. Oggi insegna alla Peparini Academy e alla Scuola di Danza di Ostia.",
  ],
  services: [
    {
      title: "Stage e masterclass",
      text: "Classico spagnolo e flamenco per scuole, accademie e compagnie, con un programma costruito sul livello degli allievi.",
    },
    {
      title: "Coreografie",
      text: "Per teatro, musical e televisione: creazione delle coreografie, oppure consulenza per rendere credibile una scena spagnola.",
    },
    {
      title: "Giurie e concorsi",
      text: "Per la danza spagnola e il flamenco, con l’esperienza di chi ha portato le proprie allieve sul podio a Torino e a Jerez.",
    },
  ] satisfies Service[],
  disciplines: [
    {
      title: "Classico spagnolo",
      text: "La danza spagnola che nasce per il teatro. Tiene insieme la tecnica accademica, le nacchere e la musica dei grandi compositori spagnoli. A chi viene dal classico o dal musical dà portamento, braccia e presenza in scena.",
    },
    {
      title: "Flamenco",
      text: "Qui comanda il compás, il ciclo ritmico su cui dialogano canto, chitarra e ballo. I piedi diventano percussione, le braccia e le mani raccontano. Si impara la tecnica, poi si impara ad ascoltare.",
    },
  ],
  collaborations: [
    "“W Zorro il musical”",
    "Peparini Academy",
    "Star Dance Academy di Simone Di Pasquale",
    "Dance Lab Studio di Natalia Titova",
    "Dance Company di Renato Greco",
    "Compagnia di Flamenco di Cristina Benitez",
  ],
  credits: [
    { year: 1997, text: "Coreografa nella prima rassegna “Biennale Off” dei giovani artisti di Torino." },
    { year: 2000, text: "Assistente nella compagnia “Pasión Gitana” di Caterina Lucia Costa, in tournée nazionale con El Junco, Rafael Campallo ed El Lebri." },
    { year: 2008, text: "Fonda la compagnia Soniquete." },
    { year: 2012, text: "Coreografa e consulente flamenco di “W Zorro il musical”, di Stefano D’Orazio e Roby Facchinetti." },
    { year: 2017, text: "Le sue allieve vincono il primo premio tra i gruppi non professionisti al Concurso Internacional de Baile Flamenco Puro di Torino." },
    { year: 2018, text: "Le allieve vincitrici si esibiscono al Festival de Jerez de la Frontera." },
    { year: 2019, text: "Secondo e terzo posto per due allieve al Concurso di Jerez de la Frontera." },
    { year: 2023, text: "Primo premio nella categoria Parejas al Concurso di Jerez per due allieve della sua scuola." },
    { year: 2026, text: "Stage all’Eko Dance Project di Torino, diretto da Pompea Santoro." },
  ] satisfies Credit[],
  contact: {
    email: "info@liaruscica.it",
    instagram: "https://www.instagram.com/liaruscica/",
    facebook: "https://www.facebook.com/lia.ruscica",
  },
};
