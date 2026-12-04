/**
 * Anteprima e dati strutturati di un case study — Giulio Occhipinti.
 *
 * Un modulo solo per le due pagine (work/[slug] e en/work/[slug] sono ancora
 * due file, AGENTS.md § "IT ↔ EN parity"): così quello che la pagina dice ai
 * motori e ai social non può divergere fra le lingue, anche se le pagine sì.
 *
 * Tutto viene dai dati di cv.ts / cv.en.ts e dagli indirizzi del sito: niente
 * scritto a mano qui, niente recensioni, valutazioni o numeri che il CV non
 * contiene (.claude/strumenti-plugin.md § seo-schema).
 */
import type { Project } from "@cv-data";
import { SITE_URL, PERSON_ID } from "./site-seo";

type Locale = "it" | "en";

/** Percorso dell'anteprima Open Graph, generata da scripts/gen-og-work.mjs. */
export function caseStudyOgImage(slug: string, locale: Locale): string {
  return `/og/work/${slug}.${locale}.jpg`;
}

/**
 * CreativeWork del progetto e BreadcrumbList della pagina.
 *
 * Perché CreativeWork e non SoftwareApplication: non tutti i case study sono
 * software (Music Agency è tour management, Product Discovery è ricerca), e
 * un tipo sbagliato è peggio di uno generico. `author` punta alla Person
 * dichiarata da Layout.astro con lo stesso @id: è lo stesso Giulio, non un
 * secondo autore.
 */
export function caseStudyStructuredData(
  project: Project,
  locale: Locale,
  backToWorkLabel: string,
): Record<string, unknown>[] {
  const prefix = locale === "en" ? "/en" : "";
  const home = `${SITE_URL}${prefix}/`;
  const index = `${SITE_URL}${prefix}/work/`;
  const url = `${index}${project.slug}/`;

  const work: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: project.name,
    description: project.description,
    url,
    inLanguage: locale,
    image: `${SITE_URL}${caseStudyOgImage(project.slug!, locale)}`,
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
  };
  if (project.role) work.abstract = project.role;
  if (project.tags?.length) work.keywords = project.tags.join(", ");
  if (project.date) work.dateCreated = project.date;
  if (project.live?.url) work.sameAs = project.live.url;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Giulio Occhipinti", item: home },
      { "@type": "ListItem", position: 2, name: backToWorkLabel, item: index },
      { "@type": "ListItem", position: 3, name: project.name, item: url },
    ],
  };

  return [work, breadcrumb];
}
