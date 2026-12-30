import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import { defineArrayMember, defineField, defineType } from "sanity"

const heading = (title = "Heading") =>
  defineField({ name: "heading", title, type: "string", validation: (rule) => rule.required() })

export const aboutPage = defineType({
    name: "aboutPage",
    title: "About Page",
    type: "document",
    icon: InfoOutlineIcon,
    groups: [
        { name: "hero", title: "Hero", default: true},
        { name: "missionVision", title: "Mission & Vision" },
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
                defineField({ name: "image", title: "Photo", type: "accessibleImage" }),
            ]
        })
    ]
})