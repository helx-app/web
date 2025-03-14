"use client"

import { ProjectCard } from "@/components/dashboard/project-card"
import { useContext, useEffect } from "react"
import { Media } from "@/payload-types"
import { ProjectsContext } from "@/context/ProjectsContext"
import { PlansContext } from "@/context/PlansContext"
import { ServicesContext } from "@/context/ServicesContext"
import { SessionContext } from "@/context/SessionContext"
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

