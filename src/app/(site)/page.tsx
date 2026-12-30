import { notFound } from "next/navigation"
import Hero from "@/components/landingPageSections/Hero"
import Mission from "@/components/landingPageSections/Mission"
import Stats from "@/components/landingPageSections/Stats"
import HowWeHelp from "@/components/landingPageSections/HowWeHelp"
import Qualifications from "@/components/landingPageSections/Qualifications"
import DoToday from "@/components/landingPageSections/DoToday"
import Support from "@/components/landingPageSections/Support"
import ReferralPartners from "@/components/landingPageSections/ReferralPartners"
import SocialFeed from "@/components/SocialFeed"
import { sanityFetch } from "@/sanity/client"
import { HOME_PAGE_QUERY } from "@/sanity/queries"

export default async function HomePage() {
  const page = await sanityFetch({ query: HOME_PAGE_QUERY, tags: ["homePage"] })
  if (!page) notFound()

  return (
    <main>
      {page.hero && <Hero data={page.hero} />}
      {page.stats && <Stats data={page.stats} />}
      {page.howWeHelp && <HowWeHelp data={page.howWeHelp} />}
      {page.qualifications && <Qualifications data={page.qualifications} />}
      {page.doToday && <DoToday data={page.doToday} />}
      {page.mission && <Mission data={page.mission} />}
      {page.support && <Support data={page.support} />}
      {page.referralPartners && <ReferralPartners data={page.referralPartners} />}
      {page.socialFeed && <SocialFeed data={page.socialFeed} />}
    </main>
  )
}
