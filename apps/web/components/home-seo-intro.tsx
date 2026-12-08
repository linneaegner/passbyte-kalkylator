"use client"

import { AGREEMENT_YEAR } from "@passbyte/handels"
import { useLanguage } from "@/lib/language-context"

export function HomeSeoIntro() {
  const { t } = useLanguage()
  const year = AGREEMENT_YEAR

  return (
    <section
      aria-label={t("seo.intro.aria")}
      className="mb-5 md:mb-6 rounded-xl border border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground leading-relaxed"
    >
      <p className="text-foreground font-medium mb-1.5">{t("seo.intro.title")}</p>
      <p>{t("seo.intro.p1", { year })}</p>
      <p className="mt-2">{t("seo.intro.p2")}</p>
    </section>
  )
}