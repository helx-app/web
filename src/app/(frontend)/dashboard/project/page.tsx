"use client"

import { ProjectCard } from "@/components/dashboard/project-card"
import { useContext, useEffect, useState } from "react"
import { SupabaseContext } from "@/context/SupabaseContext"
import { useToast } from "@/hooks/use-toast"
import { Tables } from "@/types/database.types"
import getServices from "@/lib/payload/getServices"
import { Media, Service } from "@/payload-types"
import { PostgrestError } from "@supabase/supabase-js"
import { ProjectsContext } from "@/context/ProjectsContext"
import { PlansContext } from "@/context/PlansContext"
import { ServicesContext } from "@/context/ServicesContext"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
    const router = useRouter()
    const plans = useContext(PlansContext)
    const projects = useContext(ProjectsContext)
    const services = useContext(ServicesContext)

    useEffect(() => {
        router.push("/dashboard")
    }, [])

    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-1 ">
                <h1 className="text-3xl font-bold mb-8">Projects</h1>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.length === 0 && (
                        <div className="col-span-full flex items-center justify-center">
                            <p className="text-lg text-gray-500">No projects found</p>
                        </div>
                    )}

                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            createdAt={project.created_at}
                            description={services.find((service) => service.id === project.service_id)?.description!}
                            domain=""
                            icon={services.length > 0 ? (services.find((service) => service.id === project.service_id)?.icon as Media).url! : ""}
                            framework={services.find((service) => service.id === project.service_id)?.name!}
                            id={project.id.toString()}
                            name={project.name}
                            status={plans.find((plan) => plan.id === project.plan_id)?.name!}
                        />
                    ))}
                </div>
            </main>
        </div>
    )
}

