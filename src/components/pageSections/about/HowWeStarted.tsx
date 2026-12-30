import RichText from "@/components/sanity/RichText"
import SanityImage from "@/components/sanity/SanityImage"
import type { HowWeStartedData } from "@/sanity/pageTypes"

const HowWeStarted = ({ data }: { data: HowWeStartedData }) => {
    return (
        <section className="my-16 px-6 lg:px-20">
            <div className="mx-auto flex max-w-7xl flex-col lg:flex-row lg:items-center gap-10 lg:gap-12 xl:gap-20">
                {/* On top on small screens, on the left from lg up */}
                {data.image?.asset && (
                    <div className="w-full lg:w-2/5 lg:shrink-0">
                        <SanityImage
                            image={data.image}
                            className="rounded-2xl w-full h-auto max-w-160 mx-auto"
                            width={640}
                        />
                    </div>
                )}
                <div className="flex min-w-0 flex-1 flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        {/* Styled as an h1, but the page's one <h1> is in the hero */}
                        <h2 className="type-h1">{data.heading}</h2>
                        <RichText value={data.subheading} className="type-subheader flex flex-col gap-4" />
                    </div>
                    <RichText value={data.body} className="type-body flex flex-col gap-4" />
                    {data.callout?.quote && (
                        <figure className="flex flex-col gap-3 p-6 rounded-xl bg-brand-primary-green-100">
                            <blockquote className="type-body-lg-bold text-brand-primary-green-700">
                                <p>&ldquo;{data.callout.quote}&rdquo;</p>
                            </blockquote>
                            {!!data.callout.context?.length && (
                                <figcaption>
                                    <RichText value={data.callout.context} className="type-body flex flex-col gap-2" />
                                </figcaption>
                            )}
                        </figure>
                    )}
                </div>
            </div>
        </section>
    )
}

export default HowWeStarted
