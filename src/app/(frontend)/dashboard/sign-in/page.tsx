"use client";

import LiquidChrome from "@/components/LiquidChrome/LiquidChrome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image";
import Link from "next/link";

export default function Page() {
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

                <div className="mt-10">
                    <div className="grid w-full items-center gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input className="w-full" type="email" id="email" placeholder="Email" />
                    </div>
                    <div className="grid w-full items-center gap-2 mt-5">
                        <Label htmlFor="password">Password</Label>
                        <Input className="w-full" type="password" id="password" placeholder="Password" />
                    </div>
                    <Link href="/dashboard/forgot-password" className="text-xs mt-5 underline opacity-70">
                        Forgot password?
                    </Link>

                    <div className="my-10 border-t border-white/10">

                    </div>

                    <div className="grid gap-5">
                        <Button className="w-full" variant={"outline"}>
                            Sign in with GitHub
                        </Button>
                        <Button className="w-full" variant={"outline"}>
                            Sign in with Google
                        </Button>

                        <Button className="w-full">
                            Sign in
                        </Button>
                    </div>

                    <div>
                        <p className="mt-5 text-xs text-center">
                            Don't have an account? <Link href="/dashboard/sign-up" className="font-semibold underline">Sign up</Link>
                        </p>
                    </div>
                </div>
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