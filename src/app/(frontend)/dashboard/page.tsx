"use client"

import { useEffect } from "react"
import Loading from "@/components/loading"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
    const router = useRouter()

    useEffect(() => {
        router.push("/dashboard/teams")
    }, [])

    return (
        <Loading />
    )
}

