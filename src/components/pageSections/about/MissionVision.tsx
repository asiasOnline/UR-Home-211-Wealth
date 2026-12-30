import RichText from "@/components/sanity/RichText"
import type { MissionVisionData } from "@/sanity/pageTypes"

const MissionVision = ({ data }: { data: MissionVisionData }) => {
    return (
        <section className="bg-brand-primary-green-700 text-brand-neutral-white px-6 lg:px-20 mt-16 py-12 lg:py-16">
            {/* Stacked on small screens, side by side from lg up */}
            <div className="max-w-lg lg:max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
                {data.mission && (
                    <div className="flex flex-col gap-4">
                        <h2 className="type-h2">{data.mission.heading}</h2>
                        <RichText value={data.mission.description} className="type-body flex flex-col gap-4" />
                    </div>
                )}
                {data.vision && (
                    <div className="flex flex-col gap-4">
                        <h2 className="type-h2">{data.vision.heading}</h2>
                        <RichText value={data.vision.description} className="type-body flex flex-col gap-4" />
                    </div>
                )}
            </div>
        </section>
    )
}

export default MissionVision
