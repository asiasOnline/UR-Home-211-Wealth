import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import RichText from "@/components/sanity/RichText"
import type { DoTodayData } from "@/sanity/pageTypes"

type Pathway = NonNullable<DoTodayData["pathways"]>[number]

const PathwayCards = ({ pathways }: { pathways: Pathway[] }) => {
  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-6 mt-12">
        {pathways.map(({ _key, title, description, link }) => (
            <Card className="mx-auto w-full max-w-80 lg:h-56 md:w-[75vw] md:max-w-none lg:mx-0 lg:w-auto lg:min-w-0 lg:flex-1 gap-4 text-left [--card-spacing:--spacing(6)]" key={_key}>
            <CardHeader>
                <h3 className="type-h3">{title}</h3>
            </CardHeader>
            <CardContent>
                <RichText value={description} className="type-body text-brand-neutral-black" />
            </CardContent>
            {link?.label && link.href && (
                // mt-auto lines the links up along the bottom when descriptions differ in length
                <CardFooter className="mt-auto border-t-0 bg-transparent pt-0">
                    <Link href={link.href} className="type-body text-brand-primary-green-700 underline underline-offset-4 hover:no-underline">
                        {link.label}
                    </Link>
                </CardFooter>
            )}
        </Card>
        ))}
    </div>
  )
}

export default PathwayCards
