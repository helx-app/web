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
import { Media, Plan, Service } from "@/payload-types"
import getServices from "@/lib/payload/getServices";
import { useToast } from "@/hooks/use-toast";
import { PlansContext } from "@/context/PlansContext";
import { ServicesContext } from "@/context/ServicesContext";
import { ProjectsContext } from "@/context/ProjectsContext";
import Loading from "@/components/loading";
import Link from "next/link";
import Image from "next/image";
import { getAllProjects, GetAllProjectsData } from "@/lib/api/projects";
import { useTeamQuery } from "@/lib/query/teamsQuery";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import LiquidChrome from "@/components/LiquidChrome/LiquidChrome";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import { postTeam } from "@/lib/api/teams";
import getPlans from "@/lib/payload/getPlans";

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
    const { toast } = useToast()

    const [session, setSession] = useState<Session | null>(null);
    const [plans, setPlans] = useState<Plan[] | []>([])
    const [services, setServices] = useState<Service[] | []>([])
    const [projects, setProjects] = useState<GetAllProjectsData[] | []>([])

    const teams = useTeamQuery(!!session, session?.access_token!)

    const [loaded, setLoaded] = useState(false)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            teamName: "",
        },
    })

    const teamMutation = useMutation({
        mutationKey: ["teams"],
        mutationFn(data: z.infer<typeof formSchema>) {
            return postTeam(session?.access_token!, {
                team_name: data.teamName,
                plan_id: plans.find(plan => plan.name.toLowerCase() === "free")!.id
            })
        }
    })

    const [hasTeam, setHasTeam] = useState(false)
    const [mutateTeamIsPending, startMutateTeamTransition] = useTransition()

    function onSubmit(values: z.infer<typeof formSchema>) {
        startMutateTeamTransition(async () => {
            await teamMutation.mutateAsync({
                teamName: values.teamName
            })

            return setHasTeam(true)
        })

    }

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

    useEffect(() => {
        if (!session || !supabase) return

        const fetchData = async () => {
            const jwt = session?.access_token

            try {
                const [
                    { data: projectData, statusCode: projectStatus },
                    servicesData,
                    plansData
                ] = await Promise.all([
                    getAllProjects(jwt!),
                    getServices(),
                    getPlans()
                ])

                if (projectStatus !== 200) throw new Error("Failed to fetch projects")

                setProjects(projectData)
                setServices(servicesData)
                setPlans(plansData)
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

    if (!hasTeam) {
        return (
            <main className="relative overflow-clip">
                <LiquidChrome className="w-full h-screen absolute top-0 z-0" interactive={false}
                    baseColor={[.45, .1, .2]} />
                <section className="flex items-center justify-center h-screen container relative z-10">
                    <Card className="pt-6 w-full max-w-md">
                        <CardTitle className="px-6">
                            Let's create your first team
                        </CardTitle>
                        <CardDescription className="px-6 mt-2">
                            Teams are a great way to organize your projects. Create a team to get started.
                        </CardDescription>
                        <CardContent className="mt-5">
                            <Form {...form} >
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                                    <FormField
                                        name="teamName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Team name</FormLabel>
                                                <FormControl>
                                                    <Input {...field} type="text" placeholder="Team name" />
                                                </FormControl>
                                                <FormMessage {...field} />
                                            </FormItem>
                                        )}
                                    />
                                    <Button disabled={mutateTeamIsPending} className="w-full" type="submit">
                                        Create Team
                                    </Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </section>
            </main>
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