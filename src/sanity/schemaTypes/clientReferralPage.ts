import {PackageIcon} from '@sanity/icons/Package'
import { defineArrayMember, defineField, defineType } from "sanity"

const heading = (title = "Heading") =>
  defineField({ name: "heading", title, type: "string", validation: (rule) => rule.required() })

export const clientReferralPage = defineType({
    name: "clientReferralPage",
    title: "Client Referral Page",
    type: "document",
    icon: PackageIcon,
    groups: [
        { name: "hero", title: "Hero", default: true},
        { name: "update", title: "Update" },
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