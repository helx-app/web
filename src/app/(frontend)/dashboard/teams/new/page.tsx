"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PlansContext } from "@/context/PlansContext"
import { SessionContext } from "@/context/SessionContext"
import { postTeam } from "@/lib/api/teams"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useContext, useTransition } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const formSchema = z.object({
    name: z.string()
        .min(3, {
            message: "Team name must be at least 3 characters.",
        }),
    planId: z.string()
        .nonempty({
            message: "Please select a plan.",
        }),
})

export default function Page() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            planId: "",
        },
    })
    const plans = useContext(PlansContext)
    const session = useContext(SessionContext)
    const router = useRouter()

    const [isPending, startTransition] = useTransition()

    function onSubmit(values: z.infer<typeof formSchema>) {
        if (!session?.access_token) {
            return
        }

        startTransition(async () => {
            await postTeam(session?.access_token, {
                plan_id: parseInt(values.planId),
                team_name: values.name,
            })

            router.push(`/dashboard/teams`)
        })

    }

    return (
        <main>
            <h1 className="text-3xl font-bold mb-8">
                Create a New Team
            </h1>

            <Card className="pt-6 max-w-md">
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Team Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input placeholder="My cool team" {...field} />
                                        </FormControl>
                                        <FormMessage {...field} />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                name="planId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Plan
                                        </FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a plan" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {plans.filter((plan) => plan.name.toLowerCase() === "free").map((plan, index) => (
                                                    <SelectItem key={index} value={plan.id.toString()} className="cursor-pointer">
                                                        {plan.name} - {plan.price}$/month
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage {...field} />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="mt-5" disabled={isPending}>
                                Create Team
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </main>
    )
}