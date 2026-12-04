import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { cvData } from "./cv.js";
import { cvDataEn } from "./cv.en.js";

// Le anteprime Open Graph dei case study (scripts/gen-og-work.mjs, nate il
// 2026-12-04). Una che manca non dà errori da nessuna parte: il link
// condiviso su LinkedIn mostra un'immagine rotta, o nessuna, e lo si scopre
// solo quando qualcuno lo incolla. Un progetto nuovo con uno slug non passa
// finché non ha le sue due anteprime.

const OG = fileURLToPath(new URL("../../cv-site/public/og/work", import.meta.url));

describe("anteprime dei case study", () => {
  for (const [lang, data] of [
    ["it", cvData],
    ["en", cvDataEn],
  ] as const) {
    it(`ogni case study ha la sua anteprima ${lang}`, () => {
      for (const p of data.projects.filter((x) => x.slug)) {
        const file = `${p.slug}.${lang}.jpg`;
        expect(
          existsSync(`${OG}/${file}`),
          `manca og/work/${file}: node scripts/gen-og-work.mjs`,
        ).toBe(true);
      }
    });
  }
});
