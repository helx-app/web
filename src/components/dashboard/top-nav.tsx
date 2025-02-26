"use client"

import { useContext, useEffect, useState } from "react"
import Link from "next/link"
import {
    Bell,
    Search,
    Menu,
    X,
    User
} from "lucide-react"
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image"
import { SupabaseContext } from "@/context/SupabaseContext"
import { AuthUser } from "@supabase/supabase-js"
import { NavigationMenu } from "@radix-ui/react-navigation-menu"
import { NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "../ui/navigation-menu"
import { Button } from "../ui/button"

export function TopNav() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [supabase] = useContext(SupabaseContext)
    const [user, setUser] = useState<AuthUser | null>(null)

    useEffect(() => {
        if (!supabase) return

        supabase.auth.getUser().then(user => {
            setUser(user.data.user)
        })
    }, [supabase])

    return (
        <header className="border-b py-4 flex gap-x-5 px-6 items-center justify-between">
            <div className="flex items-center gap-x-5">
                <Image src="/logo.png" alt="Helx" width={32} height={32} className="size-10" />
                <NavigationMenu>
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            <Link href="/dashboard" legacyBehavior passHref>
                                <NavigationMenuLink className={navigationMenuTriggerStyle({
                                    className: "bg-transparent",
                                })}>
                                    Dashboard
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
            <div className="flex gap-x-5 items-center">
                <Button variant={"outline"}>
                    Feedback
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <Button variant={"ghost"}>
                            <User />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuLabel>
                            {user?.email}
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Profile</DropdownMenuItem>
                        <DropdownMenuItem>Billing</DropdownMenuItem>
                        <DropdownMenuItem>Logout</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}

