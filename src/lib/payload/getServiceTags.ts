"use server"

import { ServiceTag } from "@/payload-types"
import payloadConfig from "@/payload.config"
import { getPayload } from "payload"

export async function getServiceTags(): Promise<ServiceTag[]> {
    const payload = await getPayload({
        config: payloadConfig
    })

    const tags = await payload.find({
        collection: 'service-tags',
        limit: 1000,
        sort: ["name", "asc"]
    })

    return tags.docs
}