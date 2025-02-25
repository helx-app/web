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
import { getServiceById, ResponseBody as ServiceGetResponseBody } from "@/lib/deployhub/services/get"
import { startServiceById } from "@/lib/deployhub/services/controls/start"
import { stopServiceById } from "@/lib/deployhub/services/controls/stop"
import { restartServiceById } from "@/lib/deployhub/services/controls/restart"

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
    const [serviceData, setServiceData] = useState<ServiceGetResponseBody | null>(null)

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
                    .eq("id", params.id)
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
                    .eq("project_id", params.id)
            ])

            setProject(projectData)
            setPlans(planData!)
            setServices(serviceData!)
            setDomains(domainData!)

            const reqServiceData = await getServiceById(projectData?.service_deploy_id!)
            setServiceData(reqServiceData)

            console.log(reqServiceData)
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
                        <TabsTrigger value="information" disabled>Information</TabsTrigger>
                        <TabsTrigger value="control">Control</TabsTrigger>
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
                                                <Badge variant={"default"}>
                                                    {serviceData?.status}
                                                </Badge>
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
                        </div>
                    </TabsContent>

                    <TabsContent value="information">
                        <Card>
                            <CardTitle className="p-6">
                                Informations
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
                                            <Badge variant={"default"}>
                                                {serviceData?.status}
                                            </Badge>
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
                    </TabsContent>

                    <TabsContent value="control">
                        <div className="grid gap-4 md:grid-cols-2">
                            <Card className="">
                                <CardTitle className="p-6">
                                    Controls
                                </CardTitle>
                                <CardContent>
                                    <div className="flex gap-4">
                                        <Button variant={"default"} onClick={() => startServiceById(project!.service_deploy_id!)}>
                                            Start
                                        </Button>
                                        <Button variant={"destructive"} onClick={() => stopServiceById(project!.service_deploy_id!)}>
                                            Stop
                                        </Button>
                                        <Button variant={"secondary"} onClick={() => restartServiceById(project!.service_deploy_id!)}>
                                            Restart
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    )
}

