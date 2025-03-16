"use server"

import { getPayload } from "payload"
import payloadConfig from "@/payload.config"
import { Service } from "@/payload-types"

export default async function getServices(): Promise<Service[]> {
    const payload = await getPayload({
        config: payloadConfig
    })

    const services = await payload.find({
        collection: 'service',
        limit: 1000,
        sort: ['name', 'asc']
    })

    return services.docs
}

export async function getServiceBySlug(slug: string): Promise<Service> {
    const payload = await getPayload({
        config: payloadConfig
    })

    const service = await payload.find({
        collection: 'service',
        where: {
            and: [
                {
                    slug: {
                        equals: slug
                    }
                },
                {
                    available: {
                        equals: true
                    }
                }
            ]
        }
    })

    return service.docs[0]
}