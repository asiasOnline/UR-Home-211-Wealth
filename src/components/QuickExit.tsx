'use client'

import type { MouseEvent } from 'react'

const EXIT_URL = 'https://www.google.com/'

const QuickExit = () => {
  // replace() swaps out the current history entry, so the Back button doesn't return to this page.
  const handleExit = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    window.location.replace(EXIT_URL)
  }

  // The href keeps the link working before JavaScript loads.
  return (
    <a
      href={EXIT_URL}
      rel="noreferrer"
      onClick={handleExit}
      className="text-body-sm-bold underline underline-offset-4"
    >
      Quick Exit
    </a>
  )
}

export default QuickExit
