"use client"

import { useContext, useEffect, useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { useToast } from "@/hooks/use-toast"
import { Card } from "@/components/ui/card"
import { Service } from "@/payload-types"
import getServers from "@/lib/payload/getServers"
import { useParams, useRouter } from "next/navigation"
import { getServiceBySlug } from "@/lib/payload/getServices"
import { SessionContext } from "@/context/SessionContext"
import { createProject } from "@/lib/api/projects"
import { useQuery } from "@tanstack/react-query"
import Loading from "@/components/loading"

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Project name must be at least 2 characters."
    }).max(50),
    location: z.string().nonempty({
        message: "Please select a location."
    }),
})

export default function NewProjectPage() {
    const { toast } = useToast()
    const params = useParams() as { serviceId: string, id: string }
    const router = useRouter()
    const session = useContext(SessionContext)
    const servers = useQuery({
        queryKey: ["servers"],
        queryFn: getServers,
    })

    const service = useQuery({
        queryKey: ["service", params.serviceId],
        queryFn: () => getServiceBySlug(params.serviceId),
    })

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            location: ""
        },
    })

    const [createProjectPending, startCreateProjectTransition] = useTransition()

    function onSubmit(values: z.infer<typeof formSchema>) {
        if (!session) return

        startCreateProjectTransition(async () => {
            try {
                await createProject(session.access_token, {
                    name: values.name,
                    server_id: parseInt(values.location),
                    service_id: service.data!.id,
                    type: service.data!.slug,
                    team_id: params.id
                })

                router.push("/dashboard")
                toast({
                    title: "Project created",
                    description: "Your project has been created successfully.",
                })
            } catch {
                toast({
                    title: "An error occurred",
                    description: "An error occurred while creating your project.",
                })
            }
        })
    }

    if (service.isPending) {
        return (
            <Loading />
        )
    }

    return (
        <div className="min-h-screen">
            <Card className="p-6 max-w-xl">
                <h1 className="text-3xl font-bold mb-8">Create a New Project</h1>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Project Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="My cool project xD" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        You can change this later.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="location"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Location</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={servers.isPending}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a location" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {!servers.isPending && servers.data!.map((server) => (
                                                <SelectItem key={server.id} value={server.id.toString()} className="cursor-pointer" disabled={!server.available}>
                                                    {server.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button disabled={createProjectPending} type="submit" className="w-full">
                            Create Project
                        </Button>
                    </form>
                </Form>
            </Card>
        </div>
    )
}