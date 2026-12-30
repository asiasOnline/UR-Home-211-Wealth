import StatList from "@/components/StatList"
import RichText from "@/components/sanity/RichText"
import type { StatsData } from "@/sanity/pageTypes"

const Stats = ({ data }: { data: StatsData }) => {
    return (
        <section className="bg-brand-primary-green-700 text-brand-neutral-white px-6 lg:px-20 mt-16 py-12 lg:py-16">
            <div className="max-w-lg lg:max-w-7xl mx-auto flex flex-col gap-12 lg:gap-16">
                <div className="max-w-lg flex flex-col gap-4">
                    <h2 className="text-3xl font-bold">{data.heading}</h2>
                    <RichText value={data.body} />
                </div>
                <div>
                    <StatList stats={data.items ?? []} />
                </div>
                <RichText value={data.sources} className="max-w-120 lg:max-w-full type-body-xs flex flex-col gap-1 wrap-break-word" />
            </div>
        </section>
    )
}

export default Stats
