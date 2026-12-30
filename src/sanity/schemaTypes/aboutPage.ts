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
        { name: "howWeStarted", title: "How We Started" },
        { name: "parentOrg", title: "Parent Org" },
        { name: "values", title: "Values" },
        { name: "workWith", title: "Work With" },
        { name: "founders", title: "Founders" },
        { name: "futureCommitment", title: "Future & Commitment" },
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
        }),
        defineField({
            name: "missionVision",
            title: "Mission & Vision",
            type: "object",
            group: "missionVision",
            options: { collapsible: false },
            fields: [
                defineField({
                    name: "mission",
                    title: "Mission",
                    type: "object",
                    options: { collapsible: false },
                    fields: [
                        heading(),
                        defineField({ name: "description", title: "Description", type: "blockContent" }),
                    ],
                }),
                defineField({
                    name: "vision",
                    title: "Vision",
                    type: "object",
                    options: { collapsible: false },
                    fields: [
                        heading(),
                        defineField({ name: "description", title: "Description", type: "blockContent" }),
                    ],
                }),
            ],
        }),
        defineField({
            name: "howWeStarted",
            title: "How We Started",
            type: "object",
            group: "howWeStarted",
            options: { collapsible: false },
            fields: [
                defineField({ name: "image", title: "Photo", type: "accessibleImage" }),
                heading(),
                defineField({ name: "subheading", title: "Subheading", type: "blockContent" }),
                defineField({ name: "body", title: "Text", type: "blockContent" }),
                defineField({
                    name: "callout",
                    title: "Quote callout",
                    description: "Optional. Only shown when the quote is filled in.",
                    type: "object",
                    options: { collapsible: false },
                    fields: [
                        defineField({
                            name: "quote",
                            title: "Quote",
                            type: "text",
                            rows: 3,
                            description: "Quotation marks are added automatically.",
                        }),
                        defineField({
                            name: "context",
                            title: "Context",
                            type: "blockContent",
                            description: "Shown under the quote, e.g. who said it and when.",
                        }),
                    ],
                }),
            ],
        }),
        defineField({
            name: "parentOrg",
            title: "Parent Org",
            description: "The 211 Wealth logo is added automatically.",
            type: "object",
            group: "parentOrg",
            options: { collapsible: false },
            fields: [
                heading(),
                defineField({ name: "body", title: "Text", type: "blockContent" }),
                defineField({
                    name: "items",
                    title: "List",
                    type: "array",
                    of: [
                        defineArrayMember({
                            name: "item",
                            type: "object",
                            fields: [
                                defineField({
                                    name: "heading",
                                    title: "Heading",
                                    type: "string",
                                    description: "Shown large and green, so keep it short.",
                                    validation: (rule) => rule.required(),
                                }),
                                defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (rule) => rule.required() }),
                            ],
                            preview: { select: { title: "heading", subtitle: "description" } },
                        }),
                    ],
                }),
                defineField({ name: "cta", title: "Button", type: "cta" }),
            ],
        }),
        defineField({
            name: "values",
            title: "Values",
            type: "object",
            group: "values",
            options: { collapsible: false },
            fields: [
                heading(),
                defineField({ name: "body", title: "Text", type: "blockContent" }),
                defineField({
                    name: "items",
                    title: "Values",
                    description: "Shown in two columns on desktop and stacked on mobile.",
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
                }),
            ],
        }),
        defineField({
            name: "workWith",
            title: "Work With",
            type: "object",
            group: "workWith",
            options: { collapsible: false },
            fields: [
                defineField({ name: "image", title: "Photo", type: "accessibleImage" }),
                heading(),
                defineField({ name: "body", title: "Text", type: "blockContent", description: "Optional. Shown under the heading." }),
                defineField({
                    name: "items",
                    title: "List",
                    type: "array",
                    of: [
                        defineArrayMember({
                            name: "item",
                            type: "object",
                            fields: [
                                defineField({
                                    name: "heading",
                                    title: "Heading",
                                    type: "string",
                                    description: "Shown large and green, so keep it short.",
                                    validation: (rule) => rule.required(),
                                }),
                                defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (rule) => rule.required() }),
                            ],
                            preview: { select: { title: "heading", subtitle: "description" } },
                        }),
                    ],
                }),
            ],
        }),
        defineField({
            name: "founders",
            title: "Founders",
            type: "object",
            group: "founders",
            options: { collapsible: false },
            fields: [
                heading(),
                defineField({ name: "body", title: "Text", type: "blockContent" }),
                defineField({
                    name: "people",
                    title: "Founders",
                    description: "Up to four, shown in a row on desktop and stacked on smaller screens.",
                    type: "array",
                    of: [
                        defineArrayMember({
                            name: "founder",
                            type: "object",
                            fields: [
                                defineField({
                                    name: "image",
                                    title: "Photo",
                                    type: "accessibleImage",
                                    description: "Cropped to a square around the hotspot.",
                                }),
                                defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
                                defineField({ name: "title", title: "Title", type: "string", description: "Their role, e.g. Co-Founder. Shown as a label under the name." }),
                                defineField({ name: "bio", title: "Bio", type: "text", rows: 4, description: "A short description, two or three sentences." }),
                            ],
                            preview: { select: { title: "name", subtitle: "title", media: "image" } },
                        }),
                    ],
                    validation: (rule) => rule.max(4),
                }),
            ],
        }),
        defineField({
            name: "futureCommitment",
            title: "Future & Commitment",
            type: "object",
            group: "futureCommitment",
            options: { collapsible: false },
            fields: [
                defineField({
                    name: "future",
                    title: "Future",
                    description: "The \"Now\", \"Next\" and \"Later\" labels are added automatically.",
                    type: "object",
                    options: { collapsible: false },
                    fields: [
                        heading("Section heading"),
                        defineField({
                            name: "now",
                            title: "Now",
                            type: "object",
                            options: { collapsible: false },
                            fields: [
                                heading(),
                                defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
                            ],
                        }),
                        defineField({
                            name: "next",
                            title: "Next",
                            type: "object",
                            options: { collapsible: false },
                            fields: [
                                heading(),
                                defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
                            ],
                        }),
                        defineField({
                            name: "later",
                            title: "Later",
                            type: "object",
                            options: { collapsible: false },
                            fields: [
                                heading(),
                                defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
                            ],
                        }),
                    ],
                }),
                defineField({
                    name: "commitment",
                    title: "Commitment",
                    description: "Shown in the green box.",
                    type: "object",
                    options: { collapsible: false },
                    fields: [
                        heading(),
                        defineField({ name: "description", title: "Description", type: "blockContent" }),
                        defineField({
                            name: "items",
                            title: "List",
                            type: "array",
                            of: [
                                defineArrayMember({
                                    name: "item",
                                    type: "object",
                                    fields: [
                                        heading(),
                                        defineField({ name: "description", title: "Text", type: "text", rows: 3, validation: (rule) => rule.required() }),
                                    ],
                                    preview: { select: { title: "heading", subtitle: "description" } },
                                }),
                            ],
                        }),
                        defineField({ name: "cta", title: "Button", type: "cta" }),
                    ],
                }),
            ],
        }),
    ],
    preview: { prepare: () => ({ title: "About Page" }) },
})
