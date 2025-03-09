"use client"

import { useContext, useEffect, useState } from "react"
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
import { SupabaseContext } from "@/context/SupabaseContext"
import { useToast } from "@/hooks/use-toast"
import { Card } from "@/components/ui/card"
import getPlans from "@/lib/payload/getPlans"
import { Plan, Server, Service } from "@/payload-types"
import getServers from "@/lib/payload/getServers"
import { createService } from "@/lib/deployhub/services/create"
import { useParams, useRouter } from "next/navigation"
import { getServiceBySlug } from "@/lib/payload/getServices"
import { SessionContext } from "@/context/SessionContext"
import { createProject } from "@/lib/api/projects"

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Project name must be at least 2 characters."
    }).max(50),
    plan: z.string().nonempty({
        message: "Please select a plan."
    }),
    location: z.string().nonempty({
        message: "Please select a location."
    }),
})

export default function NewProjectPage() {
    const { toast } = useToast()
    const supabase = useContext(SupabaseContext)
    const [plans, setPlans] = useState<Plan[]>([])
    const [servers, setServers] = useState<Server[]>([])
    const params = useParams() as { id: string }
    const [serviceData, setServiceData] = useState<Service | null>(null)
    const router = useRouter()
    const session = useContext(SessionContext)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            plan: "",
            location: ""
        },
    })

    useEffect(() => {
        (async () => {
            const service = await getServiceBySlug(params.id)

            if (!service) {
                return router.push("/dashboard")
            }

            setServiceData(service)
        })()
    }, [])

    async function onSubmit(values: z.infer<typeof formSchema>) {
        if (!session) return

        await createProject(session.access_token, {
            name: values.name,
            plan_id: parseInt(values.plan),
            server_id: parseInt(values.location),
            service_id: serviceData!.id,
            type: serviceData!.slug
        }).then(() => {
            router.push("/dashboard")
            toast({
                title: "Project created",
                description: "Your project has been created successfully.",
            })
        }).catch((error) => {
            toast({
                title: "An error occurred",
                description: error.message,
            })
        })
    }

    useEffect(() => {
        (async () => {
            const plans = await getPlans()
            setPlans(plans)

            const servers = await getServers()
            setServers(servers)
        })()
    }, [])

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
                            name="plan"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Plan</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={plans.length === 0}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a plan" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {plans.map((plan) => (
                                                <SelectItem key={plan.id} value={plan.id.toString()} className="cursor-pointer">
                                                    {plan.name} - ${plan.price}/month
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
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
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={servers.length === 0}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a location" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {servers.map((server) => (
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
                        <Button type="submit" className="w-full">
                            Create Project
                        </Button>
                    </form>
                </Form>
            </Card>
        </div>
    )
}