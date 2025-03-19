"use client"

import Aurora from "@/components/background/Aurora";
import { Navbar } from "@/components/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import getServices from "@/lib/payload/getServices";
import { getServiceTags } from "@/lib/payload/getServiceTags";
import { Media } from "@/payload-types";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";

export default function Page() {
    const tags = useQuery({
        queryKey: ["tags"],
        queryFn: () => getServiceTags()
    })
    const services = useQuery({
        queryKey: ["services"],
        queryFn: () => getServices()
    })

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
                    <Input placeholder="Search..." className="" />
                    <Select>
                        <SelectTrigger className="w-[280px]">
                            <SelectValue placeholder="Filter category" />
                        </SelectTrigger>
                        <SelectContent>
                            {tags.data?.map(t => (
                                <SelectItem key={t.id} value={t.name} className="capitalize">{t.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-10">
                    {services.data?.map(s => (
                        <div>
                            <Image src={(s.icon as Media).url!} width={200} height={200} alt={s.name} />
                            <div className="font-bold mt-5">{s.name}</div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    )
}