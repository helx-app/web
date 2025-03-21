"use client";

import LiquidChrome from "@/components/LiquidChrome/LiquidChrome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image";
import Link from "next/link";
import { createClient } from '@supabase/supabase-js'
import { useContext, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Form, FormField, FormLabel, FormItem, FormMessage, FormControl, FormDescription } from "@/components/ui/form";
import { SupabaseContext } from "@/context/SupabaseContext";
import { useRouter } from "next/navigation";

const formSchema = z.object({
    email: z.string()
        .email({
            message: "Invalid email address.",
        }),
    password: z
        .string().min(1, {
            message: "Password must be added.",
        })
})

export default function Page() {
    const router = useRouter();
    const supabase = useContext(SupabaseContext);
    const [isPending, startTransition] = useTransition();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        startTransition(async () => {
            const user = await supabase?.auth.signInWithPassword({
                email: values.email,
                password: values.password,
            })

            if (!user) {
                form.setError("email", {
                    message: "An error occurred."
                })

                return
            }

            if (user.error) {
                form.setError("email", {
                    message: user.error.message
                })
            }

            if (!user.error) {
                router.push("/dashboard")
            }
        })
    }

    return (
        <main className="grid md:grid-cols-2 lg:grid-cols-3">
            <div className="py-10 px-10 overflow-y-auto">
                <div className="flex gap-x-3 items-center">
                    <Image src="/logo.png" width={100} height={100} alt="logo" className="size-10" />
                    <p className="font-ibmPlexSerif text-xl">
                        Helx
                    </p>
                </div>
                <h1 className="font-semibold text-4xl mt-10">
                    Sign in
                </h1>
                <p className="mt-3">
                    Sign in to your account to continue.
                </p>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="mt-10">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input {...field} type="text" placeholder="Email" />
                                    </FormControl>
                                    <FormMessage {...field} />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem className="mt-5">
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input {...field} type="password" placeholder="Password" />
                                    </FormControl>
                                    <FormMessage {...field} />
                                    <FormDescription>
                                        <Link href="forgot-password" className="text-xs mt-5 underline opacity-70">
                                            Forgot password?
                                        </Link>
                                    </FormDescription>
                                </FormItem>
                            )}
                        />

                        <div className="my-10 border-t border-white/10">

                        </div>

                        <div className="grid gap-5">
                            <Button className="w-full" disabled variant={"outline"}>
                                Sign in with GitHub
                            </Button>
                            <Button className="w-full" disabled variant={"outline"}>
                                Sign in with Google
                            </Button>

                            <Button disabled={isPending} className="w-full" type="submit">
                                Sign in
                            </Button>
                        </div>

                        <div>
                            <p className="mt-5 text-xs text-center">
                                Don't have an account? <Link href="sign-up" className="font-semibold underline">Sign up</Link>
                            </p>
                        </div>
                    </form>
                </Form>
            </div>
            <aside className="hidden md:block lg:col-span-2 bg-foreground h-screen overflow-clip">
                <LiquidChrome
                    interactive={false}
                    baseColor={[.45, .1, .2]}
                />
            </aside>
        </main>
    )
}