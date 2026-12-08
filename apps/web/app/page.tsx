import { HomePageClient } from "@/components/home-page-client"
import { HomeSeoIntro } from "@/components/home-seo-intro"

export default function HomePage() {
  return <HomePageClient intro={<HomeSeoIntro />} />
}