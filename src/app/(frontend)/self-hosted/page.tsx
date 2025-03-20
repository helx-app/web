"use client";

import Aurora from "@/components/background/Aurora";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/sections/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import getServices from "@/lib/payload/getServices";
import { getServiceTags } from "@/lib/payload/getServiceTags";
import { Media, ServiceTag } from "@/payload-types";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";

export default function Page() {
    const { data: tags = [] } = useQuery({
        queryKey: ["tags"],
        queryFn: getServiceTags,
        staleTime: 60 * 1000
    })

    const { data: services = [] } = useQuery({
        queryKey: ["services"],
        queryFn: getServices,
        staleTime: 60 * 1000
    })

    const [search, setSearch] = useState("");

    const router = useRouter();
    const searchParams = useSearchParams();

    const tagFilter = searchParams.get("tag");

    const filteredServices = useMemo(() => {
        return services.filter((service) => {
            const matchesSearch = service.name.toLowerCase().includes(search.toLowerCase());
            const matchesTag = !tagFilter || (service.tags as ServiceTag[]).some((tag) => tag.slug === tagFilter);
            return matchesSearch && matchesTag;
        });
    }, [services, search, tagFilter]);

    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString());
            params.set(name, value);
            return params.toString();
        },
        [searchParams]
    );

    const handleTagChange = useCallback(
        (value: string) => {
            if (value === "all") {
                router.push("?");
            } else {
                router.push("?" + createQueryString("tag", value));
            }
        },
        [router, createQueryString]
    );

    return (
        <main className="relative">
            <div className="absolute inset-0 overflow-hidden h-screen">
                <Aurora colorStops={["#cb1a41", "", "#cb1a41"]} amplitude={0.5} speed={1.5} />
            </div>

            <header className="absolute top-5 w-full z-10">
                <Navbar />
            </header>

            <section className="relative py-16 px-7 lg:px-6 container pt-32 min-h-screen gap-5">
                <div className="flex gap-x-3">
                    <Input
                        placeholder="Search..."
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Select onValueChange={handleTagChange}>
                        <SelectTrigger className="w-[280px] capitalize">
                            <SelectValue placeholder="Filter category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all" className="capitalize">
                                All
                            </SelectItem>
                            {tags
                                .slice()
                                .sort((a, b) => a.name.localeCompare(b.name))
                                .map((tag) => (
                                    <SelectItem key={tag.id} value={tag.slug} className="capitalize">
                                        {tag.name}
                                    </SelectItem>
                                ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-5 mt-10">
                    {filteredServices.map((service) => (
                        <Card key={service.id} className="pt-6">
                            <CardContent className="flex flex-col items-center">
                                <div className="size-16 aspect-square flex items-center justify-center">
                                    <Image
                                        src={(service.icon as Media).url!}
                                        width={200}
                                        height={200}
                                        alt={service.name}
                                    />
                                </div>
                                <h2 className="font-bold mt-5 text-center">{service.name}</h2>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}