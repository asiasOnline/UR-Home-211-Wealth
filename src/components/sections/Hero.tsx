import CtaButton from "@/components/CtaButton"
import Callout from "@/components/Callout"
import ImageGrid from "@/components/ImageGrid"
import RichText from "@/components/sanity/RichText"
import type { HeroData } from "@/sanity/pageTypes"

const Hero = ({ data }: { data: HeroData }) => {
    return (
        <section id="hero" className="py-6 px-8 mt-10 overflow-x-clip flex flex-col lg:flex-row gap-10 items-center justify-center">
            <ImageGrid images={data.images ?? []} />
            <div className="max-w-lg flex flex-col gap-6">
                <h1 className="text-display-mobile font-heading font-bold leading-[120%]">{data.heading}</h1>
                <RichText value={data.subheading} className="text-subheader-mobile" />
                <div className="flex flex-col gap-3">
                    <CtaButton cta={data.primaryCta} variant="secondary" size="xl" />
                    <CtaButton cta={data.secondaryCta} variant="outline" size="xl" />
                </div>
                <Callout data={data.callout} />
            </div>        
        </section>
    )
}

export default Hero
