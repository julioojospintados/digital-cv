import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { cvData } from "./cv.js";
import { cvDataEn } from "./cv.en.js";

// Le figure dei case study (campo `media`, componente WorkFigure.astro).
// Nate il 2026-12-04. Tre cose che a occhio non si vedono finché non si apre
// la pagina giusta nella lingua giusta: una figura legata a uno step che non
// esiste non compare e basta, una schermata che manca è un'immagine rotta, e
// una lingua con una figura in meno rompe la parità IT/EN.

const PUBLIC = fileURLToPath(new URL("../../cv-site/public", import.meta.url));

const casi = (data: typeof cvData) => data.projects.filter((p) => p.slug);

describe("figure dei case study", () => {
  it("ogni figura sta in uno step che esiste", () => {
    for (const data of [cvData, cvDataEn]) {
      for (const p of casi(data)) {
        for (const m of p.media ?? []) {
          expect(m.step, `${p.slug}: step ${m.step}`).toBeGreaterThanOrEqual(0);
          expect(m.step, `${p.slug}: step ${m.step}`).toBeLessThan(p.process?.length ?? 0);
        }
      }
    }
  });

  it("IT ed EN hanno le stesse figure, negli stessi step, con gli stessi numeri", () => {
    const forma = (data: typeof cvData) =>
      casi(data).map((p) => ({
        slug: p.slug,
        media: (p.media ?? []).map((m) =>
          m.kind === "bars"
            ? {
                step: m.step,
                kind: m.kind,
                max: m.max,
                rows: m.rows.map((r) => [r.from ?? 0, r.value]),
                soglia: m.threshold?.value ?? null,
              }
            : m.kind === "flow"
              ? { step: m.step, kind: m.kind, nodi: m.nodes.length }
              : m.kind === "video"
                ? { step: m.step, kind: m.kind, w: m.width, h: m.height }
                : { step: m.step, kind: m.kind },
        ),
      }));
    expect(forma(cvDataEn)).toEqual(forma(cvData));
  });

  it("ogni schermata esiste, nella sua lingua", () => {
    for (const [data, lingua] of [
      [cvData, "it"],
      [cvDataEn, "en"],
    ] as const) {
      for (const p of casi(data)) {
        for (const m of p.media ?? []) {
          if (m.kind !== "phone" && m.kind !== "screen") continue;
          expect(m.src, `${p.slug}: ${m.src}`).toMatch(new RegExp(`\\.${lingua}\\.webp$`));
          expect(existsSync(PUBLIC + m.src), `${p.slug}: manca ${m.src}`).toBe(true);
          if (m.phoneSrc) {
            expect(m.phoneSrc).toMatch(new RegExp(`\\.${lingua}\\.webp$`));
            expect(existsSync(PUBLIC + m.phoneSrc), `${p.slug}: manca ${m.phoneSrc}`).toBe(true);
            expect(m.phoneWidth && m.phoneHeight, `${p.slug}: misure del ritaglio`).toBeTruthy();
          }
          expect(m.alt.length, `${p.slug}: alt vuoto`).toBeGreaterThan(20);
        }
      }
    }
  });

  it("ogni video e la sua schermata ferma esistono, nella loro lingua", () => {
    for (const [data, lingua] of [
      [cvData, "it"],
      [cvDataEn, "en"],
    ] as const) {
      for (const p of casi(data)) {
        for (const m of p.media ?? []) {
          if (m.kind !== "video") continue;
          expect(m.src).toMatch(new RegExp(`\\.${lingua}\\.mp4$`));
          expect(m.poster).toMatch(new RegExp(`\\.${lingua}\\.webp$`));
          expect(existsSync(PUBLIC + m.src), `${p.slug}: manca ${m.src}`).toBe(true);
          expect(existsSync(PUBLIC + m.poster), `${p.slug}: manca ${m.poster}`).toBe(true);
          expect(m.alt.length, `${p.slug}: descrizione vuota`).toBeGreaterThan(20);
        }
      }
    }
  });

  it("nessuna barra esce dalla scala", () => {
    for (const p of casi(cvData)) {
      for (const m of p.media ?? []) {
        if (m.kind !== "bars") continue;
        for (const r of m.rows) {
          expect(r.value, `${p.slug}: ${r.label}`).toBeLessThanOrEqual(m.max);
          expect(r.from ?? 0, `${p.slug}: ${r.label}`).toBeLessThanOrEqual(r.value);
        }
      }
    }
  });
});
