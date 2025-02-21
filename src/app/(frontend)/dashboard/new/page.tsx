"use client"

import { TopNav } from "@/components/dashboard/top-nav"
import { Card } from "@/components/ui/card"
import getServices from "@/lib/payload/getServices"
import { Media, Service } from "@/payload-types"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function NewProjectPage() {
    const [services, setServices] = useState<Service[]>([])

    useEffect(() => {
        (async () => {
            const services = await getServices()
            setServices(services)
        })()
    }, [])

    return (
        <div className="min-h-screen">
            <TopNav />

            <div className="container py-12 px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold mb-8">Create a New Project</h1>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {services.filter(service => service.available).map((service, index) => (
                        <Link href={`/dashboard/new/${service.slug}`} key={index}>
                            <Card className="p-4 flex gap-x-3 items-center cursor-pointer group">
                                <Image src={(service.icon as Media).url!} width={300} height={300} alt="" className="size-16 filter grayscale group-hover:grayscale-0 transition-all opacity-20 group-hover:opacity-100" />
                                <div>
                                    <h2 className="font-semibold text-xl">
                                        {service.name}
                                    </h2>
                                    <p className="mt-2 text-sm">
                                        {service.description}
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