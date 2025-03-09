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
import { useParams, useRouter } from "next/navigation"
import { Select, SelectContent, SelectTrigger } from "@/components/ui/select"
import { SelectValue } from "@radix-ui/react-select"
import { getServiceById, ResponseBody as ServiceGetResponseBody } from "@/lib/deployhub/services/get"
import { startServiceById } from "@/lib/deployhub/services/controls/start"
import { stopServiceById } from "@/lib/deployhub/services/controls/stop"
import { restartServiceById } from "@/lib/deployhub/services/controls/restart"
import Loading from "@/components/loading"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { SessionContext } from "@/context/SessionContext"
import { deleteProject, getOneProjects, GetOneProjectsData, updateProject } from "@/lib/api/projects"
import { EnvsData, getService, getServiceEnvs, ServiceData } from "@/lib/api/services"
import { timeAgo } from "@/lib/common/time"

const cleanUrl = (url: string) => url.replace(/:\d+$/, "");

export default function ProjectPage() {
    const router = useRouter()
    const { toast } = useToast()
    const params = useParams() as { id: string }
    const [activeTab, setActiveTab] = useState("applications")
    const [project, setProject] = useState<GetOneProjectsData | null>(null)
    const supabase = useContext(SupabaseContext)
    const [loaded, setLoaded] = useState(false)
    const [serviceData, setServiceData] = useState<ServiceData | null>(null)
    const [serviceEnvs, setServiceEnvs] = useState<EnvsData[] | []>([])
    const session = useContext(SessionContext)

    useEffect(() => {
        if (!supabase || !session) return

        const fetch = async () => {
            const [
                { data: projectData },
            ] = await Promise.all([
                getOneProjects(session.access_token, params.id),
            ])

            setProject(projectData)

            const [
                { data: reqServiceData, statusCode: serviceStatusCode },
                { data: reqServiceEnvs, statusCode: envStatusCode },
            ] = await Promise.all([
                getService(session.access_token, projectData?.service_deploy_id!),
                getServiceEnvs(session.access_token, projectData?.service_deploy_id!),
            ])

            if (serviceStatusCode !== 200) {
                throw new Error("Service not found")
            }

            if (envStatusCode !== 200) {
                throw new Error("Environments not found")
            }

            setServiceData(reqServiceData)
            setServiceEnvs(reqServiceEnvs)
        }

        fetch()
            .catch((error) => {
                toast({
                    title: "Failed to fetch project",
                    description: "Failed to fetch project data, please try again later.",
                })
            })
            .finally(() => {
                setLoaded(true)
            })
    }, [supabase, session])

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

    function updateProjectAction() {
        updateProject(session!.access_token, params.id, {
            name: project!.name,
        })
            .then(({ statusCode }) => {
                if (statusCode === 200) {
                    return toast({
                        title: "Project updated",
                        description: "Project has been updated successfully.",
                    })
                }

                throw new Error("Failed to update project")
            }).catch((error) => {
                toast({
                    title: "Failed to update project",
                    description: "Failed to update project data, please try again later.",
                })
            })
    }

    function deleteProjectAction() {
        deleteProject(session!.access_token, params.id)
            .then(({ success }) => {
                if (!success) {
                    throw new Error("Failed to delete project")
                }

                toast({
                    title: "Project deleted",
                    description: "Project has been deleted successfully.",
                })

                router.push("/dashboard")
            }).catch((error) => {
                toast({
                    title: "Failed to delete project",
                    description: "Failed to delete project data, please try again later.",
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
                            <Badge variant={project?.plan.name === "Free" ? "secondary" : "default"} className="ml-2">
                                {project?.plan.name}
                            </Badge>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href={project?.service.docs_url!} target="blank">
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
                        <TabsTrigger value="environments">Environments</TabsTrigger>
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
                                        <dl className="mb-5 space-y-2">
                                            <div className="flex justify-between">
                                                <dt className="text-sm">Link</dt>
                                                <dd className="text-sm font-medium">
                                                    <Link href={cleanUrl(app.fqdn)} target="blank" className="flex items-center">
                                                        <ExternalLink className="h-4 w-4 mr-1" />
                                                        Open
                                                    </Link>
                                                </dd>
                                            </div>
                                        </dl>
                                        <div className="flex items-center justify-end text-sm text-muted-foreground">
                                            <Clock className="h-4 w-4 mr-1" />
                                            <span>
                                                {timeAgo(app.created_at)}
                                            </span>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="environments">
                        <Card className="max-w-xl">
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
                        <Card className="max-w-xl">
                            <CardTitle className="p-6">
                                Controls
                            </CardTitle>
                            <CardContent>
                                <div className="flex gap-4">
                                    <Button variant={"default"} onClick={start} disabled={serviceData?.status.includes("running")}>
                                        Start
                                    </Button>
                                    <Button variant={"destructive"} onClick={stop} disabled={!serviceData?.status.includes("running")}>
                                        Stop
                                    </Button>
                                    <Button variant={"secondary"} onClick={restart}>
                                        Restart
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="settings">
                        <Card className="max-w-xl">
                            <CardTitle className="p-6">
                                Settings
                            </CardTitle>
                            <CardContent className="space-y-4">
                                <div className="grid lg:grid-cols-2 w-full items-center gap-1.5">
                                    <Label htmlFor="projectName">Project name</Label>
                                    <Input
                                        type="text"
                                        id="projectName"
                                        placeholder="Project name"
                                        value={project?.name}
                                        onChange={(e) => setProject(prev => ({ ...prev!, name: e.target.value }))}
                                    />
                                </div>

                                <Button variant="default" className="w-full" onClick={updateProjectAction}>
                                    Save
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="max-w-xl mt-10">
                            <CardTitle className="p-6">
                                Danger zone
                            </CardTitle>
                            <CardContent className="space-y-4">
                                <Button variant="default" className="w-full" onClick={deleteProjectAction}>
                                    Delete project
                                </Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    )
}

