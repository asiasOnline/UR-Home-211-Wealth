import CtaButton from "@/components/CtaButton"
import RichText from "@/components/sanity/RichText"
import SanityImage from "@/components/sanity/SanityImage"
import type { AboutHeroData } from "@/sanity/pageTypes"

const Hero = ({ data }: { data: AboutHeroData }) => {
    return (
        <section id="hero" className="w-full py-6 px-8 lg:px-20 mt-10 overflow-x-clip flex flex-col xl:flex-row gap-10 items-center justify-center">
            <div className="max-w-2xl flex flex-col gap-6">
                <h1 className="text-display-mobile md:text-display font-heading font-bold leading-[120%]">{data.heading}</h1>
                <RichText value={data.subheading} className="text-subheader-mobile md:text-subheader" />
                <div className="w-full flex flex-col md:flex-row gap-3">
                    <CtaButton className="w-full md:w-auto md:min-w-40" cta={data.primaryCta} variant="secondary" size="xl" />
                    <CtaButton className="w-full md:w-auto md:min-w-40" cta={data.secondaryCta} variant="outline" size="xl" />
                </div>
            </div>
            {data.image?.asset && (
                <div className="w-full max-w-160">
                    <SanityImage
                        image={data.image}
                        className="rounded-2xl w-full h-auto"
                        width={640}
                        loading="eager"
                        fetchPriority="high"
                    />
                </div>
            )}
        </section>
    )
}

export default Hero
