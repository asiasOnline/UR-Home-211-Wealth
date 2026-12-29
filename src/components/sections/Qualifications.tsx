import CtaButton from "@/components/CtaButton"
import QualificationCards from "@/components/QualificationCards"
import RectContainer from "@/components/graphics/RectContainer"
import RichText from "@/components/sanity/RichText"
import type { QualificationsData } from "@/sanity/pageTypes"
import { GoCheckCircle } from "react-icons/go"

const Qualifications = ({ data }: { data: QualificationsData }) => {
    return (
        <section>
            <div className="flex flex-col lg:flex-row gap-8 px-4">
                <div>
                    <div className="relative isolate px-6 py-8 text-white bg-brand-primary-green-700 rounded-xl">
                        <h3 className="text-h2 font-semibold">{data.checklistHeading}</h3>
                        <ul className="flex flex-col gap-4">
                            {data.checklist?.map((item, i) => (
                                <li key={i} className="flex gap-2">
                                    <GoCheckCircle className="w-6 h-6" />
                                    <p>{item}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <CtaButton cta={data.checklistCta} variant="outline" size="xl" />
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-center pb-4">{data.heading}</h2>
                    <RichText value={data.footer} />
                    <CtaButton
                        cta={data.footerCta}
                        className="w-full"
                        variant="secondary"
                        size="lg"
                    />
                </div>
            </div>
        </section>
    )
}

export default Qualifications
