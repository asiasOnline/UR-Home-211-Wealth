import type { Metadata } from "next"
import Hero from "@/components/pageSections/services/Hero"
import { sanityFetch } from "@/sanity/client"
import { SERVICE_PAGE_QUERY } from "@/sanity/queries"

export const metadata: Metadata = { title: "Services" }

export default async function ServicePage() {
  const page = await sanityFetch({ query: SERVICE_PAGE_QUERY, tags: ["servicePage"] })

  return (
    <main>
      {page?.hero && <Hero data={page.hero} />}
    </main>
  )
}
