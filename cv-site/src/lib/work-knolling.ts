/**
 * Oggetto knolling di un case study — scelto per **slug**, non per mode.
 *
 * Prima la scelta passava da `primaryMode` con una mappa di 3 voci
 * (tech→laptop, creative→camera, human→plant), duplicata in tre file. Ma i
 * quattro case study sono tech, tech, creative, creative: laptop e camera
 * uscivano due volte ciascuno e `plant` non compariva mai, perché nessun
 * case study è `human`. Quattro schede, due immagini.
 *
 * Legare l'oggetto allo slug non serve solo a variare: ogni oggetto dice
 * qualcosa del progetto, che è il punto del knolling — sul tavolo ci sono le
 * cose vere, non un colore di categoria.
 *
 * `compass.webp` non è disponibile per un case study, per quanto calzi a
 * trip-runway: è già il viaggiatore che percorre la strada del processo in
 * work/[slug].astro. Usarlo anche come oggetto del progetto farebbe
 * collidere due metafore nella stessa pagina.
 */
export const WORK_KNOLL_ICON: Record<string, string> = {
  "digital-cv": "laptop.webp", // il lavoro digitale, il codice
  // Le serate si raccontano in foto, e una parte degli eventi arriva da
  // locandine fotografate: la macchina fotografica è l'uscita e la fonte.
  eventy: "camera.webp",
  // Il brand è cosmetica naturale e la direzione scelta si chiama Nature
  // Professional: la pianta è il prodotto e l'atmosfera insieme.
  bambagia: "plant.webp",
  // Una mossa scelta fra molte con risorse contate (budget, quota API): è
  // il gioco del motore, che classifica le mete invece di indovinarle.
  "looking-for-flights": "chess.webp",
  "trip-runway": "multitool.webp", // uno script personale diventato prodotto
  "product-discovery": "flashlight.webp", // illuminare problemi complessi
  "music-agency": "megaphone.webp", // palco, voce, filiera
};

/** Case study senza voce in mappa: non resta senza oggetto sul tavolo. */
export const WORK_KNOLL_FALLBACK = "laptop.webp";

/**
 * Rapporto larghezza/altezza **reale** di ogni file — ogni oggetto ha un crop
 * diverso e serve a riservare lo spazio giusto (CLS) prima che l'immagine
 * carichi. Misurati dagli header WebP, non a occhio: `flashlight` è largo più
 * del triplo della sua altezza, `megaphone` è quasi quadrato.
 */
export const WORK_KNOLL_RATIO: Record<string, string> = {
  "camera.webp": "327 / 221",
  "chess.webp": "177 / 274",
  "compass.webp": "208 / 341",
  "flashlight.webp": "1187 / 350",
  "laptop.webp": "524 / 476",
  "megaphone.webp": "389 / 393",
  "multitool.webp": "226 / 293",
  "plant.webp": "226 / 250",
};

export function workKnollIcon(slug?: string): string {
  return (slug && WORK_KNOLL_ICON[slug]) || WORK_KNOLL_FALLBACK;
}

export function workKnollRatio(iconFile: string): string {
  return WORK_KNOLL_RATIO[iconFile] ?? WORK_KNOLL_RATIO[WORK_KNOLL_FALLBACK];
}

/**
 * L'oggetto della testata dell'indice — la bussola. Non contraddice la nota
 * qui sopra: quel divieto vale DENTRO un case study, dove la bussola è già il
 * viaggiatore lungo la strada del processo, e due metafore nella stessa pagina
 * si annullano. L'indice non ha nessuna strada, e lì la bussola dice la cosa
 * giusta — orientarsi fra quattro progetti prima di sceglierne uno. Che sia lo
 * stesso oggetto che si ritrova un clic dopo, in cammino, è il legame fra le
 * due pagine: l'oggetto accompagna dentro invece di ripetersi.
 * Scelta di Giulio, 2026-09-04.
 */
export const WORK_INDEX_ICON = "compass.webp";

/**
 * Le due dimensioni reali del file, per gli attributi width/height dell'img:
 * riservano il posto prima che l'immagine carichi, altrimenti il testo accanto
 * salta quando arriva. Derivate dallo stesso rapporto di WORK_KNOLL_RATIO, così
 * non esiste un secondo posto dove i numeri possano divergere.
 */
export function workKnollSize(iconFile: string): { width: number; height: number } {
  const [width, height] = workKnollRatio(iconFile)
    .split("/")
    .map((n) => Number(n.trim()));
  return { width, height };
}
