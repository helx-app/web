"use client"

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { SessionContext } from "@/context/SessionContext";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import LiquidChrome from "@/components/LiquidChrome/LiquidChrome";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useMutation, useQuery } from "@tanstack/react-query";
import { postTeam } from "@/lib/api/teams";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useContext, useTransition } from "react";
import { PlansContext } from "@/context/PlansContext";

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

export default function CreateFirstTeam() {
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
            const result = await postTeam(session?.access_token, {
                plan_id: parseInt(values.planId),
                team_name: values.name,
            })

            router.push(result.data.payment_link)
        })
    }

    return (
        <main className="relative overflow-clip">
            <LiquidChrome className="w-full h-screen absolute top-0 z-0" interactive={false}
                baseColor={[.45, .1, .2]} />
            <section className="flex items-center justify-center h-screen container relative z-10">
                <Card className="pt-6 w-full max-w-md">
                    <CardTitle className="px-6">
                        Let's create your first team
                    </CardTitle>
                    <CardDescription className="px-6 mt-2">
                        Teams are a great way to organize your projects. Create a team to get started.
                    </CardDescription>
                    <CardContent className="mt-5">
                        <Form {...form} >
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                                <FormField
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Team name</FormLabel>
                                            <FormControl>
                                                <Input {...field} type="text" placeholder="Team name" />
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
                                                    {plans.map((plan, index) => (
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
                                <Button disabled={isPending} className="w-full" type="submit">
                                    Start Free for 7 Days
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </section>
        </main>
    )
}