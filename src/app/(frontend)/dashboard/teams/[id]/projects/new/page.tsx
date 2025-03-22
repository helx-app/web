"use client"

import Loading from "@/components/loading"
import { Card } from "@/components/ui/card"
import getServices from "@/lib/payload/getServices"
import { Media, Service } from "@/payload-types"
import { useQuery } from "@tanstack/react-query"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function NewProjectPage() {
    const params = useParams() as { id: string }
    const { data, isPending } = useQuery({
        queryKey: ["services"],
        queryFn: getServices
    })

    if (isPending) {
        return (
            <Loading />
        )
    }

    return (
        <div className="min-h-screen">
            <h1 className="text-3xl font-bold mb-8">Create a New Project</h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {data?.filter(service => service.available).map((service, index) => (
                    <Link href={`/dashboard/teams/${params.id}/projects/new/${service.slug}`} key={index}>
                        <Card className="p-4 flex gap-x-3 items-start cursor-pointer group h-full">
                            <div className="size-16 aspect-square flex items-center justify-center">
                                <Image src={(service.icon as Media).url!} width={300} height={300} alt="" className="w-16 h-auto filter grayscale group-hover:grayscale-0 transition-all opacity-20 group-hover:opacity-100" />
                            </div>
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
    )
}