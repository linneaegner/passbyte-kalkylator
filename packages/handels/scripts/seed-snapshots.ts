import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { normalizeAgreementText } from "./handels-source-utils.js"

const __dirname = dirname(fileURLToPath(import.meta.url))
const SNAPSHOTS_DIR = join(__dirname, "..", "snapshots")

/** Bootstrap snapshots when server-side fetch is blocked. Re-run after a successful `check:sources:update`. */
const SEED_CONTENT: Record<string, string> = {
  "avtal-butik-lager-e-handel": `
Så höjs lönen för dig inom butik, lager och e-handel
Från och med 1 april 2026 får du 5,75 kronor mer i timmen
Från och med 1 april 2025 fick du 6,31 kronor mer i timmen
Från och med 1 april 2026 får du 925 kronor mer i månaden (5,32 kronor mer i timmen)
Från och med 1 april 2025 fick du 1 000 kronor mer i månaden (5,75 kronor mer i timmen)
löneökningen 12,06 kronor/timme och för lageranställda 11,07 kronor/timme
Ob-ersättning ges ut som ett procentuellt påslag
`,
  "roda-dagar": `
2026:
Fredag 25 december: Juldagen
Lördag 26 december: Annandag jul
2027:
Fredag 1 januari: Nyårsdagen
Onsdag 6 januari: Trettondedag jul
Fredag 26 mars: Långfredagen
Söndag 28 mars: Påskdagen
Måndag 29 mars: Annandag påsk
Lördag 1 maj: Första maj
Torsdag 6 maj: Kristi himmelsfärdsdag
Söndag 6 juni: Sveriges nationaldag
Lördag 26 juni: Midsommardagen
Lördag 6 november: Alla helgons dag, Halloween
Lördag 25 december: Juldagen
Söndag 26 december: Annandag jul
2026:
Torsdag 24 december: Julafton
Torsdag 31 december: Nyårsafton
2027:
Lördag 27 mars: Påskafton
Fredag 25 juni: Midsommarafton
Fredag 24 december: Julafton
Fredag 31 december: Nyårsafton
påskafton ingen speciell dag, utan räknas som en vanlig lördag
julafton, nyårsafton och midsommarafton så innebär det att du har 100% ob-ersättning hela dagen
`,
  "ob-tillagg": `
Ob-tillägg i butik
Måndag-fredag 18.15-20.00 50 %
Måndag–fredag efter 20.00 70 %
Lördagar efter 12.00 100 %
Söndagar och helgdagar 100 %
Ob-tillägg för lager
Måndag 00.00–06.00 70 %
Måndag–fredag 06.00–07.00 40 %
Måndag–fredag 18.00–23.00 40 %
Måndag–fredag 23.00–06.00 70 %
Lördag 00.00–06.00 70 %
Lördag 06.00–23.00 40 %
Lördag 23.00–24.00 70 %
Söndag och helgdag 100 %
`,
  "laegstaloener-faq": `
Vilka lägstalöner gäller i min bransch?
När det finns kollektivavtal på din arbetsplats så bestäms det ofta vilka lägstalöner, eller minimilöner, som gäller.
Minimilönen är den absolut lägsta lön din chef får lov att erbjuda dig.
Nedan kan du välja ditt kollektivavtal för att se vilka lägstalöner som gäller på ditt jobb.
`,
}

mkdirSync(SNAPSHOTS_DIR, { recursive: true })

for (const [id, content] of Object.entries(SEED_CONTENT)) {
  const normalized = normalizeAgreementText(content)
  writeFileSync(join(SNAPSHOTS_DIR, `${id}.txt`), normalized, "utf8")
  console.log(`Seeded snapshot: ${id}`)
}
