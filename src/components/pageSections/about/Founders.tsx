import RichText from "@/components/sanity/RichText"
import SanityImage from "@/components/sanity/SanityImage"
import type { FoundersData } from "@/sanity/pageTypes"

const Founders = ({ data }: { data: FoundersData }) => {
    return (
        // The id is the target of the hero's "Meet Our Founders" button (/about#founders)
        <section id="founders" className="bg-brand-primary-green-100 px-6 lg:px-20 py-12 lg:py-16">
            <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:gap-12">
                <div className="flex max-w-2xl flex-col gap-4">
                    {/* Styled as an h1, but the page's one <h1> is in the hero */}
                    <h2 className="type-h1">{data.heading}</h2>
                    <RichText value={data.body} className="type-body flex flex-col gap-4" />
                </div>
                {/* Stacked with the photo beside the text on small screens; a row with the photo on top from lg up */}
                {!!data.people?.length && (
                    <ul className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {data.people.map(({ _key, name, title, bio, image }) => (
                            <li key={_key} className="flex items-start gap-4 sm:gap-6 lg:flex-col">
                                <SanityImage
                                    image={image}
                                    aspectRatio={1}
                                    width={320}
                                    sizes="(min-width: 1024px) 25vw, 160px"
                                    className="w-28 sm:w-40 lg:w-full h-auto shrink-0 rounded-2xl"
                                />
                                <div className="min-w-0">
                                    <h3 className="type-h3">{name}</h3>
                                    {title && <p className="type-body-sm-bold mt-1 text-brand-primary-green-700">{title}</p>}
                                    {bio && <p className="type-body mt-3">{bio}</p>}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    )
}

export default Founders
