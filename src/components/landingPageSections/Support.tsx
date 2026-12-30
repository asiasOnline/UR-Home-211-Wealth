import Link from "next/link"
import CtaButton from "@/components/CtaButton"
import RichText from "@/components/sanity/RichText"
import SanityImage from "@/components/sanity/SanityImage"
import type { SupportData } from "@/sanity/pageTypes"

const Support = ({ data }: { data: SupportData }) => {
    return (
        <section className="my-16 px-6 md:px-40">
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
                        <h2 className="type-h2">{data.heading}</h2>
                        <RichText value={data.body} className="type-subheader flex flex-col gap-4" />
                    </div>
                    {!!data.ways?.length && (
                        <ul className="flex flex-col gap-6">
                            {data.ways.map(({ _key, heading, description }) => (
                                <li key={_key}>
                                    <h3 className="type-body-lg-bold mb-1 text-brand-primary-green-700">{heading}</h3>
                                    <p className="type-body">{description}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                    <RichText value={data.footer} className="type-body-bold flex flex-col gap-4" />
                    <div className="flex flex-col lg:items-start gap-4">
                        <CtaButton cta={data.cta} size="xl" className="w-full lg:w-auto" />
                        {data.link?.label && data.link.href && (
                            <Link href={data.link.href} className="type-body text-brand-primary-green-700 underline underline-offset-4 hover:no-underline">
                                {data.link.label}
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Support
