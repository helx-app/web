"use client"

import { TopNav } from "@/components/dashboard/top-nav"
import Link from "next/link"
import { ProjectCard } from "@/components/dashboard/project-card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const projects = [
    {
        id: "1",
        name: "Blog",
        description: "A simple blog built with Next.js and MDX",
        domain: "blog.example.com",
        status: "Production" as const,
        lastDeployed: "2 hours ago",
        framework: "Next.js",
    },
    {
        id: "2",
        name: "E-commerce",
        description: "An online store using Next.js and Stripe",
        domain: "shop.example.com",
        status: "Development" as const,
        lastDeployed: "3 days ago",
        framework: "Next.js",
    },
    {
        id: "3",
        name: "Portfolio",
        description: "Personal portfolio website",
        domain: "johndoe.com",
        status: "Production" as const,
        lastDeployed: "1 week ago",
        framework: "React",
    },
]

export default function DashboardPage() {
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
                    {projects.map((project) => (
                        <ProjectCard key={project.id} {...project} />
                    ))}
                </div>
            </main>
        </div>
    )
}