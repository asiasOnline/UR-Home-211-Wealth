import PathwayCards from "@/components/PathwayCard"
import type { DoTodayData } from "@/sanity/pageTypes"

const DoToday = ({ data }: { data: DoTodayData }) => {
  return (
    <section className="bg-brand-primary-green-100 mt-24 px-6 md:px-20 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
            <h2 className="type-h2">{data.heading}</h2>
            <PathwayCards pathways={data.pathways ?? []} />
        </div>
    </section>
  )
}

export default DoToday
