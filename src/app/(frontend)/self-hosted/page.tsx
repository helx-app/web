"use client"

import Aurora from "@/components/background/Aurora";
import { Navbar } from "@/components/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import getServices from "@/lib/payload/getServices";
import { getServiceTags } from "@/lib/payload/getServiceTags";
import { Media, ServiceTag } from "@/payload-types";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";

export default function Page() {
    const tags = useQuery({
        queryKey: ["tags"],
        queryFn: () => getServiceTags()
    })
    const services = useQuery({
        queryKey: ["services"],
        queryFn: () => getServices()
    })
    const [search, setSearch] = useState("")

    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    console.log(searchParams.get("tag"))

    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString())
            params.set(name, value)

            return params.toString()
        },
        [searchParams]
    )

    return (
        <main className="relative">
            <div className="absolute inset-0 overflow-hidden h-screen">
                <Aurora colorStops={["#cb1a41", "", "#cb1a41"]} amplitude={.5} speed={1.5} />
            </div>

            <header className="absolute top-5 w-full z-10">
                <Navbar />
            </header>

            <section className="relative py-16 px-7 lg:px-6 container pt-32 min-h-screen gap-5">
                <div className="flex gap-x-3">
                    <Input placeholder="Search..." className="" onChange={(e) => setSearch(e.target.value)} />
                    <Select onValueChange={(value) => {
                        if (value === "all") {
                            router.push(pathname + "?")
                        } else {
                            router.push(pathname + "?" + createQueryString("tag", value))
                        }
                    }}>
                        <SelectTrigger className="w-[280px] capitalize">
                            <SelectValue placeholder="Filter category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all" className="capitalize">All</SelectItem>
                            {tags.data
                                ?.slice()
                                .sort((a, b) => a.name.localeCompare(b.name))
                                .map(t => (
                                    <SelectItem key={t.id} value={t.slug} className="capitalize">{t.name}</SelectItem>
                                ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-5 mt-10">
                    {services.data?.filter(s => {
                        const tagFilter = searchParams.get("tag");
                        return s.name.toLowerCase().includes(search.toLowerCase()) &&
                            (!tagFilter || (s.tags as ServiceTag[]).some(t => t.slug === tagFilter));
                    }).map(s => (
                        <Card key={s.id} className="pt-6">
                            <CardContent className="flex flex-col items-center">
                                <div className="size-16 aspect-square flex items-center justify-center">
                                    <Image src={(s.icon as Media).url!} width={200} height={200} alt={s.name} />
                                </div>
                                <h2 className="font-bold mt-5 text-center">{s.name}</h2>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </main>
    )
}