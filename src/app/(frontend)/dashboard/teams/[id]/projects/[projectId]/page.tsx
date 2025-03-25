"use client"

import { useContext, useEffect, useState, useTransition } from "react"
import Link from "next/link"
import { Clock, MoreVertical, ExternalLink } from "lucide-react"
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
import { SupabaseContext } from "@/context/SupabaseContext"
import { useParams, useRouter } from "next/navigation"
import Loading from "@/components/loading"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { SessionContext } from "@/context/SessionContext"
import { deleteProject, getOneProjects, GetOneProjectsData, updateProject } from "@/lib/api/projects"
import { EnvsData, getService, getServiceEnvs, restartService, ServiceData, startService, stopService } from "@/lib/api/services"
import { timeAgo } from "@/lib/common/time"
import { useMutation, useQuery } from "@tanstack/react-query"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

const cleanUrl = (url: string) => url.replace(/:\d+$/, "");

const serviceFormSchema = z.object({
    name: z.string().min(2, {
        message: "Project name must be at least 2 characters."
    }).max(50),
})

export default function ProjectPage() {
    const router = useRouter()
    const { toast } = useToast()
    const params = useParams() as { projectId: string }
    const [activeTab, setActiveTab] = useState("applications")
    const supabase = useContext(SupabaseContext)
    const session = useContext(SessionContext)

    const project = useQuery({
        queryKey: ["project", params.projectId],
        queryFn: () => getOneProjects(session!.access_token, params.projectId),
        enabled: !!session && !!supabase,
    })

    const serviceData = useQuery({
        queryKey: ["service", project.data?.data.service_id],
        queryFn: () => getService(session!.access_token, project.data?.data.service_deploy_id!),
        enabled: project.isSuccess && !!session && !!supabase,
    })

    const serviceEnvs = useQuery({
        queryKey: ["serviceEnvs", project.data?.data.service_deploy_id],
        queryFn: () => getServiceEnvs(session!.access_token, project.data?.data.service_deploy_id!),
        enabled: project.isSuccess && !!session && !!supabase,
    })

    const mutateServiceEnv = useMutation({
        mutationKey: ["serviceEnvs", project.data?.data.service_deploy_id],
        mutationFn: () => getServiceEnvs(session!.access_token, project.data?.data.service_deploy_id!),
    })

    const serviceForm = useForm<z.infer<typeof serviceFormSchema>>({
        resolver: zodResolver(serviceFormSchema),
    })

    const [controlIsPending, startControlTransition] = useTransition()

    function start() {
        startControlTransition(async () => {
            try {
                await startService(session!.access_token, project!.data!.data.service_deploy_id!)
                toast({
                    title: "Service started",
                    description: "Service has been started, please wait a few seconds for the service to be up and running.",
                })
            }
            catch {
                toast({
                    title: "Failed to start service",
                    description: "Failed to start service, please try again later.",
                })
            }
        })
    }

    function stop() {
        startControlTransition(async () => {
            try {
                await stopService(session!.access_token, project!.data!.data.service_deploy_id!)
                toast({
                    title: "Service stopped",
                    description: "Service has been stopped, please wait a few seconds for the service to be stopped.",
                })
            }
            catch {
                toast({
                    title: "Failed to stop service",
                    description: "Failed to stop service, please try again later.",
                })
            }
        })
    }

    function restart() {
        startControlTransition(async () => {
            try {
                await restartService(session!.access_token, project!.data!.data.service_deploy_id!)
                toast({
                    title: "Service restarted",
                    description: "Service has been restarted, please wait a few seconds for the service to be restarted.",
                })
            }
            catch {
                toast({
                    title: "Failed to restart service",
                    description: "Failed to restart service, please try again later.",
                })
            }
        })
    }

    const [updateProjectPending, startUpdateProjectTransition] = useTransition()

    function updateProjectAction(values: z.infer<typeof serviceFormSchema>) {
        startUpdateProjectTransition(async () => {
            try {
                const { statusCode } = await updateProject(session!.access_token, params.projectId, {
                    name: values.name,
                })

                if (statusCode === 200) {
                    toast({
                        title: "Project updated",
                        description: "Project has been updated successfully.",
                    })
                } else {
                    toast({
                        title: "Failed to update project",
                        description: "Failed to update project data, please try again later.",
                    })
                }
            } catch {
                toast({
                    title: "Failed to update project",
                    description: "Failed to update project data, please try again later.",
                })
            }
        })
    }

    const [deleteProjectPending, startDeleteProjectTransition] = useTransition()

    function deleteProjectAction() {
        startDeleteProjectTransition(async () => {
            try {
                const success = await deleteProject(session!.access_token, params.projectId)

                if (!success) {
                    throw new Error("Failed to delete project")
                }

                router.push("/dashboard")
            } catch {
                toast({
                    title: "Failed to delete project",
                    description: "Failed to delete project data, please try again later.",
                })
            }
        })
    }

    if (
        project.isPending ||
        serviceData.isPending ||
        serviceEnvs.isPending
    ) {
        return <Loading />
    }

    return (
        <main className="min-h-screen">
            <header className="">
                <div className="">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <h1 className="text-3xl font-bold">{project!.data?.data.name}</h1>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href={project?.data?.data.service.docs_url!} target="blank">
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
                            {serviceData?.data?.data.applications.map((app) => (
                                <Card key={app.uuid}>
                                    <CardTitle className="p-6 capitalize flex justify-between items-center">
                                        {app.name}

                                        <Badge variant={"default"}>
                                            {app.status}
                                        </Badge>
                                    </CardTitle>
                                    <CardContent>
                                        {app.fqdn && (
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
                                        )}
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
                                {serviceEnvs.data?.data.map((env) => (
                                    <div className="grid w-full items-center gap-1.5 lg:grid-cols-2" key={env.uuid}>
                                        <Label htmlFor={env.key}>
                                            {env.key}
                                        </Label>
                                        <Input type="text"
                                            id={env.key}
                                            placeholder={env.key}
                                            value={env.value}
                                            className=""
                                            readOnly
                                        // onChange={(e) => {
                                        //     setServiceEnvs(prev => prev.map((item) =>
                                        //         item.uuid === env.uuid ? { ...item, value: e.target.value } : item
                                        //     ))
                                        // }} 
                                        />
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
                                    <Button variant={"default"} onClick={start} disabled={serviceData?.data?.data.status.toLowerCase().includes("running") || controlIsPending}>
                                        Start
                                    </Button>
                                    <Button variant={"destructive"} onClick={stop} disabled={!serviceData?.data?.data.status.toLowerCase().includes("running") || controlIsPending}>
                                        Stop
                                    </Button>
                                    <Button variant={"secondary"} onClick={restart} disabled={controlIsPending}>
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
                                <Form {...serviceForm}>
                                    <form onSubmit={serviceForm.handleSubmit(updateProjectAction)} className="space-y-4">
                                        <FormField
                                            name="name"
                                            defaultValue={project.data?.data.name}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Project name</FormLabel>
                                                    <FormControl>
                                                        <Input {...field} type="text" placeholder="Project name" />
                                                    </FormControl>
                                                    <FormMessage {...field} />
                                                </FormItem>
                                            )}
                                        />

                                        <Button type="submit" variant="default" className="w-full" disabled={updateProjectPending}>
                                            Save
                                        </Button>
                                    </form>
                                </Form>

                            </CardContent>
                        </Card>

                        <Card className="max-w-xl mt-10">
                            <CardTitle className="p-6">
                                Danger zone
                            </CardTitle>
                            <CardContent className="space-y-4">
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="default" className="w-full">
                                            Delete project
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>
                                                Are you sure?
                                            </AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action cannot be undone. This will permanently delete the project and all of its data.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel asChild>
                                                <Button variant="default" className="w-full">
                                                    Cancel
                                                </Button>
                                            </AlertDialogCancel>
                                            <Button variant="destructive" className="w-full" onClick={deleteProjectAction} disabled={deleteProjectPending}>
                                                Yes, delete project
                                            </Button>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>
        </main>
    )
}

