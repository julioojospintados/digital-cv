/**
 * gen-og-work.mjs
 * Autore: Giulio Occhipinti.
 *
 * Rigenera le anteprime Open Graph dei case study, una per progetto e per
 * lingua: cv-site/public/og/work/<slug>.<it|en>.jpg (1200×630).
 *
 * ── Perché esistono (2026-12-04) ──────────────────────────────────────────
 * Fino a questa data ogni pagina del sito usava og-cover.jpg, la fotografia
 * della home. Un case study incollato su LinkedIn o in una mail a un
 * recruiter mostrava quindi la stessa immagine di tutti gli altri, e il link
 * a Eventy non si distingueva dal link alla home. Sono le pagine che si
 * mandano di più a chi valuta il lavoro: la loro anteprima deve dire di
 * quale lavoro si parla.
 *
 * ── Come le fa ──────────────────────────────────────────────────────────
 * Fotografa la testata VERA di ogni case study, non un disegno a parte: così
 * nome, descrittore, ruolo e tag non possono divergere dalla pagina. Prima di
 * scattare toglie ciò che in un'anteprima non serve — i comandi della barra
 * (indietro, lingua), il bottone del prodotto vivo, il resto della pagina —
 * e centra la testata in verticale. Il logo GO resta: è la firma.
 *
 * JPEG a qualità 82 per la stessa ragione di gen-og-image.mjs: WhatsApp
 * scarta le anteprime sopra i ~300KB senza dire perché.
 *
 * I case study li legge dall'indice costruito (/work/ e /en/work/), non da
 * una lista scritta qui: un progetto nuovo entra da solo.
 * `src/data/cv-og.test.ts` fallisce se un case study di cv.ts non ha i due
 * file, quindi un progetto nuovo senza anteprima non passa i test.
 *
 * Uso:
 *   1. Servire il sito (npm run dev --prefix cv-site, oppure la build)
 *   2. node scripts/gen-og-work.mjs [URL]   (default: http://localhost:4321)
 */

import { chromium } from "playwright";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import { mkdirSync, statSync } from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(__dirname, "../cv-site/public/og/work");
const BASE = (process.argv[2] ?? "http://localhost:4321").replace(/\/+$/, "");
const MAX_KB = 300;

const PULIZIA = `
  #cursor-core, #cursor-lamp, .skip-link,
  .work-nav__right,
  .work-main > :not(.work-hero),
  .work-hero .work-ds-link { display: none !important; }
  .work-hero { border-bottom: 0 !important; padding-bottom: 0 !important; }
  .work-main {
    min-height: calc(630px - 6rem);
    display: flex; flex-direction: column; justify-content: center;
    padding-top: 0 !important; padding-bottom: 0 !important;
  }
`;

mkdirSync(OUT_DIR, { recursive: true });
const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
    : {},
);
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
// Il cursore-lampada illumina la scena da dove sta il puntatore: fuori
// dall'inquadratura prima ancora che la pagina carichi.
await page.mouse.move(1300, 700);

let errori = 0;
for (const lang of ["it", "en"]) {
  const indice = lang === "it" ? "/work/" : "/en/work/";
  await page.goto(BASE + indice, { waitUntil: "networkidle" });
  const percorsi = await page.$$eval("a.work-index-card", (as) =>
    as.map((a) => new URL(a.href).pathname),
  );
  if (percorsi.length === 0) {
    console.error(`❌ Nessuna card in ${indice}: il sito è servito su ${BASE}?`);
    process.exit(1);
  }
  for (const percorso of percorsi) {
    const slug = percorso.split("/").filter(Boolean).pop();
    const out = resolve(OUT_DIR, `${slug}.${lang}.jpg`);
    await page.goto(BASE + percorso, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: PULIZIA });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    await page.screenshot({ path: out, type: "jpeg", quality: 82 });
    const kb = Math.round(statSync(out).size / 1024);
    const ok = kb <= MAX_KB;
    if (!ok) errori++;
    console.log(`${ok ? "✅" : "❌"} ${slug}.${lang}.jpg ${kb}KB`);
  }
}
await browser.close();

if (errori) {
  console.error(`❌ ${errori} anteprime sopra i ${MAX_KB}KB: abbassa la qualità e rigenera.`);
  process.exit(1);
}
