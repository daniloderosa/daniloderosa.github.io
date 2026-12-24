/**
 * PAGINA "PROGETTI" (/projects/ e /it/progetti/): testi della pagina ed elenco dei
 * progetti.
 *
 * PROGETTI. Ogni progetto ha un testo in inglese e uno in italiano: se manca
 * una delle due traduzioni non va pubblicato, togli l'oggetto da qui.
 *
 * Campi:
 *   id        chiave interna, non appare a schermo
 *   year      anno di pubblicazione (serve anche al contatore in alto)
 *   category  'tennis' oppure 'other': decide l'etichetta sull'anteprima
 *   external  true = progetto in un'altra repository, si apre in una scheda nuova
 *   video     anteprima animata (MP4) in static/previews/, oppure assente
 *   poster    primo fotogramma del video (PNG): si vede prima che parta, e
 *             sempre per chi ha chiesto meno movimento nel sistema
 *   image     anteprima statica (PNG/JPG) al posto del video, oppure assente.
 *             Se l'anteprima ha del testo nella lingua, si mette dentro en / it
 *             (una per lingua): quella della lingua vince su questa.
 *             Senza video ne image si vede il riquadro a righe con etichetta
 *   en / it   testi nella lingua: tag, titolo, descrizione, link, alt, azione.
 *             Il link puo cambiare con la lingua: la top 100 in italiano si
 *             apre con ?lang=it in fondo all'indirizzo. Surface speed per ora
 *             ha un solo indirizzo, uguale nelle due lingue.
 *
 * SFIDE DI DATA VISUALIZATION. L'elenco `challenges`, piu sotto, alimenta la
 * seconda sezione della pagina.
 *
 * PER AGGIUNGERE UN ARTICOLO: copia un blocco, cambia i campi, metti
 * href: '/articles/<slug>/' (en) e '/it/articoli/<slug>/' (it).
 */

import { routes } from "./routes.js";

export const projects = [
  {
    id: "tennis-cv",
    year: 2026,
    category: "tennis",
    external: false,
    image: "/previews/tennis-cv.jpg",
    video: null,
    poster: null,
    en: {
      tag: "COMPUTER VISION",
      title: "Alcaraz and Shelton, tracked frame by frame",
      description:
        "Court, ball and players tracked from the broadcast of the Paris 2026 final: shots, bounces and movement, on an ordinary processor.",
      href: routes.tennisCv.en,
      alt: "Preview — frame from the broadcast of a rally, with court lines, ball trail, bounce marks and player skeletons drawn on top",
      cta: "Read the article",
    },
    it: {
      tag: "COMPUTER VISION",
      title: "Alcaraz e Shelton, tracciati frame per frame",
      description:
        "Campo, palla e giocatori tracciati dal video della finale di Parigi 2026: colpi, rimbalzi e spostamenti, con un normale processore.",
      href: routes.tennisCv.it,
      alt: "Anteprima — fotogramma del video televisivo di uno scambio, con righe del campo, scia della palla, rimbalzi e scheletri dei giocatori disegnati sopra",
      cta: "Leggi l'articolo",
    },
  },
  {
    id: "musetti-lione",
    year: 2026,
    category: "tennis",
    external: false,
    image: null,
    video: null,
    poster: null,
    en: {
      tag: "TOURNAMENTS",
      title: "How Musetti won the ATP 250 in Lyon",
      description:
        "Five interactive charts on the second serve, the return and the backhand of Lorenzo Musetti's week in Lyon.",
      href: routes.musettiLione.en,
      image: "/previews/musetti-en.png",
      alt: "Preview — the title of the article, How Musetti won the ATP 250 in Lyon",
      cta: "Read the article",
    },
    it: {
      tag: "TORNEI",
      title: "Come Musetti ha vinto il torneo 250 di Lione",
      description:
        "Cinque grafici interattivi su seconda di servizio, risposta e rovescio di Lorenzo Musetti nella settimana di Lione.",
      href: routes.musettiLione.it,
      image: "/previews/musetti-it.png",
      alt: "Anteprima — il titolo dell'articolo, Come Musetti ha vinto il torneo 250 di Lione",
      cta: "Leggi l'articolo",
    },
  },
  {
    id: "surface-speed",
    year: 2026,
    category: "tennis",
    external: true,
    image: null,
    video: "/previews/surface.mp4",
    poster: "/previews/surface.png",
    en: {
      tag: "SURFACES",
      title: "Has tennis become all the same?",
      description:
        "An interactive look at how surfaces differ, and whether it is true that tournaments now all look alike.",
      href: "https://daniloderosa.github.io/tennis_surface_speed/",
      alt: "Preview — line chart, speed of the 3 different surfaces (grass, hard court, clay) during different years",
      cta: "Open the project",
    },
    it: {
      tag: "SUPERFICI",
      title: "Il tennis è diventato tutto uguale?",
      description:
        "Uno sguardo interattivo a come le superfici differiscono e se è vero che i tornei ora si assomigliano tutti.",
      href: "https://daniloderosa.github.io/tennis_surface_speed/",
      alt: "Anteprima — grafico a linee, velocità delle 3 diversi superfici (erba, cemento, terra) nel corso degli anni",
      cta: "Apri il progetto",
    },
  },
  {
    id: "top100",
    year: 2026,
    category: "tennis",
    external: true,
    image: null,
    video: "/previews/atp_top100.mp4",
    poster: "/previews/atp_top100.png",
    en: {
      tag: "RANKING",
      title: "The ATP top 100 numbers, every Monday",
      description:
        "An interactive page to compare the stats of the ATP top 100 (updated every Monday).",
      href: "https://daniloderosa.github.io/tennis_top100/",
      alt: "Interactive page with the stats of the top 100 players on the ATP men's tour",
      cta: "Open the project",
    },
    it: {
      tag: "CLASSIFICA",
      title: "I numeri dei top 100 ATP, ogni lunedì",
      description:
        "Una pagina interattiva per confrontare le statistiche dei top 100 ATP (aggiornata ogni lunedì).",
      href: "https://daniloderosa.github.io/tennis_top100/?lang=it",
      alt: "Pagina interattiva sulle statistiche dei top 100 giocatori del circuito maschile ATP",
      cta: "Apri il progetto",
    },
  },
];

/**
 * SFIDE: le partecipazioni a "Oh, plot!", la sfida mensile di Plot Twist
 * Dataviz Lab. Le pagine stanno nella repository plot_twist.
 *
 * Campi:
 *   id        chiave interna, non appare a schermo
 *   year      anno, serve al contatore in alto
 *   en / it   testi nella lingua:
 *             tag          tema del mese, in maiuscolo
 *             date         mese e anno, in maiuscolo
 *             title, description, href, alt, cta
 *             image        anteprima 16:10 in static/previews/, una per lingua
 *                          (la stessa, se il grafico ha una lingua sola)
 *
 * PER AGGIUNGERE UNA SFIDA: copia un blocco e mettilo IN CIMA (la piu recente
 * sta per prima), poi cambia i campi. Contatore e griglia si aggiornano da soli.
 */
export const challenges = [
  {
    id: "long-way",
    year: 2026,
    en: {
      tag: "DREAM DESTINATIONS",
      date: "SEPTEMBER 2026",
      title: "Long way to a good show",
      description:
        "Eight dream destinations, measured in kilometers from Turin and in (made-up) odds of catching a Kendrick Lamar show there.",
      href: "https://daniloderosa.github.io/plot_twist/september_26/?lang=en",
      image: "/previews/sfida-settembre.jpg",
      alt: "Preview — souvenir magnets of the destinations on stems of different heights, lined up along a yellow tape measure",
      cta: "Open the challenge",
    },
    it: {
      tag: "DESTINAZIONI DA SOGNO",
      date: "SETTEMBRE 2026",
      title: "Long way to a good show",
      description:
        "Otto destinazioni da sogno, misurate in chilometri da Torino e in probabilità (inventate) di vederci un concerto di Kendrick Lamar.",
      href: "https://daniloderosa.github.io/plot_twist/september_26/?lang=it",
      image: "/previews/sfida-settembre.jpg",
      alt: "Anteprima — calamite delle destinazioni su aste di altezza diversa, allineate lungo un metro giallo",
      cta: "Apri la sfida",
    },
  },
  {
    id: "dieci-minuti",
    year: 2026,
    en: {
      tag: "PEOPLE WATCHING",
      date: "AUGUST 2026",
      title: "Ten minutes sitting and watching",
      description:
        "I sat for ten minutes on a bench in the Giardini Cavour, in Turin, looking at dogs and measuring my heart rate.",
      href: "https://daniloderosa.github.io/plot_twist/august_26/?lang=en",
      image: "/previews/sfida-agosto-en.jpg",
      alt: "Preview — green heart rate trace on a black background, with photos of the dogs I spotted pinned to the minutes",
      cta: "Open the challenge",
    },
    it: {
      tag: "PEOPLE WATCHING",
      date: "AGOSTO 2026",
      title: "Dieci minuti fermo a osservare",
      description:
        "Mi sono seduto per dieci minuti su una panchina dei Giardini Cavour, a Torino, a guardare i cani e a misurare il mio battito cardiaco.",
      href: "https://daniloderosa.github.io/plot_twist/august_26/?lang=it",
      image: "/previews/sfida-agosto-it.jpg",
      alt: "Anteprima — tracciato verde del battito cardiaco su fondo nero, con le foto dei cani avvistati agganciate ai minuti",
      cta: "Apri la sfida",
    },
  },
  {
    id: "la-pausa",
    year: 2026,
    en: {
      tag: "THE BREAK",
      date: "JUNE 2026",
      title: "La Pausa",
      description:
        "A game: a day at the office, from 9 to 6. Try to take as many breaks as possible without getting seen by your boss.",
      href: "https://daniloderosa.github.io/plot_twist/june_26/?lang=en",
      image: "/previews/sfida-giugno-en.jpg",
      alt: "Preview — game screen: a stylized office with the boss, energy and stress bars, and buttons to work or take a break",
      cta: "Open the challenge",
    },
    it: {
      tag: "LA PAUSA",
      date: "GIUGNO 2026",
      title: "La Pausa",
      description:
        "Un gioco per simulare una giornata in ufficio, dalle 9 alle 18. Cerca di prendere più pause possibili senza farti beccare dal capo.",
      href: "https://daniloderosa.github.io/plot_twist/june_26/?lang=it",
      image: "/previews/sfida-giugno-it.jpg",
      alt: "Anteprima — schermata del gioco: un ufficio stilizzato con il capo, le barre di energia e stress e i pulsanti per lavorare o fare una pausa",
      cta: "Apri la sfida",
    },
  },
];

/* Sito degli organizzatori della sfida, uguale nelle due lingue */
export const challengesUrl = "https://www.plottwistdatavizlab.com";

/* Testi della pagina */
export const projectsPage = {
  en: {
    title: "Projects - Danilo De Rosa",
    description:
      "Essays and interactive graphics, mostly about tennis, but also on other topics.",
    heading: "Projects",
    lead: "Essays and interactive graphics, mostly about tennis, but also on other topics. The articles often include interactive visualizations and charts.",
    counter: "PROJECTS",
    challengesCounter: "CHALLENGES",
    projectsHeading: "Tennis",
    challenges: {
      heading: "Data visualization",
      quote: "One theme a month, with a visualization to invent.",
      text: "These are my entries for “Oh, plot!”, the monthly challenge by Plot Twist Dataviz Lab.",
      cta: "Discover Plot Twist Dataviz Lab",
      badge: "CHALLENGE",
    },
    categories: { tennis: "TENNIS", other: "OTHER" },
    pitch: {
      title: "Have a dataset worth a closer look?",
      text: "Collaborations and consulting on data visualization and sports performance analysis.",
      cta: "WRITE TO ME",
    },
  },
  it: {
    title: "Progetti - Danilo De Rosa",
    description:
      "Saggi e grafici interattivi costruiti a tema tennis (la maggior parte) oppure altre tematiche.",
    heading: "Progetti",
    lead: "Saggi e grafici interattivi costruiti a tema tennis (la maggior parte) oppure altre tematiche. Negli articoli sono spesso presenti visualizzazioni e grafici interattivi.",
    counter: "PROGETTI",
    challengesCounter: "SFIDE",
    projectsHeading: "Tennis",
    challenges: {
      heading: "Data visualization",
      quote: "Un tema al mese con una visualizzazione da inventare.",
      text: "Sono le mie partecipazioni a “Oh, plot!”, la sfida mensile di Plot Twist Dataviz Lab.",
      cta: "Scopri Plot Twist Dataviz Lab",
      badge: "SFIDA",
    },
    categories: { tennis: "TENNIS", other: "ALTRO" },
    pitch: {
      title: "Hai un dataset che merita uno sguardo?",
      text: "Collaborazioni e consulenze su visualizzazioni dati e analisi di performance sportiva.",
      cta: "SCRIVIMI",
    },
  },
};
