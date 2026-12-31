import { defineQuery } from "next-sanity"

// Everything an image needs to render with next/image: crop/hotspot for the URL builder,
// intrinsic size for layout, and alt text.
const image = /* groq */ `{
  alt,
  crop,
  hotspot,
  asset->{ _id, metadata { dimensions { width, height }, lqip } }
}`

export const SITE_SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{ title, copyright }`)

export const HOME_PAGE_QUERY = defineQuery(`*[_id == "homePage"][0]{
  hero {
    heading,
    subheading,
    primaryCta,
    secondaryCta,
    callout,
    images[] ${image}
  },
  mission {
    heading,
    body,
    values[] { _key, heading, description },
    cta,
    image ${image}
  },
  stats {
    heading,
    body,
    items[] { _key, value, heading, label },
    sources
  },
  howWeHelp {
    heading,
    intro,
    services[] { _key, label, title, description, image ${image} },
    footer,
    cta
  },
  qualifications {
    heading,
    cards[] { _key, icon, title, description },
    checklistHeading,
    checklist,
    checklistCta,
    steps[] { _key, heading, description },
    footer,
    footerCta
  },
  doToday {
    heading,
    pathways[] { _key, title, description, link }
  },
  support {
    image ${image},
    heading,
    body,
    ways[] { _key, heading, description },
    footer,
    cta,
    link
  },
  referralPartners {
    heading,
    body,
    items[] { _key, heading, description },
    cta,
    pdf { label, "url": file.asset->url }
  },
  socialFeed {
    posts[] { _key, url, image ${image} }
  }
}`)

export const ABOUT_PAGE_QUERY = defineQuery(`*[_id == "aboutPage"][0]{
  hero {
    heading,
    subheading,
    primaryCta,
    secondaryCta,
    image ${image}
  },
  missionVision {
    mission { heading, description },
    vision { heading, description }
  },
  howWeStarted {
    image ${image},
    heading,
    subheading,
    body,
    callout { quote, context }
  },
  parentOrg {
    heading,
    body,
    items[] { _key, heading, description },
    cta
  },
  values {
    heading,
    body,
    items[] { _key, heading, description }
  },
  workWith {
    image ${image},
    heading,
    body,
    items[] { _key, heading, description }
  },
  founders {
    heading,
    body,
    people[] { _key, name, title, bio, image ${image} }
  },
  futureCommitment {
    future {
      heading,
      now { heading, description },
      next { heading, description },
      later { heading, description }
    },
    commitment {
      heading,
      description,
      items[] { _key, heading, description },
      cta
    }
  }
}`)

export const SERVICE_PAGE_QUERY = defineQuery(`*[_id == "servicePage"][0]{
  hero {
    heading,
    subheading,
    secondaryCta,
    image ${image}
  }
}`)
