<script>
  import InnerPage from './InnerPage.svelte';
  import ProjectCard from './ProjectCard.svelte';
  import { projects, challenges, challengesUrl, projectsPage } from '$lib/data/projects.js';
  import { path } from '$lib/data/routes.js';

  /**
   * Pagina "Progetti": elenco dei progetti e, sotto, le sfide di data
   * visualization.
   * Testi e progetti stanno in src/lib/data/projects.js.
   *
   * @type {{ lang: 'en' | 'it' }}
   */
  let { lang } = $props();

  const t = $derived(projectsPage[lang]);

  // Arco degli anni ("2025" oppure "2025 — 2026"), calcolato da progetti e sfide.
  const years = [...projects, ...challenges].map((p) => p.year);
  const first = Math.min(...years);
  const lastYear = Math.max(...years);
  const span = first === lastYear ? `${first}` : `${first} — ${lastYear}`;
</script>

<InnerPage {lang} page="projects" title={t.title} description={t.description}>
  <div class="intro">
    <div>
      <h1 class="display">{t.heading}</h1>
      <p class="lead">{t.lead}</p>
    </div>
    <p class="counter">
      <span><strong>{projects.length}</strong> {t.counter} · <strong>{challenges.length}</strong> {t.challengesCounter}</span>
      <span>{span}</span>
    </p>
  </div>

  <section class="section" aria-labelledby="projects-heading">
    <h2 class="section-title" id="projects-heading">{t.projectsHeading}</h2>
    <div class="grid">
      {#each projects as project (project.id)}
        <ProjectCard
          item={project[lang]}
          year={project.year}
          badge={t.categories[project.category === 'tennis' ? 'tennis' : 'other']}
          primary={project.category === 'tennis'}
          image={project[lang].image ?? project.image}
          video={project.video}
          poster={project.poster}
          external={project.external}
        />
      {/each}
    </div>
  </section>

  <!-- Sfide: la prima cella della griglia spiega di cosa si tratta, poi una
       scheda per sfida. -->
  <section class="section" aria-labelledby="challenges-heading">
    <h2 class="section-title" id="challenges-heading">{t.challenges.heading}</h2>
    <div class="grid">
      <div class="about">
        <p class="about-quote">{t.challenges.quote}</p>
        <p class="about-text">{t.challenges.text}</p>
        <a class="about-link" href={challengesUrl} target="_blank" rel="external noopener">
          {t.challenges.cta} <span aria-hidden="true">↗</span>
        </a>
      </div>
      {#each challenges as challenge (challenge.id)}
        <ProjectCard
          item={challenge[lang]}
          year={challenge[lang].date}
          badge={t.challenges.badge}
          image={challenge[lang].image}
          challenge
          external
        />
      {/each}
    </div>
  </section>

  <aside class="pitch">
    <div>
      <p class="pitch-title">{t.pitch.title}</p>
      <p class="pitch-text">{t.pitch.text}</p>
    </div>
    <a class="button pitch-button" href={path('contact', lang)}>{t.pitch.cta} <span aria-hidden="true">→</span></a>
  </aside>
</InnerPage>

<style>
  .intro {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--space-5) var(--space-7);
  }

  .counter {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    margin: 0;
    font-family: var(--font-mono);
    font-size: var(--type-label-s);
    letter-spacing: var(--tracking-label);
    color: var(--fg-2);
  }

  .counter strong {
    color: var(--acc);
  }

  /* Sezioni della pagina: filetto in alto, titolo, griglia di schede */
  .section {
    margin-top: var(--space-7);
  }

  .section-title {
    margin: 0;
    padding-top: var(--space-4);
    border-top: var(--border);
    font-family: var(--font-display);
    font-weight: var(--weight-black);
    font-size: var(--type-box);
    line-height: var(--type-box-line);
    letter-spacing: var(--tracking-tight);
    color: var(--fg);
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-7) var(--space-6);
    margin-top: var(--space-5);
  }

  /* Presentazione delle sfide */
  .about-quote {
    margin: 0;
    font-family: var(--font-text);
    font-style: italic;
    font-size: var(--type-quote-m);
    line-height: var(--type-quote-line-m);
    color: var(--fg);
    text-wrap: pretty;
  }

  .about-text {
    margin: var(--space-3) 0 0;
    font-family: var(--font-text);
    font-size: var(--type-small);
    line-height: var(--type-small-line);
    color: var(--fg-2);
    text-wrap: pretty;
  }

  .about-link {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    min-height: var(--tap-min);
    margin-top: var(--space-1);
    font-family: var(--font-display);
    font-weight: var(--weight-bold);
    font-size: var(--type-cta);
    color: var(--acc);
    text-decoration: none;
  }

  .about-link:hover,
  .about-link:focus-visible {
    text-decoration: underline;
    text-underline-offset: var(--underline-offset);
  }

  .pitch {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-5) var(--space-7);
    margin-top: var(--space-7);
    padding: var(--space-5);
    border: var(--line-thin) dashed var(--rule-2);
  }

  .pitch-button {
    flex: none;
  }

  .pitch-title {
    margin: 0;
    font-family: var(--font-display);
    font-weight: var(--weight-black);
    font-size: var(--type-box);
    line-height: var(--type-box-line);
    color: var(--fg);
  }

  .pitch-text {
    margin: var(--space-1) 0 0;
    font-family: var(--font-text);
    font-size: var(--type-small);
    line-height: var(--type-small-line);
    color: var(--fg-2);
  }

  @media (min-width: 700px) {
    .counter {
      text-align: right;
    }

    .grid {
      grid-template-columns: repeat(2, 1fr);
    }

    /* Con due colonne la presentazione sta su una riga sua, sopra le schede */
    .about {
      grid-column: 1 / -1;
    }

    .about-quote {
      font-size: var(--type-quote);
      line-height: var(--type-quote-line);
    }

    .section + .section,
    .section + .pitch {
      margin-top: var(--space-8);
    }

    .pitch {
      padding: var(--space-6);
    }
  }

  /* Tre anteprime per riga, nella stessa larghezza di Chi sono e Contatti. */
  @media (min-width: 1024px) {
    .grid {
      grid-template-columns: repeat(3, 1fr);
    }

    .about {
      grid-column: auto;
    }
  }
</style>
