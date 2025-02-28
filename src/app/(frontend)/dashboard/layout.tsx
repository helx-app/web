"use client";

import { SupabaseContext } from "@/context/SupabaseContext";
import { AuthUser, PostgrestError, Session } from "@supabase/supabase-js";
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
import { SessionContext } from "@/context/SessionContext";
import { Tables } from "@/types/database.types"
import { Media, Service } from "@/payload-types"
import getServices from "@/lib/payload/getServices";
import { useToast } from "@/hooks/use-toast";
import { PlansContext } from "@/context/PlansContext";
import { ServicesContext } from "@/context/ServicesContext";
import { ProjectsContext } from "@/context/ProjectsContext";
import Loading from "@/components/loading";
import Link from "next/link";

export default function Page({
    children
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const path = usePathname();
    const supabase = useContext(SupabaseContext);
    const pathname = usePathname();
    const { toast } = useToast()

    const [sidebarActive, setSidebarActive] = useState(true);
    const [session, setSession] = useState<Session | null>(null);
    const [plans, setPlans] = useState<Tables<{ schema: 'payload' }, 'plan'>[] | []>([])
    const [services, setServices] = useState<Service[] | []>([])
    const [projects, setProjects] = useState<Tables<"projects">[] | []>([])

    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        if (!supabase) return;

        if (
            path === "/dashboard/sign-up" ||
            path === "/dashboard/sign-in" ||
            path === "/dashboard/forgot-password"
        ) return setSidebarActive(false);

        return () => {
            setSidebarActive(true)
        }
    }, [
        router,
        supabase,
    ])

    useEffect(() => {
        if (!supabase) return;

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event, session) => {
                if (event === 'SIGNED_OUT') {
                    router.push("/dashboard/sign-in")
                    setSession(null)
                } else if (session) {
                    setSession(session)
                }
            })

        return () => {
            subscription.unsubscribe()
        }
    }, [supabase])

    useEffect(() => {
        if (!supabase) return

        const fetchData = async () => {
            try {
                const [
                    { data: projectData, error: projectError },
                    { data: planData, error: planError },
                    servicesData
                ] = await Promise.all([
                    supabase.from("projects").select(),
                    supabase.schema("payload").from("plan").select(),
                    getServices()
                ])

                if (projectError) throw projectError
                if (planError) throw planError

                setProjects(projectData)
                setPlans(planData)
                setServices(servicesData)
            } catch (error: PostgrestError | any) {
                toast({
                    title: "Error",
                    description: error.message,
                })
            } finally {
                setLoaded(true)
            }
        }

        fetchData()
    }, [supabase])

    if (!supabase || !loaded) {
        return (
            <Loading />
        );
    }

    if (!sidebarActive) {
        return (
            <main>
                {children}
                <Toaster />
            </main>
        )
    }

    const Context = ({
        children
    }: {
        children: React.ReactNode;
    }) => {
        return (
            <ProjectsContext.Provider value={projects}>
                <ServicesContext.Provider value={services}>
                    <PlansContext.Provider value={plans}>
                        <SessionContext.Provider value={session?.user!}>
                            {children}
                        </SessionContext.Provider>
                    </PlansContext.Provider>
                </ServicesContext.Provider>
            </ProjectsContext.Provider>
        )
    }

    return (
        <Context>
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
                                                    <Link passHref href={`/${arr.slice(0, index + 1).join("/")}`} className="capitalize">
                                                        <BreadcrumbLink>
                                                            {path}
                                                        </BreadcrumbLink>
                                                    </Link>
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
        </Context>
    )
}