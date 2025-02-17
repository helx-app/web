import type { CollectionConfig } from 'payload'

export const Plans: CollectionConfig = {
    slug: 'payload-plan',
    access: {
        read: () => true,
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
        }
    ],
}
