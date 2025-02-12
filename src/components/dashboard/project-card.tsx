"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, GitBranch, Clock } from "lucide-react"

interface ProjectCardProps {
    id: string
    name: string
    description: string
    domain: string
    status: "Production" | "Development"
    lastDeployed: string
    framework: string
}

export function ProjectCard({ id, name, description, domain, status, lastDeployed, framework }: ProjectCardProps) {
    return (
        <Link href={`/dashboard/project/${id}`}>
            <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-lg font-bold">{name}</CardTitle>
                    <button className="text-muted-foreground hover:text-primary">
                        <MoreHorizontal className="h-5 w-5" />
                    </button>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{description}</p>
                    <div className="flex items-center space-x-4 text-sm">
                        <Badge variant={status === "Production" ? "default" : "secondary"}>{status}</Badge>
                        <span className="text-muted-foreground">{framework}</span>
                    </div>
                    <div className="mt-4 pt-4 border-t flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center">
                            <GitBranch className="h-4 w-4 mr-1" />
                            <span>{domain}</span>
                        </div>
                        <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{lastDeployed}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}

