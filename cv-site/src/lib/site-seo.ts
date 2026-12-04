/**
 * Indirizzo del sito e identità della persona nei dati strutturati —
 * Giulio Occhipinti.
 *
 * In un modulo a sé perché li leggono Layout.astro (la Person su ogni pagina),
 * lib/work-seo.ts (l'autore dei case study) e l'endpoint di /llms.txt: un
 * dominio scritto in tre posti è un dominio che un giorno diverge.
 */
export const SITE_URL = "https://giulio-occhipinti.com";

/** @id della Person: chi la cita come autore punta qui invece di ripeterla. */
export const PERSON_ID = `${SITE_URL}/#giulio`;
