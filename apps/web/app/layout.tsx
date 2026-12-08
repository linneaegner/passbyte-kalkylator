import type { Metadata } from "next"
import type React from "react"
import { Inter } from "next/font/google"
import { HtmlLangSync } from "@/components/html-lang-sync"
import { LanguageProvider } from "@/lib/language-context"
import { cn } from "@/lib/utils"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv" suppressHydrationWarning>
      <body className={cn(inter.className, "min-h-screen bg-background text-foreground antialiased")}>
        <LanguageProvider>
          <HtmlLangSync />
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}

const siteUrl = new URL("https://passbyte-kalkylator.vercel.app")

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Passbyte-kalkylator – jämför lön vid passbyte enligt Handelsavtalet",
    template: "%s | Passbyte",
  },
  description:
    "Gratis kalkylator för butik, lager och e-handel: jämför brutto- och nettolön vid passbyte med OB, röda dagar och timlön enligt Handels kollektivavtal.",
  applicationName: "Passbyte",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: "/",
    siteName: "Passbyte",
    title: "Passbyte-kalkylator – jämför lön vid passbyte enligt Handelsavtalet",
    description:
      "Jämför om passbytet lönar sig med OB och lön enligt Handelsavtalet för butik, lager och e-handel.",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
}
