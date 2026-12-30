import RichText from "@/components/sanity/RichText"
import type { ValuesData } from "@/sanity/pageTypes"

const Values = ({ data }: { data: ValuesData }) => {
    return (
        <section className="my-16 px-6 lg:px-20">
            <div className="mx-auto flex max-w-7xl flex-col gap-8">
                <div className="flex max-w-2xl flex-col gap-4">
                    {/* Styled as an h1, but the page's one <h1> is in the hero */}
                    <h2 className="type-h1">{data.heading}</h2>
                    <RichText value={data.body} className="type-body flex flex-col gap-4" />
                </div>
                {/* Matches the values list in the home page's Mission section */}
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
            </div>
        </section>
    )
}

export default Values
