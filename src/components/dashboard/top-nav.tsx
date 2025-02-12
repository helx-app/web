"use client"

import { useState } from "react"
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

export function TopNav() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <nav className="border-b border-white/30">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center">
                    <Link href="/dashboard" className="flex items-center space-x-2">
                        <Image src="/logo.png" width={32} height={32} alt="Logo" />
                    </Link>
                    <div className="hidden md:flex items-center space-x-6 ml-6">
                        <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary">
                            Overview
                        </Link>
                        {/* <Link href="/projects" className="text-sm font-medium text-muted-foreground hover:text-primary">
                            Projects
                        </Link>
                        <Link href="/integrations" className="text-sm font-medium text-muted-foreground hover:text-primary">
                            Integrations
                        </Link>
                        <Link href="/activity" className="text-sm font-medium text-muted-foreground hover:text-primary">
                            Activity
                        </Link> */}
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <form className="relative hidden md:block">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search" className="pl-8 w-64" />
                    </form>
                    <button className="text-muted-foreground hover:text-primary">
                        <Bell className="h-5 w-5" />
                    </button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button className="relative h-8 w-8 rounded-full text-muted-foreground">
                                <User className="h-5 w-5" />
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56" align="end" forceMount>
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">John Doe</p>
                                    <p className="text-xs leading-none text-muted-foreground">john@example.com</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>Profile</DropdownMenuItem>
                            <DropdownMenuItem>Settings</DropdownMenuItem>
                            <DropdownMenuItem>Sign out</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <button
                        className="md:hidden text-muted-foreground hover:text-primary"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>
            {isMobileMenuOpen && (
                <div className="md:hidden px-4 py-2 pb-4 space-y-1">
                    <Link
                        href="/"
                        className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary hover:bg-gray-100 rounded-md"
                    >
                        Overview
                    </Link>
                    <Link
                        href="/projects"
                        className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary hover:bg-gray-100 rounded-md"
                    >
                        Projects
                    </Link>
                    <Link
                        href="/integrations"
                        className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary hover:bg-gray-100 rounded-md"
                    >
                        Integrations
                    </Link>
                    <Link
                        href="/activity"
                        className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary hover:bg-gray-100 rounded-md"
                    >
                        Activity
                    </Link>
                </div>
            )}
        </nav>
    )
}

