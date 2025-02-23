"use client"

import { useContext, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, GitBranch, Globe, Clock, MoreVertical, ExternalLink, LinkIcon, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { TopNav } from "@/components/dashboard/top-nav"
import { Tables } from "@/types/database.types"
import { SupabaseContext } from "@/context/SupabaseContext"
import { useParams } from "next/navigation"
import { Select, SelectContent, SelectTrigger } from "@/components/ui/select"
import { SelectValue } from "@radix-ui/react-select"

// Mock data for recent deployments
const recentDeployments = [
    { id: "1", status: "Ready", commit: "abc1234", branch: "main", deployedAt: "2 hours ago" },
    { id: "2", status: "Error", commit: "def5678", branch: "feature/new-api", deployedAt: "1 day ago" },
    { id: "3", status: "Ready", commit: "ghi9012", branch: "main", deployedAt: "3 days ago" },
]

export default function ProjectPage() {
    const params = useParams() as { id: string }
    const [activeTab, setActiveTab] = useState("overview")
    const [project, setProject] = useState<Tables<"projects"> | null>(null)
    const [supabase] = useContext(SupabaseContext)
    const [plans, setPlans] = useState<Tables<{ schema: 'payload' }, 'plan'>[] | []>([])
    const [services, setServices] = useState<Tables<{ schema: 'payload' }, 'service'>[] | []>([])
    const [loaded, setLoaded] = useState(false)
    const [domains, setDomains] = useState<Tables<"domains">[] | []>([])

    useEffect(() => {
        if (!supabase) return

        const fetch = async () => {
            const [
                { data: projectData },
                { data: planData },
                { data: serviceData },
                { data: domainData }
            ] = await Promise.all([
                supabase.from("projects")
                    .select()
                    .eq("id", parseInt(params.id))
                    .single(),
                supabase
                    .schema("payload")
                    .from("plan")
                    .select(),
                supabase
                    .schema("payload")
                    .from("service")
                    .select(),
                supabase
                    .from("domains")
                    .select()
                    .eq("project_id", parseInt(params.id))
            ])

            setProject(projectData)
            setPlans(planData!)
            setServices(serviceData!)
            setDomains(domainData!)
        }

        fetch()
            .then(() => {
                console.log(project)
            })
            .catch((error) => {
                console.error(error)
            })
            .finally(() => {
                setLoaded(true)
            })
    }, [supabase])

    if (!loaded) {
        return <div>Loading...</div>
    }

    return (
        <div className="min-h-screen">
            <TopNav />

            <header className="">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <h1 className="text-3xl font-bold">{project!.name}</h1>
                            <Badge variant={plans.find(p => p.id === project!.plan_id)!.name === "Free" ? "secondary" : "default"} className="ml-2">
                                {plans.find(p => p.id === project!.plan_id)!.name}
                            </Badge>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href={domains[0].url} target="blank">
                                <Button variant="outline" className="flex items-center gap-x-2">
                                    <ExternalLink className="h-4 w-4" />
                                    Visit
                                </Button>
                            </Link>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="icon">
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem>Rename</DropdownMenuItem>
                                    <DropdownMenuItem>Duplicate</DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 sm:px-6 lg:px-8">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="deployments">Deployments</TabsTrigger>
                        <TabsTrigger value="settings">Settings</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <Card className="">
                                <CardTitle className="p-6">
                                    Project Info
                                </CardTitle>
                                <CardContent>
                                    <dl className="space-y-2">
                                        <div className="flex justify-between">
                                            <dt className="text-sm ">Application</dt>
                                            <dd className="text-sm font-medium">
                                                {
                                                    services.find(s => s.id === project!.service_id)!.name
                                                }
                                            </dd>
                                        </div>
                                        <div className="flex justify-between">
                                            <dt className="text-sm ">Status</dt>
                                            <dd>
                                                {/* <Badge variant={project.status === "Production" ? "default" : "secondary"}>
                                                    {project.status}
                                                </Badge> */}
                                            </dd>
                                        </div>
                                        <div className="flex justify-between">
                                            <dt className="text-sm ">Domain</dt>
                                            <dd className="text-sm font-medium flex items-center">
                                                <Globe className="h-4 w-4 mr-1" />
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger>
                                                        Open
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent>
                                                        {domains.map((domain) => (
                                                            <DropdownMenuItem key={domain.id}>
                                                                <Link target="blank" href={domain.url}>
                                                                    {domain.url}
                                                                </Link>
                                                            </DropdownMenuItem>
                                                        ))}
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </dd>
                                        </div>
                                        <div className="flex justify-between">
                                            <dt className="text-sm ">Documentation</dt>
                                            <dd className="text-sm font-medium flex items-center">
                                                <LinkIcon className="h-4 w-4 mr-1" />
                                                <Link target="blank" href={services.find(s => s.id === project!.service_id)!.docs_url}>
                                                    {services.find(s => s.id === project!.service_id)!.docs_url}
                                                </Link>
                                            </dd>
                                        </div>
                                    </dl>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardTitle className="p-6">
                                    Latest Deployment
                                </CardTitle>
                                <CardContent>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <Badge variant="outline" className="text-green-600 bg-green-50">
                                                Ready
                                            </Badge>
                                            <span className="text-sm ">Production</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-medium">main</span>
                                            <span className="text-sm ">2 hours ago</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm ">abc1234</span>
                                            <Button variant="outline" size="sm">
                                                <ExternalLink className="h-4 w-4 mr-2" />
                                                Visit
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="deployments">
                        <div className="overflow-hidden shadow-sm sm:rounded-lg">
                            <ul className="divide-y divide-gray-200">
                                {recentDeployments.map((deployment) => (
                                    <li key={deployment.id} className="px-6 py-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <Badge variant={deployment.status === "Ready" ? "default" : "destructive"}>
                                                    {deployment.status}
                                                </Badge>
                                                <span className="text-sm font-medium">{deployment.commit.substring(0, 7)}</span>
                                                <span className="text-sm ">{deployment.branch}</span>
                                            </div>
                                            <div className="flex items-center text-sm ">
                                                <Clock className="h-4 w-4 mr-1" />
                                                {deployment.deployedAt}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </TabsContent>

                    <TabsContent value="settings">
                        <div className="p-6 rounded-lg shadow-sm">
                            <h2 className="text-lg font-semibold mb-4">Project Settings</h2>
                            <p className="">Project settings would go here.</p>
                        </div>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    )
}

