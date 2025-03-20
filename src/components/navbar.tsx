"use client"

import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import Image from "next/image"
import { Card, CardContent } from "./ui/card"
import { Menu } from "lucide-react"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer"
import { SupabaseContext } from "@/context/SupabaseContext"
import { useQuery } from "@tanstack/react-query"
import { getServiceTags } from "@/lib/payload/getServiceTags"

export function Navbar() {
    const tags = useQuery({
        queryKey: ["tags"],
        queryFn: () => getServiceTags()
    })

    const links: {
        title: string;
        href: string | null;
        links: {
            title: string;
            href: string;
            description: string;
        }[]
    }[] = [
            {
                title: "Self-hosted",
                href: "/self-hosted",
                links: tags.data?.sort(() => 0.5 - Math.random()).slice(0, 9).map(t => ({
                    title: t.name,
                    href: `/self-hosted?tag=${t.slug}`,
                    description: ""
                })) || [{
                    title: "Loading...",
                    href: "/self-hosted",
                    description: ""
                }]
            },
            {
                title: "Pricing",
                href: "/pricing",
                links: [],
            },
            {
                title: "Blog",
                href: "/blog",
                links: [],
            },
            // {
            //     title: "Roadmap",
            //     href: "/roadmap",
            //     links: [],
            // }
        ]

    return (
        <nav className="container flex items-center gap-x-5 justify-between">
            <div className="flex items-center gap-x-5">
                <Link href={"/"} className="flex items-center bg-background rounded-lg p-1">
                    <Image src="/logo.png" width={32} height={32} alt="Logo" className="size-10" />
                </Link>
                <NavigationMenu className="hidden md:block">
                    <NavigationMenuList>
                        {links.map((link, index) => link.links.length > 0 ? (
                            <NavigationMenuItem key={index}>
                                <NavigationMenuTrigger className="bg-transparent">
                                    {link.title}
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-3 lg:w-[600px] ">
                                        {link.links.map((component, index) => (
                                            <ListItem
                                                key={index}
                                                title={component.title}
                                                href={component.href}
                                            >
                                                {component.description}
                                            </ListItem>
                                        ))}
                                        <Link href={link.href!} className="md:col-span-3 text-accent font-semibold">
                                            <Button variant={"ghost"} className="text-white w-full rounded-none">
                                                View all {tags.data?.length} categories
                                            </Button>
                                        </Link>
                                    </ul>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        ) : (
                            <NavigationMenuItem key={index}>
                                <Link href={link.href!} legacyBehavior passHref className="bg-transparent">
                                    <NavigationMenuLink className={navigationMenuTriggerStyle({
                                        className: "bg-transparent",
                                    })}>
                                        {link.title}
                                    </NavigationMenuLink>
                                </Link>
                            </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>
            </div>

            <Link href={"/dashboard"}>
                <Button variant="default" className="hidden md:block font-semibold">
                    Get Started
                </Button>
            </Link>

            <Drawer>
                <DrawerTrigger className="md:hidden block">
                    <Menu className="size-8" />
                </DrawerTrigger>
                <DrawerContent className="h-3/4">
                    <DrawerTitle className="px-6 py-8 flex flex-col gap-y-3 overflow-y-auto">
                        {
                            links.map((link, index) => link.links.length > 0 ? (
                                <div key={index} className="border-b pb-3">
                                    <p className="font-semibold">{link.title}</p>
                                    <ul className="flex flex-col gap-y-3 mt-3 *:font-extralight">
                                        {
                                            link.links.map((component) => (
                                                <li key={component.title}>
                                                    <Link href={component.href} className="capitalize">
                                                        {component.title}
                                                    </Link>
                                                </li>
                                            ))
                                        }
                                        <li>
                                            <Link href={link.href!} className="capitalize font-semibold">
                                                View all {tags.data?.length} categories
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            ) : (
                                <Link href={link.href!} key={index}>
                                    {link.title}
                                </Link>
                            ))
                        }

                        <Link href={"/dashboard"}>
                            <Button className="mt-auto">
                                Get Started
                            </Button>
                        </Link>
                    </DrawerTitle>
                </DrawerContent>
            </Drawer>

        </nav>
    )
}

const ListItem = React.forwardRef<React.ComponentRef<"a">, React.ComponentPropsWithoutRef<"a">>(
    ({ className, title, children, href, ...props }, ref) => {
        return (
            <li>
                <NavigationMenuLink asChild>
                    <Link
                        ref={ref}
                        href={href!}
                        className={cn(
                            "block select-none space-y-1 p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                            className,
                        )}
                        {...props}
                    >
                        <div className="text-sm font-medium leading-none capitalize">{title}</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
                    </Link>
                </NavigationMenuLink>
            </li>
        )
    },
)
ListItem.displayName = "ListItem"