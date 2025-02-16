"use client"

import { TopNav } from "@/components/dashboard/top-nav"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

export default function NewProjectPage() {
    return (
        <div className="min-h-screen">
            <TopNav />

            <div className="container py-12 px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold mb-8">Create a New Project</h1>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {Array.from({ length: 10 }).map((_, index) => (
                        <Link href={"/dashboard/new/authentik"} key={index}>
                            <Card className="p-4 flex gap-x-3 items-center cursor-pointer group">
                                <Image src="/icons/authentik.png" width={300} height={300} alt="" className="size-16 filter grayscale group-hover:grayscale-0 transition-all opacity-20 group-hover:opacity-100" />
                                <div>
                                    <h2 className="font-semibold text-xl">
                                        Authentik
                                    </h2>
                                    <p className="mt-2 text-sm">
                                        An open-source Identity Provider, focused on flexibility and versatility.
                                    </p>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}