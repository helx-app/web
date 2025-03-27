import type { CollectionConfig } from 'payload'

export const Plans: CollectionConfig = {
    slug: 'plan',
    access: {
        read: () => true,
    },
    admin: {
        useAsTitle: 'name',
    },
    fields: [
        {
            name: 'name',
            type: "text",
            required: true,
        },
        {
            name: 'price',
            type: "number",
            required: true,
        },
        {
            name: 'description',
            type: "textarea",
            required: true,
        },
        {
            name: "dodo_product_id",
            type: "text",
            required: true,
            defaultValue: ""
        },
        {
            name: "projects_included",
            type: "number",
            required: true,
            defaultValue: 0
        }
    ],
}
