import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
    CardDescription
} from "@/components/ui/card"
import RichText from "@/components/sanity/RichText"
import SanityImage from "@/components/sanity/SanityImage"
import type { HowWeHelpData } from "@/sanity/pageTypes"

type Service = NonNullable<HowWeHelpData["services"]>[number]

const ServiceCards = ({ services }: { services: Service[] }) => {
  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-6 my-12">
        {services.map(({ _key, label, title, image, description }) => (
            <Card className="mx-auto w-full max-w-80 md:w-[75vw] md:max-w-none lg:mx-0 lg:w-auto lg:min-w-0 lg:flex-1 gap-4 rounded-none bg-transparent ring-0 [--card-spacing:--spacing(6)]" key={_key}>
            {/* Direct child of Card, which drops its top padding when an image comes first */}
            <SanityImage
                image={image}
                aspectRatio={16 / 9}
                width={320}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 75vw, 320px"
                className="w-full h-auto aspect-video object-cover rounded-2xl"
            />
            <CardHeader className="px-0">
                {label && <p className="type-body-sm-bold text-brand-primary-green-700">{label}</p>}
                <CardTitle className="text-h3 md:text-2xl">{title}</CardTitle>
            </CardHeader>
            <CardContent className="px-0">
                <CardDescription>
                    <RichText value={description} className="type-body text-brand-neutral-black" />
                </CardDescription>
            </CardContent>
        </Card>
        ))}
    </div>
  )
}

export default ServiceCards
