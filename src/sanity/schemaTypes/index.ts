import type { SchemaTypeDefinition } from "sanity"
import { homePage } from "./homePage"
import { servicePage } from "./servicePage"
import { aboutPage } from "./aboutPage"

import { accessibleImage, blockContent, callout, cta } from "./objects"
import { siteSettings } from "./siteSettings"

/** Document types that exist exactly once. The Studio hides "create" and "delete" for them. */
export const singletonTypes = new Set(["homePage", "aboutPage", "servicePage", "siteSettings"])

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  homePage,
  aboutPage,
  servicePage,
  blockContent,
  cta,
  callout,
  accessibleImage,
]
