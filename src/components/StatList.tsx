import type { StatsData } from "@/sanity/pageTypes"

type Stat = NonNullable<StatsData["items"]>[number]

// On small screens the stats stack, with the number on the left and the text on the right, and the
// subgrid keeps the text aligned to the widest number. From lg up the stats sit side by side, each
// with its number above the text.
const StatList = ({ stats }: { stats: Stat[] }) => {
  return (
    <ul className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-8 lg:flex lg:gap-6 xl:gap-8">
      {stats.map(({ _key, value, heading, label }) => (
        <li key={_key} className="col-span-2 grid grid-cols-subgrid items-center lg:flex lg:flex-1 lg:flex-col lg:items-start lg:gap-3 xl:gap-4">
          <p className="type-statistic whitespace-nowrap lg:shrink-0 lg:text-3xl lg:font-bold xl:text-statistic">{value}</p>
          <div className="min-w-0">
            {heading && <h3 className="type-body-lg-bold mb-1">{heading}</h3>}
            <p className="type-body-sm">{label}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default StatList
