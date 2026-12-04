/**
 * /llms.txt — il CV in testo semplice per gli assistenti AI. Giulio Occhipinti.
 *
 * Nato il 2026-12-04 (formato: llmstxt.org). Serve allo stesso canale per cui
 * robots.txt ammette i fetch on-demand (ChatGPT-User, Claude-Web,
 * PerplexityBot) e blocca i crawler di training: quando qualcuno chiede a un
 * assistente «parlami di Giulio Occhipinti», l'assistente apre il sito, e qui
 * trova in una pagina sola chi è, le tre lenti del CV, i case study e i
 * contatti, invece di ricostruirli da pagine piene di animazioni.
 *
 * Generato in fase di build da cv.ts e cv.en.ts, non scritto a mano: un case
 * study nuovo entra da solo, e niente qui può dire una cosa che il CV non
 * dice. Le due lingue stanno nello stesso file, l'italiano prima: è la
 * lingua d'origine (AGENTS.md § "IT ↔ EN parity").
 */
import type { APIRoute } from "astro";
import { cvData, type Project } from "@cv-data";
import { cvDataEn } from "@cv-data-en";
import { LOCALES, lensPath, type Mode } from "../lib/cv-i18n";
import { SITE_URL } from "../lib/site-seo";

const MODES: Mode[] = ["creative", "tech", "human"];

const casi = (projects: readonly Project[], prefix: string) =>
  projects
    .filter((p) => p.slug)
    .map((p) => `- [${p.name}](${SITE_URL}${prefix}/work/${p.slug}/): ${p.description}`);

const lenti = (locale: "it" | "en") =>
  MODES.map(
    (m) =>
      `- [${LOCALES[locale].modeLabels[m]}](${SITE_URL}${lensPath(m, locale)}/): ${LOCALES[locale].modeDescriptions[m]}`,
  );

export const GET: APIRoute = () => {
  const { personal, social } = cvData;
  const contatti = social.map((s) => `- [${s.platform}](${s.url})`);

  const testo = [
    `# ${personal.name}`,
    "",
    `> ${personal.title}. ${personal.location}.`,
    "",
    personal.summary,
    "",
    "## CV",
    "",
    ...lenti("it"),
    `- [CV in PDF](${SITE_URL}/cv/Giulio_Occhipinti_CV.pdf)`,
    "",
    "## Case study",
    "",
    `- [Tutti i case study](${SITE_URL}/work/)`,
    ...casi(cvData.projects, ""),
    "",
    "## English",
    "",
    `> ${cvDataEn.personal.title}. ${cvDataEn.personal.location}.`,
    "",
    cvDataEn.personal.summary,
    "",
    ...lenti("en"),
    `- [CV as PDF](${SITE_URL}/cv/Giulio_Occhipinti_CV_EN.pdf)`,
    `- [All case studies](${SITE_URL}/en/work/)`,
    ...casi(cvDataEn.projects, "/en"),
    "",
    "## Contatti",
    "",
    ...contatti,
    "",
  ].join("\n");

  return new Response(testo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
