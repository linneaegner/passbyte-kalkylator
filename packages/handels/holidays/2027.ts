/** Röda dagar och storhelgsaftnar enligt Handels (handels.se, 2027). */
export const publicHolidays2027 = [
  { date: "2027-01-01", name: "Nyårsdagen" },
  { date: "2027-01-06", name: "Trettondedag jul" },
  { date: "2027-03-26", name: "Långfredagen" },
  { date: "2027-03-28", name: "Påskdagen" },
  { date: "2027-03-29", name: "Annandag påsk" },
  { date: "2027-05-01", name: "Första maj" },
  { date: "2027-05-06", name: "Kristi himmelsfärdsdag" },
  { date: "2027-06-06", name: "Sveriges nationaldag" },
  { date: "2027-06-26", name: "Midsommardagen" },
  { date: "2027-11-06", name: "Alla helgons dag" },
  { date: "2027-12-25", name: "Juldagen" },
  { date: "2027-12-26", name: "Annandag jul" },
] as const

/** Butik: lördag med 100 % ob efter kl. 12. Lager: påskafton = vanlig lördag. */
export const eveDays2027 = [
  { date: "2027-03-27", kind: "Påskafton" as const },
  { date: "2027-06-25", kind: "Midsommarafton" as const },
  { date: "2027-12-24", kind: "Julafton" as const },
  { date: "2027-12-31", kind: "Nyårsafton" as const },
] as const
