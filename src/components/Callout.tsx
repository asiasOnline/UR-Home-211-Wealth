import RichText from "@/components/sanity/RichText"
import type { Callout as CalloutData } from "@/sanity/types"

/** A highlighted note edited in Sanity. Renders nothing until it has a heading or content. */
const Callout = ({ data }: { data: CalloutData | null | undefined }) => {
  if (!data?.heading && !data?.content?.length) return null
  return (
    <div className="p-4 rounded-xl bg-brand-primary-green-100">
      {data.heading && <p className="text-body-bold pb-2 text-brand-primary-green-700">{data.heading}</p>}
      <RichText value={data.content} className="flex flex-col gap-2" />
    </div>
  )
}

export default Callout
