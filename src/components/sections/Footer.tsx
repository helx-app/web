"use client"

import getServices from "@/lib/payload/getServices";
import { getServiceTags } from "@/lib/payload/getServiceTags";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

export default function Footer() {
    const { data: tags } = useQuery({
        queryKey: ["tags"],
        queryFn: () => getServiceTags(),
        staleTime: 60 * 1000
    })

    const { data: services } = useQuery({
        queryKey: ["services"],
        queryFn: () => getServices(),
        staleTime: 60 * 1000
    })

    return (
        <footer className="bg-black text-white py-10 mt-40 relative">
            <div className="container">
                <div className="grid lg:grid-cols-6 gap-10">
                    <div className="col-span-2 border-b pb-5 lg:border-b-0 lg:border-r border-white/30">
                        <h3 className="text-2xl">
                            Helx
                        </h3>
                        <p className="mt-5 pr-3">
                            Helx is a platform that allows you to deploy your self-hosted applications without any restrictions. Scale freely, build endlessly.
                        </p>
                    </div>
                    <div className="lg:border-r border-white/30">
                        <h3 className="text-2xl">Categories</h3>
                        <ul className="mt-5">
                            {tags?.slice(0, 9).sort(() => Math.random() - 0.5).map((tag) => (
                                <li key={tag.slug}>
                                    <Link className="capitalize" href={`/self-hosted?tag=${tag.slug}`}>{tag.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:border-r border-white/30">
                        <h3 className="text-2xl">Apps</h3>
                        <ul className="mt-5">
                            {services?.slice(0, 9).sort(() => Math.random() - 0.5).map((service) => (
                                <li key={service.slug}>
                                    <Link href={`/self-hosted/${service.slug}`}>{service.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:border-r border-white/30">
                        <h3 className="text-2xl">Legal</h3>
                        <ul className="mt-5">
                            <li>
                                <Link href="/privacy-policy">Privacy Policy</Link>
                            </li>
                            <li>
                                <Link href="/term-of-service">Term of Service</Link>
                            </li>
                            <li>
                                <Link href="/refund-policy">Refund Policy</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-2xl">About</h3>
                        <ul className="mt-5">
                            <li>
                                <Link href="mailto:help@cs.helx.app">Support Email: help@cs.helx.app</Link>
                            </li>
                            {/* <li>
                                <Link href="#">Twitter</Link>
                            </li>
                            <li>
                                <Link href="#">Facebook</Link>
                            </li>
                            <li>
                                <Link href="#">Instagram</Link>
                            </li> */}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/30 my-16">

                </div>

                <div className="mt-10">
                    <p>
                        &copy; {new Date().getFullYear()} Helx. All rights reserved.
                    </p>

                </div>
            </div>
        </footer>
    )
}