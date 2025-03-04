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
            title: "Product",
            href: null,
            links: [
                {
                    title: "Database",
                    href: "/product/database",
                    description: "Powerful Postgres database for your applications.",
                },
                {
                    title: "Auth",
                    href: "/product/auth",
                    description: "User authentication and authorization made simple.",
                },
                {
                    title: "Storage",
                    href: "/product/storage",
                    description: "Store and serve large files with ease.",
                },
                {
                    title: "Edge Functions",
                    href: "/product/edge-functions",
                    description: "Deploy serverless functions globally.",
                },
            ],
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

export function Navbar() {
    return (
        <nav className="container flex items-center gap-x-5 justify-between">
            <div className="flex items-center gap-x-5">
                <Link href={"/"} className="flex items-center bg-background rounded-lg p-1">
                    <Image src="/logo.png" width={32} height={32} alt="Logo" className="size-10" />
                </Link>
                <NavigationMenu className="hidden md:block">
                    <NavigationMenuList>
                        {links.map((link) => link.links.length > 0 ? (
                            <NavigationMenuItem key={link.title}>
                                <NavigationMenuTrigger className="bg-transparent">
                                    {link.title}
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                                        {link.links.map((component) => (
                                            <ListItem
                                                key={component.title}
                                                title={component.title}
                                                href={component.href}
                                            >
                                                {component.description}
                                            </ListItem>
                                        ))}
                                    </ul>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        ) : (
                            <NavigationMenuItem key={link.title}>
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
                    <DrawerTitle className="px-6 py-8 flex flex-col gap-y-3">
                        {
                            links.map((link) => link.links.length > 0 ? (
                                <div key={link.title} className="border-b pb-3">
                                    <p className="font-semibold">{link.title}</p>
                                    <div className="flex flex-col gap-y-3 mt-3 *:font-extralight">
                                        {
                                            link.links.map((component) => (
                                                <Link href={component.href} key={component.title}>
                                                    {component.title}
                                                </Link>
                                            ))
                                        }
                                    </div>
                                </div>
                            ) : (
                                <Link href={link.href!} key={link.title}>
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

const ListItem = React.forwardRef<React.ElementRef<"a">, React.ComponentPropsWithoutRef<"a">>(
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
                        <div className="text-sm font-medium leading-none">{title}</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
                    </Link>
                </NavigationMenuLink>
            </li>
        )
    },
)
ListItem.displayName = "ListItem"