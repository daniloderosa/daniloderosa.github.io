/**
 * PAGINA "CHI SONO" (/about/ e /it/chi-sono/).
 */

export const aboutPage = {
  // Foto verticale 4:5. null = riquadro a righe con l'etichetta.
  photo: "/profilo.jpg",

  en: {
    title: "About — Danilo De Rosa",
    description:
      "Who I am, how I work and what kind of collaborations I am interested in.",
    heading: "About",
    quote:
      "I work with data and play tennis (very badly): this is where I put the two together.",
    paragraphs: [
      "I have been working in data visualization for more than five years: I like building interactive web projects with animations and transitions.",
      "The pages I build are often in D3 and Svelte, but I adapt to whatever frameworks and languages are required. Full disclosure: I use AI to support my code and to catch errors and bugs that slip past me.",
      "Outside of work (and tennis), I like to potter around the kitchen (Middle Eastern or Asian cooking, if I can), and I listen to far too much music: at least once a week I rewatch a Dire Straits live show :)",
    ],
    photoAlt: "Photo of Danilo De Rosa",
    photoPlaceholder: "[ vertical photo ]",
    blocks: [
      {
        label: "How I work",
        items: [
          "The story before the data, always",
          "Let's think through the charts together",
          '"Data doesn\'t lie" is a lie (quote: Sheldon Studio).',
        ],
      },
      {
        label: "Tools",
        items: [
          "D3 and Svelte for the interactive graphics",
          "Figma for page design",
          "Claude Code to support my code",
        ],
      },
      {
        label: "Collaborations",
        items: [
          "Articles and data stories, interactive or static",
          "Consulting on data visualization",
          "Talks, training and workshops",
        ],
      },
    ],
    toWork: "See the projects",
    toContact: "Write to me",
  },

  it: {
    title: "Chi sono — Danilo De Rosa",
    description:
      "Chi sono, come lavoro e che tipo di collaborazioni mi interessano.",
    heading: "Chi sono",
    quote:
      "Lavoro con i dati e gioco (molto male) a tennis: qui metto insieme le due cose.",
    paragraphs: [
      "Lavoro da più di cinque anni nel mondo della data visualization: mi piace costruire progetti web interattivi con animazioni e transizioni.",
      "Le pagine che sviluppo sono spesso in D3 e Svelte, ma mi adatto ai framework e ai linguaggi richiesti. Full disclosure: utilizzo l'AI a supporto del mio codice e per trovare errori e bug che mi sfuggono.",
      "Al di fuori del contesto lavorativo (e di quello tennistico), mi diletto ai fornelli (se posso con della cucina medio-orientale o asiatica), e ascolto decisamente troppa musica: almeno una volta a settimana mi riguardo un live dei Dire Straits :)",
    ],
    photoAlt: "Foto di Danilo De Rosa",
    photoPlaceholder: "[ foto verticale ]",
    blocks: [
      {
        label: "Come lavoro",
        items: [
          "La storia prima dei dati, sempre",
          "Ragioniamo insieme sui grafici",
          "'I dati non mentono' è una bugia (cit. Sheldon Studio).",
        ],
      },
      {
        label: "Strumenti",
        items: [
          "D3 e Svelte per i grafici interattivi",
          "Figma per il disegno delle pagine",
          "Claude Code a supporto del mio codice",
        ],
      },
      {
        label: "Collaborazioni",
        items: [
          "Articoli e data story, interattive o statiche",
          "Consulenze su data visualization",
          "Interventi, formazione e workshop",
        ],
      },
    ],
    toWork: "Vedi i progetti",
    toContact: "Scrivimi",
  },
};
