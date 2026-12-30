import CtaButton from "@/components/CtaButton"
import QualificationCards from "@/components/QualificationCard"
import RectContainer from "@/components/graphics/RectContainer"
import RichText from "@/components/sanity/RichText"
import type { QualificationsData } from "@/sanity/pageTypes"
import { GoCheckCircle } from "react-icons/go"

const Qualifications = ({ data }: { data: QualificationsData }) => {
    return (
        <section className="xl:py-20">
            <div className="flex flex-col justify-center place-items-center lg:flex-row gap-8 xl:gap-24 px-6 md:px-40 xl:px-60">
                <div className="relative isolate px-6 py-8 text-white bg-brand-primary-green-700 rounded-xl">
                        <h2 className="text-h2 font-semibold">{data.checklistHeading}</h2>
                        <ul className="flex flex-col gap-4 my-8">
                            {data.checklist?.map((item, i) => (
                                <li key={i} className="flex gap-2">
                                    <GoCheckCircle className="w-6 h-6 shrink-0" />
                                    <p>{item}</p>
                                </li>
                            ))}
                        </ul>
                        <CtaButton cta={data.checklistCta} variant="outline" className="text-brand-neutral-white border-brand-neutral-white w-full xl:w-80" size="xl" />
                    </div>  
                <div >
                    <h2 className="text-h2 font-bold pb-4">{data.heading}</h2>
                    {!!data.steps?.length && (
                        <ol className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-6 my-8">
                            {data.steps.map(({ _key, heading, description }, i) => (
                                <li key={_key} className="col-span-2 grid grid-cols-subgrid items-start">
                                    <span className="type-h1 text-brand-primary-green-600">{i + 1}</span>
                                    <div className="min-w-0">
                                        <h3 className="type-body-lg-bold mb-1">{heading}</h3>
                                        <p className="type-body">{description}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    )}
                    <RichText className="mb-8" value={data.footer} />
                    <CtaButton
                        cta={data.footerCta}
                        className="w-full xl:w-80"
                        variant="secondary"
                        size="xl"
                    />
                </div>
            </div>
        </section>
    )
}

export default Qualifications
