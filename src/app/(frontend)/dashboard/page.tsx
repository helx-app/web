"use client"

import { TopNav } from "@/components/dashboard/top-nav"
import Link from "next/link"
import { ProjectCard } from "@/components/dashboard/project-card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import { SupabaseContext } from "@/context/SupabaseContext"
import { useToast } from "@/hooks/use-toast"
import { Tables } from "@/types/database.types"
import getServices from "@/lib/payload/getServices"
import { Media, Service } from "@/payload-types"
import { PostgrestError } from "@supabase/supabase-js"

export default function DashboardPage() {
    const [supabase] = useContext(SupabaseContext)
    const { toast } = useToast()
    const [projects, setProjects] = useState<Tables<"projects">[] | []>([])
    const [plans, setPlans] = useState<Tables<{ schema: 'payload' }, 'plan'>[] | []>([])
    const [services, setServices] = useState<Service[] | []>([])
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        if (!supabase) return

        const fetchData = async () => {
            try {
                const [{ data: projectData, error: projectError }, { data: planData, error: planError }, servicesData] = await Promise.all([
                    supabase.from("projects").select(),
                    supabase.schema("payload").from("plan").select(),
                    getServices()
                ])

                if (projectError) throw projectError
                if (planError) throw planError

                setProjects(projectData)
                setPlans(planData)
                setServices(servicesData)
            } catch (error: PostgrestError | any) {
                toast({
                    title: "Error",
                    description: error.message,
                })
            } finally {
                setLoaded(true)
            }
        }

        fetchData()
    }, [supabase])

    return (
        <div className="flex flex-col min-h-screen">
            <TopNav />

            <main className="flex-1 p-4 sm:p-6 lg:p-8 container">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
                    <h1 className="text-3xl font-bold">Projects</h1>
                    <Link href="/dashboard/new">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" /> New Project
                        </Button>
                    </Link>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {loaded ? projects.map((project) => (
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
                    )) : (
                        <p>Loading...</p>
                    )}
                </div>
            </main>
        </div>
    )
}