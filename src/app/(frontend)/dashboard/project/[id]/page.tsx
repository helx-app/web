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
import { Tables } from "@/types/database.types"
import { SupabaseContext } from "@/context/SupabaseContext"
import { useParams } from "next/navigation"
import { Select, SelectContent, SelectTrigger } from "@/components/ui/select"
import { SelectValue } from "@radix-ui/react-select"
import { getServiceById, ResponseBody as ServiceGetResponseBody } from "@/lib/deployhub/services/get"
import { startServiceById } from "@/lib/deployhub/services/controls/start"
import { stopServiceById } from "@/lib/deployhub/services/controls/stop"
import { restartServiceById } from "@/lib/deployhub/services/controls/restart"
import Loading from "@/components/loading"
import { getServiceEnvs, ResponseBody as ServiceEnvsResponseBody } from "@/lib/deployhub/services/envs/get"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

const cleanUrl = (url: string) => url.replace(/:\d+$/, "");

export default function ProjectPage() {
    const { toast } = useToast()
    const params = useParams() as { id: string }
    const [activeTab, setActiveTab] = useState("applications")
    const [project, setProject] = useState<Tables<"projects"> | null>(null)
    const supabase = useContext(SupabaseContext)
    const [plans, setPlans] = useState<Tables<{ schema: 'payload' }, 'plan'>[] | []>([])
    const [services, setServices] = useState<Tables<{ schema: 'payload' }, 'service'>[] | []>([])
    const [loaded, setLoaded] = useState(false)
    const [domains, setDomains] = useState<Tables<"domains">[] | []>([])
    const [serviceData, setServiceData] = useState<ServiceGetResponseBody | null>(null)
    const [serviceEnvs, setServiceEnvs] = useState<ServiceEnvsResponseBody[] | []>([])

    useEffect(() => {
        if (!supabase) return

        const fetch = async () => {
            const [
                { data: projectData },
                { data: planData },
                { data: serviceData },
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
            ])

            setProject(projectData)
            setPlans(planData!)
            setServices(serviceData!)

            const [
                reqServiceData,
                reqServiceEnvs
            ] = await Promise.all([
                getServiceById(projectData?.service_deploy_id!),
                getServiceEnvs(projectData?.service_deploy_id!),
            ])

            setServiceData(reqServiceData)
            setServiceEnvs(reqServiceEnvs)
        }

        fetch()
            .catch((error) => {
                console.error(error)
            })
            .finally(() => {
                setLoaded(true)
            })
    }, [supabase])

    function start() {
        startServiceById(project!.service_deploy_id!)
            .then(() => {
                toast({
                    title: "Service started",
                    description: "Service has been started, please wait a few seconds for the service to be up and running.",
                })
            })
    }

    function stop() {
        stopServiceById(project!.service_deploy_id!)
            .then(() => {
                toast({
                    title: "Service stopped",
                    description: "Service has been stopped, please wait a few seconds for the service to be down.",
                })
            })
    }

    function restart() {
        restartServiceById(project!.service_deploy_id!)
            .then(() => {
                toast({
                    title: "Service restarted",
                    description: "Service has been restarted, please wait a few seconds for the service to be up and running.",
                })
            })
    }

    if (!loaded) {
        return <Loading />
    }

    return (
        <div className="min-h-screen">
            <header className="">
                <div className="">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <h1 className="text-3xl font-bold">{project!.name}</h1>
                            <Badge variant={plans.find(p => p.id === project!.plan_id)!.name === "Free" ? "secondary" : "default"} className="ml-2">
                                {plans.find(p => p.id === project!.plan_id)!.name}
                            </Badge>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href={services.find(s => s.id === project!.service_id)!.docs_url} target="blank">
                                <Button variant="outline" className="flex items-center gap-x-2">
                                    <ExternalLink className="h-4 w-4" />
                                    Documentation
                                </Button>
                            </Link>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="icon" disabled>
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

            <main className="mt-5">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="applications">Applications</TabsTrigger>
                        <TabsTrigger value="environments" disabled>Environments</TabsTrigger>
                        <TabsTrigger value="control">Control</TabsTrigger>
                        <TabsTrigger value="settings">Settings</TabsTrigger>
                    </TabsList>

                    <TabsContent value="applications" className="space-y-4">
                        <div className="grid gap-4 lg:grid-cols-2">
                            {serviceData?.applications.map((app) => (
                                <Card key={app.uuid}>
                                    <CardTitle className="p-6 capitalize flex justify-between items-center">
                                        {app.name}

                                        <Badge variant={"default"}>
                                            {app.status}
                                        </Badge>
                                    </CardTitle>
                                    <CardContent>
                                        <p>
                                            Created at: {new Date(app.created_at).toLocaleString()}
                                        </p>

                                        <dl className="mt-5 space-y-2">
                                            <div className="flex justify-between">
                                                <dt className="text-sm">Domain</dt>
                                                <dd className="text-sm font-medium">
                                                    <Link href={cleanUrl(app.fqdn)} target="blank" className="flex items-center">
                                                        <ExternalLink className="h-4 w-4 mr-1" />
                                                        Open
                                                    </Link>
                                                </dd>
                                            </div>
                                        </dl>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="environments">
                        <Card>
                            <CardTitle className="p-6">
                                Environments
                            </CardTitle>
                            <CardContent className="space-y-4">
                                {serviceEnvs.map((env) => (
                                    <div className="grid w-full items-center gap-1.5 lg:grid-cols-2" key={env.uuid}>
                                        <Label htmlFor={env.key}>
                                            {env.key}
                                        </Label>
                                        <Input type="text"
                                            id={env.key}
                                            placeholder={env.key}
                                            value={env.value}
                                            className=""
                                            onChange={(e) => {
                                                setServiceEnvs(prev => prev.map((item) =>
                                                    item.uuid === env.uuid ? { ...item, value: e.target.value } : item
                                                ))
                                            }
                                            } />
                                    </div>
                                ))}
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
                                        <Button variant={"default"} onClick={start}>
                                            Start
                                        </Button>
                                        <Button variant={"destructive"} onClick={stop}>
                                            Stop
                                        </Button>
                                        <Button variant={"secondary"} onClick={restart}>
                                            Restart
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="settings">
                        <div className="grid gap-4 md:grid-cols-2">
                            <Card className="">
                                <CardTitle className="p-6">
                                    Settings
                                </CardTitle>
                                <CardContent>
                                    <div className="grid w-full max-w-sm items-center gap-1.5">
                                        <Label htmlFor="projectName">Project name</Label>
                                        <Input type="text" id="projectName" placeholder="projectName" value={project?.name} readOnly />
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

