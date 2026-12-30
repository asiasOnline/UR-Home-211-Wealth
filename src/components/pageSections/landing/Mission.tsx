import CtaButton from "@/components/CtaButton"
import RichText from "@/components/sanity/RichText"
import SanityImage from "@/components/sanity/SanityImage"
import type { MissionData } from "@/sanity/pageTypes"

const Mission = ({ data }: { data: MissionData }) => {
    return (
        <section className="my-16 px-6 md:px-40">
            <div className="mx-auto flex max-w-7xl flex-col lg:flex-row lg:items-center gap-10 lg:gap-12 xl:gap-20">
                {/* First in the markup so it sits on top on small screens; moves to the right from lg up */}
                <div className="w-full lg:order-last lg:w-2/5 lg:shrink-0">
                    <SanityImage
                        image={data.image}
                        className="rounded-2xl w-full h-auto max-w-160 mx-auto"
                        width={640}
                    />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-8">
                    <div className="flex flex-col gap-4">
                        <h2 className="type-h2">{data.heading}</h2>
                        <RichText value={data.body} className="type-body flex flex-col gap-4" />
                    </div>
                    {!!data.values?.length && (
                        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6 lg:gap-y-8">
                            {data.values.map(({ _key, heading, description }) => (
                                <li key={_key}>
                                    <h3 className="type-body-lg-bold mb-1">{heading}</h3>
                                    <p className="type-body">{description}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                    <CtaButton cta={data.cta} variant="outline" size="xl" className="w-full lg:w-auto lg:self-start" />
                </div>
            </div>
        </section>
    )
}

export default Mission
