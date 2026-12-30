import SanityImage from "@/components/sanity/SanityImage"
import type { SocialFeedData } from "@/sanity/pageTypes"

const SocialFeed = ({ data }: { data: SocialFeedData }) => {
    const posts = data.posts?.filter((post) => post.image?.asset) ?? []
    if (!posts.length) return null

    return (
        <section aria-label="Social media posts" className="my-16 px-6 md:px-40">
            <div className="mx-auto flex max-w-7xl flex-col gap-8">
                <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
                    {posts.map(({ _key, url, image }) => {
                        const photo = (
                            <SanityImage
                                image={image}
                                aspectRatio={1}
                                width={420}
                                sizes="(min-width: 1600px) 420px, (min-width: 768px) 30vw, 50vw"
                                className="w-full h-auto aspect-square object-cover"
                            />
                        )
                        return (
                            <li key={_key} className="overflow-hidden rounded-xl has-focus-visible:ring-3 has-focus-visible:ring-brand-primary-green-700 has-focus-visible:ring-offset-2">
                                {/* Photos without a post link yet are shown but aren't clickable */}
                                {url ? (
                                    <a href={url} target="_blank" rel="noopener noreferrer" className="block outline-none transition-opacity hover:opacity-80">
                                        <span className="sr-only">View post: </span>
                                        {photo}
                                    </a>
                                ) : (
                                    photo
                                )}
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}

export default SocialFeed
