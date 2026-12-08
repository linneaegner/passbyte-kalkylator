import { AGREEMENT_YEAR } from "@passbyte/handels"

/** Crawlable Swedish copy for search engines and users without JS. */
export function HomeSeoIntro() {
  return (
    <section
      aria-label="Om Passbyte-kalkylatorn"
      className="mb-5 md:mb-6 rounded-xl border border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground leading-relaxed"
    >
      <p className="text-foreground font-medium mb-1.5">Passbyte-kalkylator enligt Handelsavtalet</p>
      <p>
        Jämför brutto- och nettolön när du byter pass inom butik, lager eller e-handel. Kalkylatorn
        räknar med OB-tillägg, röda dagar och storhelgsaftnar enligt kollektivavtalet för butik,
        lager och e-handel (Handels / Svensk Handel), med avtalsår {AGREEMENT_YEAR}.
      </p>
      <p className="mt-2">
        Två pass med samma antal timmar kan betala olika beroende på dag och tid — här ser du om
        bytet är värt det innan du tackar ja.
      </p>
    </section>
  )
}