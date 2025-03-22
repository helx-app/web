"use client"

import LiquidChrome from "@/components/LiquidChrome/LiquidChrome"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { SupabaseContext } from "@/context/SupabaseContext"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useContext, useTransition } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const formSchema = z.object({
    password: z.string(),
    confirmPassword: z.string()
})

export default function Page() {
    const supabase = useContext(SupabaseContext)
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            password: "",
            confirmPassword: ""
        }
    })
    const router = useRouter()
    const [isPending, startTransition] = useTransition()

    function onSubmit(value: z.infer<typeof formSchema>) {
        if (value.password !== value.confirmPassword) {
            return form.setError("confirmPassword", {
                message: "Passwords do not match."
            })
        }

        startTransition(async () => {
            const user = await supabase?.auth.updateUser({
                password: value.password
            })

            if (!user) {
                form.setError("password", {
                    message: "An error occurred."
                })

                return
            }

            if (user.data) {
                router.push("/sign-in")
            }

            if (user.error) {
                form.setError("password", {
                    message: user.error.message
                })
            }
        })
    }

    return (
        <main className="relative overflow-clip">
            <LiquidChrome className="w-full h-screen" interactive={false}
                baseColor={[.45, .1, .2]} />
            <section className="absolute top-0 left-0 h-full w-screen">
                <div className="container flex justify-center items-center min-h-screen">
                    <Card className="py-6 w-full max-w-md">
                        <CardTitle className="px-6">
                            Reset your password
                        </CardTitle>
                        <CardDescription className="px-6 mt-3">
                            Enter your new password.
                        </CardDescription>
                        <CardContent className="px-6 pt-6 pb-0">
                            <Form {...form} >
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                                    <FormField
                                        name="password"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Password</FormLabel>
                                                <FormControl>
                                                    <Input {...field} type="password" placeholder="Password" />
                                                </FormControl>
                                                <FormMessage {...field} />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="confirmPassword"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Confirm password</FormLabel>
                                                <FormControl>
                                                    <Input {...field} type="password" placeholder="Confirm password" />
                                                </FormControl>
                                                <FormMessage {...field} />
                                            </FormItem>
                                        )}
                                    />

                                    <Button disabled={isPending} type="submit" className="mt-6 w-full">
                                        Reset password
                                    </Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </main>
    )
}