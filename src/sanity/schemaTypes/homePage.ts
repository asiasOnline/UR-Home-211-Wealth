import { HomeIcon } from "@sanity/icons/Home"
import { defineArrayMember, defineField, defineType } from "sanity"

const heading = (title = "Heading") =>
  defineField({ name: "heading", title, type: "string", validation: (rule) => rule.required() })

export const homePage = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "stats", title: "Stats" },
    { name: "howWeHelp", title: "How We Help" },
    { name: "qualifications", title: "Qualifications" },
    { name: "doToday", title: "Do Today" },
    { name: "mission", title: "Mission" },
    { name: "support", title: "Support" },
    { name: "referralPartners", title: "Referral Partners" },
    { name: "socialFeed", title: "Social Feed" },
  ],
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "hero",
      options: { collapsible: false },
      fields: [
        heading(),
        defineField({ name: "subheading", title: "Subheading", type: "blockContent" }),
        defineField({ name: "primaryCta", title: "Primary button", type: "cta" }),
        defineField({ name: "secondaryCta", title: "Secondary button", type: "cta" }),
        defineField({ name: "callout", title: "Callout", type: "callout" }),
        defineField({
          name: "images",
          title: "Photo grid",
          description:
            "Four photos, shown left to right, top to bottom. The 1st and 4th are cropped square; the 2nd and 3rd are cropped wide (16:9).",
          type: "array",
          of: [defineArrayMember({ type: "accessibleImage" })],
          validation: (rule) => rule.length(4),
        }),
      ],
    }),
    defineField({
      name: "mission",
      title: "Mission",
      type: "object",
      group: "mission",
      options: { collapsible: false },
      fields: [
        heading(),
        defineField({ name: "body", title: "Text", type: "blockContent" }),
        defineField({
          name: "values",
          title: "Values",
          description: "Shown in a 2x2 grid on desktop and stacked on mobile, so four works best.",
          type: "array",
          of: [
            defineArrayMember({
              name: "value",
              type: "object",
              fields: [
                heading(),
                defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (rule) => rule.required() }),
              ],
              preview: { select: { title: "heading", subtitle: "description" } },
            }),
          ],
          validation: (rule) => rule.max(4),
        }),
        defineField({ name: "cta", title: "Button", type: "cta" }),
        defineField({ name: "image", title: "Photo", type: "accessibleImage" }),
      ],
    }),
    defineField({
      name: "stats",
      title: "Stats",
      type: "object",
      group: "stats",
      options: { collapsible: false },
      fields: [
        heading(),
        defineField({ name: "body", title: "Text", type: "blockContent" }),
        defineField({
          name: "items",
          title: "Stats",
          description: "Up to four stats, shown side by side on desktop and stacked on mobile.",
          type: "array",
          of: [
            defineArrayMember({
              name: "stat",
              type: "object",
              fields: [
                defineField({ name: "value", title: "Number", type: "string", description: "e.g. 17,000+ or 1 In 8", validation: (rule) => rule.required() }),
                heading("Header"),
                defineField({ name: "label", title: "Description", type: "text", rows: 2, validation: (rule) => rule.required() }),
              ],
              preview: {
                select: { value: "value", heading: "heading", label: "label" },
                prepare: ({ value, heading, label }) => ({
                  title: [value, heading].filter(Boolean).join(" – "),
                  subtitle: label,
                }),
              },
            }),
          ],
          validation: (rule) => rule.max(4),
        }),
        defineField({
          name: "sources",
          title: "Sources",
          type: "blockContent",
          description: "Where the numbers come from. Shown in small text at the bottom of the section.",
        }),
      ],
    }),
    defineField({
      name: "howWeHelp",
      title: "How We Help",
      type: "object",
      group: "howWeHelp",
      options: { collapsible: false },
      fields: [
        heading(),
        defineField({ name: "intro", title: "Intro", type: "blockContent" }),
        defineField({
          name: "services",
          title: "Service cards",
          type: "array",
          of: [
            defineArrayMember({
              name: "service",
              type: "object",
              fields: [
                defineField({
                  name: "label",
                  title: "Label",
                  type: "string",
                  description: "Short green text shown above the title.",
                }),
                defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
                defineField({
                  name: "subtitle",
                  title: "Subtitle",
                  type: "string",
                  deprecated: { reason: "No longer shown on the site." },
                  readOnly: true,
                  hidden: ({ value }) => value === undefined,
                }),
                defineField({ name: "image", title: "Photo", type: "accessibleImage" }),
                defineField({ name: "description", title: "Description", type: "blockContent" }),
              ],
              preview: { select: { title: "title", subtitle: "label", media: "image" } },
            }),
          ],
        }),
        defineField({ name: "footer", title: "Closing text", type: "blockContent" }),
        defineField({ name: "cta", title: "Button", type: "cta" }),
      ],
    }),
    defineField({
      name: "qualifications",
      title: "Qualifications",
      type: "object",
      group: "qualifications",
      options: { collapsible: false },
      fields: [
        heading(),
        defineField({
          name: "intro",
          title: "Intro",
          type: "blockContent",
          description: "Not shown on the site yet.",
        }),
        defineField({
          name: "cards",
          title: "Question cards",
          type: "array",
          of: [
            defineArrayMember({
              name: "questionCard",
              type: "object",
              fields: [
                defineField({
                  name: "icon",
                  title: "Icon",
                  type: "string",
                  options: {
                    list: [
                      { title: "Home", value: "home" },
                      { title: "People", value: "people" },
                      { title: "Path", value: "path" },
                    ],
                    layout: "radio",
                    direction: "horizontal",
                  },
                  initialValue: "home",
                }),
                defineField({ name: "title", title: "Question", type: "string", validation: (rule) => rule.required() }),
                defineField({ name: "description", title: "Description", type: "blockContent" }),
              ],
              preview: { select: { title: "title", subtitle: "icon" } },
            }),
          ],
        }),
        defineField({ name: "checklistHeading", title: "Checklist heading", type: "string" }),
        defineField({
          name: "checklist",
          title: "Who qualifies",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
        defineField({ name: "checklistCta", title: "Checklist button", type: "cta" }),
        defineField({
          name: "steps",
          title: "Steps",
          description: "Shown as a numbered list. The numbers are added automatically, in this order.",
          type: "array",
          of: [
            defineArrayMember({
              name: "step",
              type: "object",
              fields: [
                heading(),
                defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (rule) => rule.required() }),
              ],
              preview: { select: { title: "heading", subtitle: "description" } },
            }),
          ],
        }),
        defineField({ name: "footer", title: "Closing text", type: "blockContent" }),
        defineField({ name: "footerCta", title: "Closing button", type: "cta" }),
      ],
    }),
    defineField({
      name: "doToday",
      title: "What Can We Do Today?",
      type: "object",
      group: "doToday",
      options: { collapsible: false },
      fields: [
        heading(),
        defineField({
          name: "pathways",
          title: "Pathway cards",
          description: "Side by side on desktop and stacked on mobile.",
          type: "array",
          of: [
            defineArrayMember({
              name: "pathway",
              type: "object",
              fields: [
                defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
                defineField({ name: "description", title: "Description", type: "blockContent" }),
                defineField({
                  name: "link",
                  title: "Link",
                  type: "cta",
                  description: "Only shown on the card when both the label and the link are filled in.",
                }),
              ],
              preview: { select: { title: "title", subtitle: "link.label" } },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "support",
      title: "Find Ways To Support",
      type: "object",
      group: "support",
      options: { collapsible: false },
      fields: [
        defineField({ name: "image", title: "Photo", type: "accessibleImage" }),
        heading(),
        defineField({ name: "body", title: "Subheader", type: "blockContent" }),
        defineField({
          name: "ways",
          title: "Ways to support",
          description: "Shown as a stacked list on all screen sizes.",
          type: "array",
          of: [
            defineArrayMember({
              name: "way",
              type: "object",
              fields: [
                heading(),
                defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (rule) => rule.required() }),
              ],
              preview: { select: { title: "heading", subtitle: "description" } },
            }),
          ],
        }),
        defineField({ name: "footer", title: "Footer text", type: "blockContent" }),
        defineField({ name: "cta", title: "Button", type: "cta" }),
        defineField({
          name: "link",
          title: "Link",
          type: "cta",
          description: "Text link under the button. Only shown when both the label and the link are filled in.",
        }),
      ],
    }),
    defineField({
      name: "referralPartners",
      title: "Referral Partners",
      type: "object",
      group: "referralPartners",
      options: { collapsible: false },
      fields: [
        heading(),
        defineField({ name: "body", title: "Description", type: "blockContent" }),
        defineField({
          name: "items",
          title: "List",
          description: "Shown in two columns on desktop and stacked on mobile.",
          type: "array",
          of: [
            defineArrayMember({
              name: "item",
              type: "object",
              fields: [
                heading(),
                defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (rule) => rule.required() }),
              ],
              preview: { select: { title: "heading", subtitle: "description" } },
            }),
          ],
        }),
        defineField({ name: "cta", title: "Button", type: "cta" }),
        defineField({
          name: "pdf",
          title: "PDF link",
          description: "Text link under the button. Only shown when both the label and the PDF are filled in.",
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", description: '"(PDF)" is added after it automatically.' }),
            defineField({
              name: "file",
              title: "PDF",
              type: "file",
              description: "Anyone with the link can open this file, so don't upload anything private.",
              options: { accept: "application/pdf" },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "socialFeed",
      title: "Social Feed",
      type: "object",
      group: "socialFeed",
      options: { collapsible: false },
      fields: [
        defineField({
          name: "posts",
          title: "Posts",
          description:
            "Shown in this order, two across on mobile and three across on larger screens. Six fills the rows evenly on both.",
          type: "array",
          of: [
            defineArrayMember({
              name: "post",
              type: "object",
              fields: [
                defineField({
                  name: "image",
                  title: "Photo",
                  type: "accessibleImage",
                  description: "Cropped to a square around the hotspot.",
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: "url",
                  title: "Link to post",
                  type: "url",
                  description: "Optional. The full address of the social media post. Without it, the photo shows but can't be clicked.",
                  validation: (rule) => rule.uri({ scheme: ["https", "http"] }),
                }),
              ],
              preview: { select: { title: "image.alt", subtitle: "url", media: "image" } },
            }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Home Page" }) },
})
