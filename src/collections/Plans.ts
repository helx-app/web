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
            name: 'limits',
            required: true,
            type: "array",
            minRows: 1,
            maxRows: 1,
            fields: [
                {
                    name: 'cpus',
                    type: "text",
                },
                {
                    name: 'memory',
                    type: "text",
                },
                {
                    name: 'max_projects',
                    type: "number"
                }
            ]
        }
    ],
}
