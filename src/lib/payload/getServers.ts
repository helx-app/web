"use server"

import { getPayload } from "payload"
import payloadConfig from "@/payload.config"
import { Server } from "@/payload-types"

export default async function getServers(): Promise<Server[]> {
    const payload = await getPayload({
        config: payloadConfig
    })

    const servers = await payload.find({
        collection: 'server',
    })

    return servers.docs
}