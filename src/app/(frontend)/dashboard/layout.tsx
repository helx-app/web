"use client";

import { SupabaseContext } from "@/context/SupabaseContext";
import { AuthUser, PostgrestError, Session } from "@supabase/supabase-js";
import { usePathname, useRouter } from "next/navigation";
import { Fragment, useContext, useEffect, useState, useTransition } from "react";
import { Toaster } from "@/components/ui/toaster"
import { AppSidebar } from "@/components/app-sidebar"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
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
import getServices from "@/lib/payload/getServices";
import { PlansContext } from "@/context/PlansContext";
import { ServicesContext } from "@/context/ServicesContext";
import { ProjectsContext } from "@/context/ProjectsContext";
import Loading from "@/components/loading";
import Link from "next/link";
import Image from "next/image";
import { getAllProjects } from "@/lib/api/projects";
import { useTeamQuery } from "@/lib/query/teamsQuery";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import getPlans from "@/lib/payload/getPlans";
import CreateFirstTeam from "./CreateFirstTeam";

const formSchema = z.object({
    teamName: z.string()
        .min(3, {
            message: "Team name must be at least 3 characters."
        })
})

export default function Layout({
    children
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const supabase = useContext(SupabaseContext);
    const pathname = usePathname();

    const [session, setSession] = useState<Session | null>(null);
    const teams = useTeamQuery(!!session, session?.access_token!)

    const { data: projectData, isPending: projectDataPending } = useQuery({
        queryKey: ["projects"],
        queryFn: () => getAllProjects(session?.access_token!),
        enabled: !!session && !!supabase
    })

    const { data: servicesData, isPending: servicesDataPending } = useQuery({
        queryKey: ["services"],
        queryFn: getServices,
        enabled: !!session && !!supabase
    })

    const { data: plansData, isPending: plansDataPending } = useQuery({
        queryKey: ["plans"],
        queryFn: getPlans,
        enabled: !!session && !!supabase
    })

    const [hasTeam, setHasTeam] = useState(false)

    useEffect(() => {
        if (!teams.data) return;

        setHasTeam(teams.data.data.length > 0)
    }, [teams.data])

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

    if (!supabase || projectDataPending || servicesDataPending || plansDataPending) {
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
            <ProjectsContext.Provider value={projectData?.data!}>
                <ServicesContext.Provider value={servicesData!}>
                    <PlansContext.Provider value={plansData!}>
                        <SessionContext.Provider value={session}>
                            {children}
                        </SessionContext.Provider>
                    </PlansContext.Provider>
                </ServicesContext.Provider>
            </ProjectsContext.Provider>
        )
    }

    if (!hasTeam && !projectDataPending && !servicesDataPending && !plansDataPending) {
        return (
            <Context>
                <CreateFirstTeam />
            </Context>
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
                            <Link href={"/dashboard/feedback"} passHref>
                                <Button variant={"outline"}>
                                    Feedback
                                </Button>
                            </Link>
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