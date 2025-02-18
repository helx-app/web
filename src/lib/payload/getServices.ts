"use server"

import { getPayload } from "payload"
import payloadConfig from "@/payload.config"
import { Service } from "@/payload-types"

export default async function getServices(): Promise<Service[]> {
    const payload = await getPayload({
        config: payloadConfig
    })

    const servers = await payload.find({
        collection: 'service',
    })

    return servers.docs
}