import Link from 'next/link'
import QuickExit from '@/components/QuickExit'

// Set to true once the Spanish version of the site is live at /es.
const SHOW_SPANISH = false

// Below lg the wrapper is `display: contents`, so the links row sticks to the top for the
// whole page while the message under it scrolls away. From lg up the wrapper is the sticky
// bar itself, with the message on the left and the links on the right.
const UtilityBar = () => {
  return (
    <div className="contents text-brand-neutral-white lg:sticky lg:top-0 lg:z-50 lg:flex lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-8 lg:bg-brand-primary-green-800 lg:px-8 lg:py-3">
      <div className="sticky top-0 z-50 flex items-center justify-between gap-4 bg-brand-primary-green-800 px-6 py-3 md:px-8 lg:static lg:shrink-0 lg:gap-6 lg:p-0">
        <ul className="flex items-center gap-4">
          <li className="flex">
            <Link href="/" lang="en" aria-current="true" className="text-body-sm-bold">
              English
            </Link>
          </li>
          {SHOW_SPANISH && (
            <li className="flex">
              <Link href="/es" lang="es" hrefLang="es" className="text-body-sm">
                Español
              </Link>
            </li>
          )}
        </ul>
        <QuickExit />
      </div>
      <div className="bg-brand-primary-green-800 px-6 pb-4 md:px-8 lg:p-0">
        <p className="text-body-sm">Need help right now? Dial 211 for the county&apos;s free 24/7 helpline, or 911 if you&apos;re in danger.</p>
      </div>
    </div>
  )
}

export default UtilityBar
