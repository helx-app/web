"use client";

import { SupabaseContext } from "@/context/SupabaseContext";
import { User } from "@supabase/supabase-js";
import { usePathname, useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster"
import { AppSidebar } from "@/components/app-sidebar"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button";

export default function Page({
    children
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const path = usePathname();
    const [supabase, setSupabase] = useContext(SupabaseContext);
    const pathname = usePathname();
    const [sidebarActive, setSidebarActive] = useState(true);

    useEffect(() => {
        if (!supabase) return;

        if (
            path === "/dashboard/sign-up" ||
            path === "/dashboard/sign-in" ||
            path === "/dashboard/forgot-password"
        ) return setSidebarActive(false);

        (async () => {
            const { data: { user } } = await supabase.auth.getUser()

            if (!user) {
                router.push("/dashboard/sign-in")
            }
        })()
    }, [
        router,
        supabase,
    ])

    if (!supabase) {
        return null;
    }

    if (!sidebarActive) {
        return (
            <main>
                {children}
                <Toaster />
            </main>
        )
    }

    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
                    <div className="flex items-center gap-2 px-4 justify-between w-full">
                        <div className="flex items-center gap-2">
                            <SidebarTrigger className="-ml-1" />
                            <Separator orientation="vertical" className="mr-2 h-4" />
                            <Breadcrumb>
                                <BreadcrumbList>
                                    {pathname.split("/").filter(path => path).map((path, index, arr) => (
                                        <>
                                            <BreadcrumbItem key={path}>
                                                <BreadcrumbLink href={`/${arr.slice(0, index + 1).join("/")}`} className="capitalize">
                                                    {path}
                                                </BreadcrumbLink>
                                            </BreadcrumbItem>
                                            {index < arr.length - 1 && <BreadcrumbSeparator />}
                                        </>
                                    ))}
                                </BreadcrumbList>
                            </Breadcrumb>
                        </div>
                        <Button variant={"outline"}>
                            Feedback
                        </Button>
                    </div>
                </header>
                <main className="p-4 pt-0">
                    {children}
                    <Toaster />
                </main>
            </SidebarInset>
        </SidebarProvider>
    )
}