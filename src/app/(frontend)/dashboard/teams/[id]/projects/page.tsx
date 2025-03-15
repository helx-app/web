"use client"

import { ProjectCard } from "@/components/dashboard/project-card"
import { useContext } from "react"
import { Media } from "@/payload-types"
import { ServicesContext } from "@/context/ServicesContext"
import { SessionContext } from "@/context/SessionContext"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { getTeamProjects } from "@/lib/api/teams"

export default function DashboardPage() {
    const params = useParams() as { id: string }
    const session = useContext(SessionContext)
    const projects = useQuery({
        queryKey: ["projects", params.id],
        queryFn: () => getTeamProjects(session?.access_token!, params.id),
        enabled: !!session,
    })
    const services = useContext(ServicesContext)

    return (
        <div className="flex flex-col min-h-screen">
            <main className="">
                <h1 className="text-3xl font-bold mb-8">Projects</h1>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.data?.data.length === 0 && (
                        <div className="col-span-full flex items-center justify-center">
                            <p className="text-lg text-gray-500">No projects found</p>
                        </div>
                    )}

                    {!projects.isPending && projects.data?.data.map((project, index) => (
                        <Link key={index} href={`/dashboard/teams/${params.id}/projects/${project.id}`} passHref>
                            <ProjectCard
                                key={index}
                                createdAt={project.created_at}
                                description={services.find((service) => service.id === project.service_id)?.description!}
                                domain=""
                                icon={services.length > 0 ? (services.find((service) => service.id === project.service_id)?.icon as Media).url! : ""}
                                framework={services.find((service) => service.id === project.service_id)?.name!}
                                id={project.id.toString()}
                                name={project.name}
                            />
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    )
}

