import CtaButton from "@/components/CtaButton"
import RichText from "@/components/sanity/RichText"
import SanityImage from "@/components/sanity/SanityImage"
import type { ServiceHeroData } from "@/sanity/pageTypes"

const Hero = ({ data }: { data: ServiceHeroData }) => {
    return (
        <section id="hero" className="w-full py-6 px-8 lg:px-20 mt-10 overflow-x-clip flex flex-col xl:flex-row gap-10 items-center justify-center">
            <div className="max-w-2xl flex flex-col gap-6">
                <h1 className="text-display-mobile md:text-display font-heading font-bold leading-[120%]">{data.heading}</h1>
                <RichText value={data.subheading} className="text-subheader-mobile md:text-subheader" />
                <CtaButton className="w-full md:w-auto md:min-w-40 md:self-start" cta={data.secondaryCta} variant="outline" size="xl" />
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
