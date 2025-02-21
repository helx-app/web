"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, GitBranch, Clock, Package } from "lucide-react"
import Image from "next/image"

interface ProjectCardProps {
    id: string
    icon: string
    name: string
    description: string
    domain: string
    status: string
    createdAt: string
    framework: string
}

export function ProjectCard({ id, name, description, domain, status, createdAt, framework, icon }: ProjectCardProps) {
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
                        <Badge variant={status === "Free" ? "secondary" : "default"}>{status}</Badge>
                        <span className="text-muted-foreground">{domain}</span>
                    </div>
                    <div className="mt-4 pt-4 border-t flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-x-3">
                            <Image src={icon ?? ""} width={20} height={20} alt={framework ?? ""} />
                            <span>{framework}</span>
                        </div>
                        <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>
                                {new Date(createdAt).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}

