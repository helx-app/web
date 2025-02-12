"use client"

import { TopNav } from "@/components/dashboard/top-nav"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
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

    // 2. Define a submit handler.
    function onSubmit(values: z.infer<typeof formSchema>) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(values)
    }

    return (
        <div className="min-h-screen">
            <TopNav />

            <div className="container max-w-xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold mb-8">Create a New Project</h1>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Project Name
                                    </FormLabel>
                                    <FormControl>
                                        <Input placeholder="My Awesome Project" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="repository"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Select Repository
                                    </FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a verified email to display" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="https://github.com/Vann-Dev/auto-commits">m@example.com</SelectItem>
                                            <SelectItem value="m@google.com">m@google.com</SelectItem>
                                            <SelectItem value="m@support.com">m@support.com</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="branch"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Select Branch
                                    </FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a verified email to display" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="https://github.com/Vann-Dev/auto-commits">m@example.com</SelectItem>
                                            <SelectItem value="m@google.com">m@google.com</SelectItem>
                                            <SelectItem value="m@support.com">m@support.com</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="border-t border-white/30" />

                        <FormField
                            control={form.control}
                            name="installCommand"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Install Command
                                    </FormLabel>
                                    <FormControl>
                                        <Input placeholder="npm i" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="buildCommand"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Build Command
                                    </FormLabel>
                                    <FormControl>
                                        <Input placeholder="npm run build" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="startCommand"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Start Command
                                    </FormLabel>
                                    <FormControl>
                                        <Input placeholder="npm start" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="port"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Project Port
                                    </FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="3000" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button type="submit" className="w-full">
                            Create Project
                        </Button>
                    </form>
                </Form>
            </div>
        </div>
    )
}