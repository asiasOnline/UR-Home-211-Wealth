import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Founders from "@/components/pageSections/about/Founders"
import FutureCommitment from "@/components/pageSections/about/FutureCommitment"
import Hero from "@/components/pageSections/about/Hero"
import HowWeStarted from "@/components/pageSections/about/HowWeStarted"
import MissionVision from "@/components/pageSections/about/MissionVision"
import ParentOrg from "@/components/pageSections/about/ParentOrg"
import Values from "@/components/pageSections/about/Values"
import WorkWith from "@/components/pageSections/about/WorkWith"
import DoToday from "@/components/pageSections/landing/DoToday"
import { sanityFetch } from "@/sanity/client"
import { ABOUT_PAGE_QUERY } from "@/sanity/queries"
import { HOME_PAGE_QUERY } from "@/sanity/queries"

export const metadata: Metadata = { title: "About" }

export default async function AboutPage() {
  const page = await sanityFetch({ query: ABOUT_PAGE_QUERY, tags: ["aboutPage"] })
  const heroPage = await sanityFetch({ query: HOME_PAGE_QUERY, tags: ["homePage"] })
  if (!heroPage) notFound()
  
  return (
    <main>
      {page?.hero && <Hero data={page.hero} />}
      {page?.missionVision && <MissionVision data={page.missionVision} />}
      {page?.howWeStarted && <HowWeStarted data={page.howWeStarted} />}
      {page?.parentOrg && <ParentOrg data={page.parentOrg} />}
      {page?.values && <Values data={page.values} />}
      {page?.workWith && <WorkWith data={page.workWith} />}
      {page?.founders && <Founders data={page.founders} />}
      {page?.futureCommitment && <FutureCommitment data={page.futureCommitment} />}
      {heroPage.doToday && <DoToday data={heroPage.doToday} />}
    </main>
  )
}
