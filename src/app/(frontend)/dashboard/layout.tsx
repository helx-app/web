"use client";

import { SupabaseContext } from "@/context/SupabaseContext";
import { AuthUser, PostgrestError, Session } from "@supabase/supabase-js";
import { usePathname, useRouter } from "next/navigation";
import { Fragment, useContext, useEffect, useState } from "react";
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
import Image from "next/image";
import { getAllProjects, GetAllProjectsData } from "@/lib/api/projects";

export default function Layout({
    children
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const supabase = useContext(SupabaseContext);
    const pathname = usePathname();
    const { toast } = useToast()

    const [session, setSession] = useState<Session | null>(null);
    const [plans, setPlans] = useState<Tables<{ schema: 'payload' }, 'plan'>[] | []>([])
    const [services, setServices] = useState<Service[] | []>([])
    const [projects, setProjects] = useState<GetAllProjectsData[] | []>([])

    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        if (!supabase) return;

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event, currentSession) => {
                switch (event) {
                    case "SIGNED_IN":
                        if (session) {
                            const currentTime = Math.floor(Date.now() / 1000);
                            if (session.expires_at && (session.expires_at > currentTime || session.expires_at < currentTime + 600)) {
                                setSession(currentSession);
                            }
                        }
                        break;
                    case "SIGNED_OUT":
                        router.push("/sign-in")
                        setSession(null)
                        break;
                    case "INITIAL_SESSION":
                        if (!currentSession?.user) {
                            return router.push("/sign-in")
                        }
                        setSession(currentSession)
                        break;
                    default:
                        break;
                }
            })

        return () => {
            subscription?.unsubscribe()
        }
    }, [supabase])

    useEffect(() => {
        if (!session || !supabase) return

        const fetchData = async () => {
            const jwt = session?.access_token

            try {
                const [
                    { data: projectData, statusCode: projectStatus },
                    servicesData
                ] = await Promise.all([
                    getAllProjects(jwt!),
                    getServices()
                ])

                if (projectStatus !== 200) throw new Error("Failed to fetch projects")

                setProjects(projectData)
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
    }, [supabase, session])

    if (!supabase || !loaded) {
        return (
            <Loading />
        );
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
                        <SessionContext.Provider value={session}>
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
                                <Image src="/logo.png" alt="Logo" width={32} height={32} className="block md:hidden" />
                                <SidebarTrigger className="-ml-1" />
                                <Separator orientation="vertical" className="mr-2 h-4" />
                                <Breadcrumb>
                                    <BreadcrumbList>
                                        {pathname.split("/").filter(path => path).map((path, index, arr) => (
                                            <Fragment key={path}>
                                                <BreadcrumbItem>
                                                    <Link passHref legacyBehavior href={`/${arr.slice(0, index + 1).join("/")}`}>
                                                        <BreadcrumbLink className="capitalize">
                                                            {path}
                                                        </BreadcrumbLink>
                                                    </Link>
                                                </BreadcrumbItem>
                                                {index < arr.length - 1 && <BreadcrumbSeparator />}
                                            </Fragment>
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