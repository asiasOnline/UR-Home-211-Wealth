import Link from 'next/link'
import QuickExit from '@/components/QuickExit'

// Set to true once the Spanish version of the site is live at /es.
const SHOW_SPANISH = false

// The links row is a direct child of <body>, not wrapped with the message below it,
// so it stays stuck to the top for the whole page.
const UtilityBar = () => {
  return (
    <>
      <div className="sticky top-0 z-50 flex items-center justify-between gap-4 bg-brand-primary-green-800 px-6 py-3 text-brand-neutral-white md:px-8">
        <ul className="flex items-center gap-4">
          <li>
            <Link href="/" lang="en" aria-current="true" className="text-body-sm-bold">
              English
            </Link>
          </li>
          {SHOW_SPANISH && (
            <li>
              <Link href="/es" lang="es" hrefLang="es" className="text-body-sm">
                Español
              </Link>
            </li>
          )}
        </ul>
        <QuickExit />
      </div>
      <div className="bg-brand-primary-green-800 px-6 pb-4 text-brand-neutral-white md:px-8">
        <p className="text-body-sm">Need help right now? Dial 211 for the county&apos;s free 24/7 helpline, or 911 if you&apos;re in danger.</p>
      </div>
    </>
  )
}

export default UtilityBar
