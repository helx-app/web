import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
    slug: 'service',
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
            name: 'slug',
            type: "text",
            required: true,
        },
        {
            name: 'plan',
            type: "relationship",
            required: true,
            relationTo: 'plan',
            hasMany: true,
        },
        {
            name: 'description',
            type: "textarea",
            required: true,
        },
        {
            name: 'docs_url',
            type: "text",
            required: true,
        },
        {
            name: 'icon',
            type: "upload",
            relationTo: 'media',
            required: true,
            filterOptions: {
                mimeType: { contains: 'image' },
            },
        },
        {
            name: 'tags',
            type: "relationship",
            relationTo: 'service-tags',
            hasMany: true,
        }
    ],
}