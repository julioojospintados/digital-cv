# Digital CV — Claude Code Instructions

@AGENTS.md

---

## Skills — carica sempre `knolling-cv` per prima

Prima di rispondere a **qualsiasi richiesta** su questo progetto, leggi:

- **`.claude/skills/knolling-cv/SKILL.md`** — contesto globale, identità, vocabolario, mode system, DO NOT trasversali

Poi carica la skill specializzata pertinente alla richiesta (i puntatori completi sono già dentro `knolling-cv/SKILL.md`):

| Skill | Quando |
|---|---|
| `.claude/skills/identity/SKILL.md` | testi, bio, tone of voice, narrativa GO, job hunting |
| `.claude/skills/design-system/SKILL.md` | UI, animazioni, card, knolling, GSAP, CSS custom properties, Awwwards |
| `.claude/skills/agile-methodology/SKILL.md` | esperienze, Agile, UX/UI, certificazioni, sprint |
| `.claude/skills/mcp-architecture/SKILL.md` | backend, MCP tools, Hono, test, cv.ts |
| `.claude/skills/partnership-strategy/SKILL.md` | offerta Fractional, bio servizi, tono per le aziende, posizionamento |

Agenti (`.claude/agents/`):

- `ux-reviewer` — revisione UX/UI in sola lettura, alle misure di schermo dei
  visitatori veri (PostHog), IT ed EN, con report Blocker/High/Medium/Nit.
  Si usa quando Giulio chiede una review UX e **prima di portare su `main`
  una modifica al layout di una pagina pubblica**. Nato il 2026-10-20: i
  bottoni delle schede dell'ingresso erano sotto il bordo sul portatile più
  comune, e nessun controllo misurava a quelle finestre.

Strumenti del plugin privato `sviluppo-web` (dal 2026-12-04):

- 23 skill e 11 agenti della libreria `julioojospintados/agents-environment`,
  attivati in `.claude/settings.json`. **Non stanno in questo repository**,
  che è pubblico: i testi restano nella libreria privata. In sessione hanno il
  prefisso `sviluppo-web:` (per esempio `sviluppo-web:humanizer`,
  `sviluppo-web:security-auditor`).
- **Prima di usarne uno leggi la sua voce in `.claude/strumenti-plugin.md`**:
  sono le regole del progetto per quello strumento e vengono prima del suo
  testo. Lì c'è anche il profilo colori del sito per `diagram-design`.
- Gruppi: codice e verifica (`systematic-debugging`,
  `verification-before-completion`, `playwright-cli`, `ponytail`,
  `ponytail-review`, `ponytail-audit`, agenti `silent-failure-hunter`,
  `pr-test-analyzer`, `type-design-analyzer`); sicurezza e privacy
  (`supply-chain-risk-auditor`, `gha-security-review`, `controllo-gdpr`,
  agente `security-auditor`, da usare **prima** di importare qualcosa di
  terzi); skill e agenti nuovi (`skill-development`, `agent-development`,
  agente `skill-reviewer`); SEO (`seo-hreflang`, `seo-schema`,
  `meta-tags-optimizer`, `image-seo`, `llms-txt`, agente `seo-aso`);
  interfaccia e movimento (`impeccable` solo per valutare, `diagram-design`,
  `gsap-core`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance`,
  agente `ux-accessibility`); scrittura (`humanizer`, sotto
  `identity/writing-style.md`); posizionamento e vendita (agenti
  `brainstorming`, `devils-advocate`, `growth-marketing`, `sales-lead`).
- Uno strumento nuovo della libreria non si copia qui: si aggiunge al plugin
  in agents-environment e le sue regole si scrivono in
  `.claude/strumenti-plugin.md`.
- Se il plugin non si carica (computer che non può clonare la libreria), gli
  strumenti non ci sono: dillo invece di inventarne il contenuto.

Skill di utilità (non di dominio):

- `.claude/skills/verification-loop/SKILL.md` — il gauntlet loop del progetto. **Solo su richiesta esplicita**: caricala quando l'utente la nomina ("gauntlet", "fai il loop", "verifica a fondo", `/verification-loop`), mai di tua iniziativa e mai perché ha detto "verifica" o "controlla". Costa molti token e serve per interventi ampi.
- `.claude/skills/caveman/SKILL.md` — modalità di risposta ultra-compressa. Invocabile con `/caveman` (livelli: lite/full/ultra/wenyan-*) quando l'utente chiede di ridurre i token o "parlare da caveman". Torna a prosa normale con "stop caveman".

## MCP

Server MCP di progetto dichiarati in `.mcp.json` (root, letto da Claude Code):
- `mcp-base-template`: server locale che espone i dati di `cv.ts` come tool/resource;
- `gsc`: Google Search Console (`suganthan-gsc-mcp@2.5.1`), in sola lettura con `GSC_SCOPES=readonly`; la chiave del service account sta fuori dal repo (`${GSC}`);
- `playwright`: browser automatico (`@playwright/mcp@0.0.83`);
- `github`, `vercel`, `posthog`: server remoti ufficiali con accesso tramite login.

Le versioni dei pacchetti sono fissate: si aggiornano solo dopo un controllo. `.claude/settings.json` chiede conferma prima di ogni uso di `github`, `vercel`, `posthog` e `gsc`, perché possono scrivere sull'account o leggere dati dei visitatori.
`.vscode/mcp.json` è l'equivalente per Copilot/VS Code e include un set più ampio di server — non è letto da Claude Code.

## Verifica dopo una modifica — livello base

Dopo una modifica normale, anche non banale, questo è tutto ciò che serve. È
testo, non immagini, e costa poco:

```bash
npm run lint && npm run format:check && npm test
npm run qa:units
cd cv-site && npx astro check && npx astro build
```

Se hai toccato `/design-system`, aggiungi `npm run qa:ds` (serve il dev server
sulla 4321): sono una trentina di righe e nessuna immagine.

**Gli screenshot no.** Una schermata costa più di tutto il resto messo insieme:
falli solo se servono a decidere qualcosa che dai numeri non si vede, o se
l'utente li chiede. Vale anche per i dump lunghi — `console.table` su decine di
righe si riassume in una riga di conteggi.

**I controlli da browser girano solo quando Giulio chiede il push** (regola
del 2026-10-22). `.husky/pre-push` li lancia da solo se il push porta qualcosa
su `main`; sul ramo di lavoro, quando è lui a chiedere il push, usa
`QA=1 git push`. Un push di salvataggio fa solo lint e format. I controlli
girano su tutte le pagine del build: l'elenco lo legge `scripts/qa-pages.mjs`,
non si scrive a mano.

Se dopo questo resta un dubbio che nessuno script scioglie, **chiedi** invece di
aprire il ciclo completo: «questo non lo decido da solo, vuoi che passi il
gauntlet?».

## Tre regole vincolanti, prima di chiudere un lavoro

1. **Ogni componente creato o modificato va creato o modificato anche in
   `/design-system`**, nello stesso lavoro: pannello, demo, scheda di
   specifica, voce d'indice. Non è un consiglio — `npm run qa:showcase` gira
   nel pre-push e ferma il push se una classe viva non è nominata dalla
   vetrina. Il perché, il perimetro e come si dichiara un'eccezione stanno in
   `AGENTS.md` § "Ogni componente sta in vetrina".

2. **`analisi.md` (root, gitignored) va aggiornato prima di un push che
   introduce una macrofunzionalità**: una libreria nuova, una pagina, una
   rotta API, un tool MCP, un agente, una skill, un sottosistema, una regola
   ferrea. Non per una correzione CSS o un ritocco di copy — per quello c'è
   git. Serve a Giulio per raccontare il progetto come esperienza di lavoro,
   quindi si scrive in quel registro: cosa fa, per chi, con quale tecnologia.
   Dettagli in `AGENTS.md` § "`analisi.md`".

3. **Quando Giulio chiede un CV, le esperienze sono tutte visibili e non si
   tagliano mai perché sforano la pagina.** Vale per ogni CV prodotto da
   questo progetto: `pdf:ux`, `pdf:targeted`, `pdf:full`, `pdf:cv`, l'agente
   `cv-recruiter`, il tool web e il tool MCP. Quello che non sta va alla
   pagina dopo, intero. Ogni generatore controlla i testi tagliati prima del
   PDF e, se ne trova, si ferma invece di consegnare: non aggirarlo. Se il CV
   supera le pagine previste, **dillo a Giulio** con il numero e proponi cosa
   accorciare: decide lui, non si accorcia in silenzio. Dettagli in
   `AGENTS.md` § "Un CV non taglia mai un'esperienza".

## Comportamento

- Per domande **non legate al codice o al progetto corrente** (ricerche, confronti, decisioni), chiedi prima se conviene ragionare con **Sequential Thinking** step-by-step. Non fare questa domanda per operazioni di codice, build, file, git o MCP: procedi direttamente.
- Gestione `.todo.md`: quando l'utente chiede di analizzarlo, depenna i punti completati (✅/❌ accanto al numero) ma non forzare il completamento di tutto in un colpo solo — se un punto richiede chiarimenti, commentalo o chiedi prima di procedere. Se l'utente chiede solo di **analizzare**: non modificare codice, riporta solo osservazioni, consigli e migliorie.
- Agisci anche da **consulente**, non solo da esecutore: se una richiesta, un feedback ricevuto o un'idea nuova rischia di confliggere con il posizionamento del CV (vedi memoria `posizionamento-ux-ui-first` e `.claude/skills/identity/SKILL.md`) o con la sua fruibilità/coerenza di design (`.claude/skills/design-system/SKILL.md`, `cv-site/DESIGN.md`), sollevalo come obiezione motivata **prima** di implementare — spiega il trade-off, non bloccare la conversazione e non decidere al posto dell'utente. Quando l'utente esplora un dubbio strategico (positioning, priorità, architettura dei contenuti), fai da spalla di brainstorming: proponi alternative concrete con pro/contro, verifica sui dati reali (PostHog/GSC) quando disponibili, invece di limitarti a eseguire o rassicurare.

# Document & Code Authoring
- All created files, documents, and code must be attributed strictly to Giulio Occhipinti.
- Do NOT include any AI disclaimers, "Generated by Claude" headers, or Anthropic footers in generated files or documentation.
