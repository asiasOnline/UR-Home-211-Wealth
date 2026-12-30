import CtaButton from "@/components/CtaButton"
import ServiceCards from "@/components/ServiceCard"
import RichText from "@/components/sanity/RichText"
import type { HowWeHelpData } from "@/sanity/pageTypes"

const HowWeHelp = ({ data }: { data: HowWeHelpData }) => {
    return (
        <section className="max-w-360 flex flex-col justify-center my-24 lg:my-40 mx-6 md:mx-20 2xl:mx-auto">
            <div className="max-w-3xl">
                <h2 className="text-h2-mobile md:text-h2 font-bold pb-4">{data.heading}</h2>
                <RichText className="text-subheader-mobile md:text-subheader" value={data.intro} />
            </div>
            <ServiceCards services={data.services ?? []} />
            <div className="max-w-xl place-center md:max-w-full flex flex-col md:flex-row md:items-center gap-10">
                <RichText value={data.footer} />
                <div>
                    <CtaButton cta={data.cta} variant="outline" size="xl" />
                </div>
            </div>
        </section>
    )
}

export default HowWeHelp
