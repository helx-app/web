"use client";

import LiquidChrome from "@/components/LiquidChrome/LiquidChrome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SupabaseContext } from "@/context/SupabaseContext";
import Image from "next/image";
import Link from "next/link";
import { useContext, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Form, FormField, FormLabel, FormItem, FormMessage, FormControl } from "@/components/ui/form";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
    email: z.string()
        .email({
            message: "Invalid email address.",
        }),
    password: z
        .string().min(8, {
            message: "Password must be at least 8 characters.",
        })
        .regex(/(?=.*[0-9])/, {
            message: "Password must contain a number.",
        })
        .regex(/(?=.*[A-Z])/, {
            message: "Password must contain an uppercase letter.",
        })
})

export default function Page() {
    const { toast } = useToast();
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
            const user = await supabase?.auth.signUp({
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
                form.reset()
                toast({
                    title: "Account created",
                    description: "Check your email for a confirmation link.",
                })
            }
        })
    }

    return (
        <main className="grid md:grid-cols-2 lg:grid-cols-3">
            <div className="py-10 px-10">
                <div className="flex gap-x-3 items-center">
                    <Image src="/logo.png" width={100} height={100} alt="logo" className="size-10" />
                    <p className="font-ibmPlexSerif text-xl">
                        Helx
                    </p>
                </div>

                <h1 className="font-semibold text-4xl mt-10">
                    Get started
                </h1>
                <p className="mt-3">
                    Create an account to get started.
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
                                </FormItem>
                            )}
                        />

                        <div className="my-10 border-t border-white/10">

                        </div>

                        <div className="grid gap-5">
                            <Button className="w-full" disabled variant={"outline"}>
                                Sign up with GitHub
                            </Button>
                            <Button className="w-full" disabled variant={"outline"}>
                                Sign up with Google
                            </Button>

                            <Button disabled={isPending} className="w-full" type="submit">
                                Sign up
                            </Button>
                        </div>

                        <div>
                            <p className="mt-5 text-xs text-center">
                                Already have an account? <Link href="sign-in" className="font-semibold underline">Sign in</Link>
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