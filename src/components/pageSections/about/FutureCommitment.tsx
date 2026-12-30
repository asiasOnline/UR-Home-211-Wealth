import CtaButton from "@/components/CtaButton"
import RichText from "@/components/sanity/RichText"
import type { FutureCommitmentData } from "@/sanity/pageTypes"

const FutureCommitment = ({ data }: { data: FutureCommitmentData }) => {
    const { future, commitment } = data
    const steps = [
        { label: "Now", step: future?.now },
        { label: "Next", step: future?.next },
        { label: "Later", step: future?.later },
    ].filter(({ step }) => step?.heading || step?.description)

    return (
        <section className="my-16 px-6 lg:px-20">
            {/* Stacked on small screens, side by side from lg up */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 lg:items-center gap-12 xl:gap-20">
                {future && (
                    <div>
                        <h2 className="type-h2">{future.heading}</h2>
                        {/* Matches the "What to Expect" list on the home page, with labels in place of numbers */}
                        {!!steps.length && (
                            <ol className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-6 mt-8">
                                {steps.map(({ label, step }) => (
                                    <li key={label} className="col-span-2 grid grid-cols-subgrid items-start">
                                        <span className="type-h3 text-brand-primary-green-600">{label}</span>
                                        <div className="min-w-0">
                                            <h3 className="type-body-lg-bold mb-1">{step?.heading}</h3>
                                            <p className="type-body">{step?.description}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        )}
                    </div>
                )}
                {commitment && (
                    <div className="flex flex-col gap-8 rounded-xl bg-brand-primary-green-700 px-6 py-8 text-brand-neutral-white lg:p-10">
                        <div className="flex flex-col gap-4">
                            <h2 className="type-h2">{commitment.heading}</h2>
                            <RichText value={commitment.description} className="type-body flex flex-col gap-4" />
                        </div>
                        {!!commitment.items?.length && (
                            <ul className="flex flex-col gap-6">
                                {commitment.items.map(({ _key, heading, description }) => (
                                    <li key={_key}>
                                        <h3 className="type-body-lg-bold mb-1">{heading}</h3>
                                        <p className="type-body">{description}</p>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <CtaButton cta={commitment.cta} variant="outline" size="xl" className="text-brand-neutral-white border-brand-neutral-white w-full lg:w-auto lg:self-start" />
                    </div>
                )}
            </div>
        </section>
    )
}

export default FutureCommitment
