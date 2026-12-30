import CtaButton from "@/components/CtaButton"
import RichText from "@/components/sanity/RichText"
import type { ReferralPartnersData } from "@/sanity/pageTypes"

const ReferralPartners = ({ data }: { data: ReferralPartnersData }) => {
    return (
        <section className="bg-brand-primary-green-100 my-16 py-16 px-6 md:px-40">
            <div className="mx-auto flex max-w-7xl flex-col gap-8">
                <div className="flex max-w-3xl flex-col gap-4">
                    <h2 className="type-h2">{data.heading}</h2>
                    <RichText value={data.body} className="type-body flex flex-col gap-4" />
                </div>
                {!!data.items?.length && (
                    <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6 lg:gap-y-8">
                        {data.items.map(({ _key, heading, description }) => (
                            <li key={_key}>
                                <h3 className="type-body-lg-bold mb-1">{heading}</h3>
                                <p className="type-body">{description}</p>
                            </li>
                        ))}
                    </ul>
                )}
                <div className="flex flex-col items-center lg:items-start gap-4">
                    <CtaButton cta={data.cta} variant="default" size="xl" className="w-full lg:w-auto" />
                    {data.pdf?.label && data.pdf.url && (
                        <a
                            href={data.pdf.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="type-body-bold text-brand-primary-green-700 underline underline-offset-4 hover:no-underline"
                        >
                            {data.pdf.label} (PDF)
                        </a>
                    )}
                </div>
            </div>
        </section>
    )
}

export default ReferralPartners
