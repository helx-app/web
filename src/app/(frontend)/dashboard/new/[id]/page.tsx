"use client"

import { TopNav } from "@/components/dashboard/top-nav"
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
import { createApplication } from "@/lib/deployhub/applications/create"
import { createProject } from "@/lib/deployhub/projects/create"
import { useToast } from "@/hooks/use-toast"
import { Label } from "@/components/ui/label"
import { usePathname, useRouter } from "next/navigation"
import { refreshToken } from "@/lib/github/token"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Project name must be at least 2 characters."
    }).max(50),
    repository: z.string()
        .min(1, {
            message: "Repository URL is required."
        }).url(),
    branch: z.string()
        .min(1, {
            message: "Branch is required."
        }),
    installCommand: z.string()
        .min(1, {
            message: "Install command is required."
        }),
    buildCommand: z.string()
        .min(1, {
            message: "Build command is required."
        }),
    startCommand: z.string()
        .min(1, {
            message: "Start command is required."
        }),
    port: z.string()
        .min(1, {
            message: "Port is required."
        }),
})

export default function NewProjectPage() {
    const { toast } = useToast()
    const [supabase] = useContext(SupabaseContext)
    const router = useRouter()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            repository: "",
            branch: "",
            installCommand: "",
            buildCommand: "",
            startCommand: "",
            port: "3000",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        const user = await supabase?.auth.getUser()

        if (!user?.data.user?.id) {
            return toast({
                title: "Error",
                description: "User ID not found.",
            })
        }

        const project = await createProject({
            name: `${values.name} - ${user?.data.user?.id}`,
            description: "",
        })

        await supabase?.from("projects").insert({
            name: values.name,
            user_id: user?.data.user?.id,
            project_id: project.uuid,
        })
    }

    return (
        <div className="min-h-screen">
            <TopNav />

            <div className="container max-w-xl py-12 px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold mb-8">Create a New Project</h1>


            </div>
        </div>
    )
}