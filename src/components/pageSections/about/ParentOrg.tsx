import Image from "next/image"
import logo from "@/assets/logos/211-Wealth-primary-color-logo-svg.svg"
import CtaButton from "@/components/CtaButton"
import RichText from "@/components/sanity/RichText"
import type { ParentOrgData } from "@/sanity/pageTypes"

const ParentOrg = ({ data }: { data: ParentOrgData }) => {
    return (
        <section className="bg-brand-primary-green-100 px-6 lg:px-20 py-12 lg:py-16">
            <div className="mx-auto flex max-w-7xl flex-col lg:flex-row lg:items-center gap-10 lg:gap-12 xl:gap-20">
                {/* On top on small screens, on the left from lg up */}
                <div className="flex w-full max-w-160 mx-auto items-center justify-center rounded-2xl bg-brand-neutral-white p-6 lg:w-2/5 lg:shrink-0">
                    <Image src={logo} alt="211 Wealth logo" className="w-full max-w-60 lg:max-w-100 h-auto" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-8">
                    <div className="flex flex-col gap-4">
                        {/* Styled as an h1, but the page's one <h1> is in the hero */}
                        <h2 className="type-h2">{data.heading}</h2>
                        <RichText value={data.body} className="type-body flex flex-col gap-4" />
                    </div>
                    {!!data.items?.length && (
                        <ul className="flex flex-col gap-6">
                            {data.items.map(({ _key, heading, description }) => (
                                <li key={_key}>
                                    {/* Matches the step numbers in the home page's Qualifications section */}
                                    <h3 className="type-h3 mb-1 text-brand-primary-green-600">{heading}</h3>
                                    <p className="type-body">{description}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                    <CtaButton cta={data.cta} size="xl" className="w-full lg:w-auto lg:self-start" />
                </div>
            </div>
        </section>
    )
}

export default ParentOrg
