import RichText from "@/components/sanity/RichText"
import SanityImage from "@/components/sanity/SanityImage"
import type { WorkWithData } from "@/sanity/pageTypes"

const WorkWith = ({ data }: { data: WorkWithData }) => {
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
                <div className="flex min-w-0 flex-1 flex-col gap-8">
                    <div className="flex flex-col gap-4">
                        {/* Styled as an h1, but the page's one <h1> is in the hero */}
                        <h2 className="type-h1">{data.heading}</h2>
                        <RichText value={data.body} className="type-body flex flex-col gap-4" />
                    </div>
                    {/* Matches the list in the Parent Org section */}
                    {!!data.items?.length && (
                        <ul className="flex flex-col gap-6">
                            {data.items.map(({ _key, heading, description }) => (
                                <li key={_key}>
                                    <p className="text-body-lg-bold mb-1 text-brand-primary-green-600">{heading}</p>
                                    <p className="type-body">{description}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    )
}

export default WorkWith
