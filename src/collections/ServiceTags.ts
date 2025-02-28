import type { CollectionConfig } from 'payload'

export const ServiceTags: CollectionConfig = {
    slug: 'service-tags',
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
        }
    ],
}