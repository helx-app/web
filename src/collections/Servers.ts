import type { CollectionConfig } from 'payload'

export const Servers: CollectionConfig = {
    slug: 'server',
    access: {
        read: () => true,
    },
    fields: [
        {
            name: 'available',
            type: "checkbox",
            required: true,
        },
        {
            name: 'name',
            type: "text",
            required: true,
        },
        {
            name: 'plan',
            type: "relationship",
            required: true,
            relationTo: 'plan',
        },
        {
            name: 'server_id',
            type: "text",
            required: true,
        },
        {
            name: 'location',
            type: "select",
            required: true,
            options: [
                "EU",
                "Germany",
                "Spain",
                "United Kingdom",
                "United States",
            ]
        },
        {
            name: 'specs',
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
                }
            ]
        }
    ],
}