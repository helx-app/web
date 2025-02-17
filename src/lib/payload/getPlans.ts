"use server"

import { getPayload } from "payload"
import payloadConfig from "@/payload.config"
import { Plan } from "@/payload-types"

export default async function getPlans(): Promise<Plan[]> {
    const payload = await getPayload({
        config: payloadConfig
    })

    const plans = await payload.find({
        collection: 'plan',
        limit: 10,
    })

    return plans.docs
}