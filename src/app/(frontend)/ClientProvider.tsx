"use client";

import { SupabaseContext } from "@/context/SupabaseContext";
import { Database } from "@/types/database.types";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import posthog from 'posthog-js'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SuspendedPostHogPageView from "@/app/(frontend)/PostHogPageView";
import { useRouter } from "next/navigation";
import { Toaster } from "@/components/ui/toaster";

export default function ClientProvider({
    children
}: {
    children: React.ReactNode;
}) {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: false,
                refetchOnMount: false,
                refetchOnReconnect: false,
            }
        }
    });
    const [supabase, setSupabase] = useState<SupabaseClient<Database> | null>(null);
    const router = useRouter()

    useEffect(() => {
        const client = createClient<Database>("https://dagxudqpgwjgdylzmwpu.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhZ3h1ZHFwZ3dqZ2R5bHptd3B1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzg5NzY1MjcsImV4cCI6MjA1NDU1MjUyN30.OiF-SXOB3L6KV58OEIppAUl5n_t5twGHQGo2CUCBPIo")
        setSupabase(client);

        posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
            api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
            capture_pageview: false, // Disable automatic pageview capture, as we capture manually
            capture_pageleave: true
        })

        return () => {
            setSupabase(null)
        }
    }, [])

    useEffect(() => {
        if (!supabase) return;

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event) => {
                switch (event) {
                    case "PASSWORD_RECOVERY":
                        router.push("/password-reset")
                        break;
                    default:
                        break;
                }
            })

        return () => {
            subscription?.unsubscribe()
        }
    }, [supabase])

    gsap.registerPlugin(useGSAP);

    return (
        <>
            <QueryClientProvider client={queryClient}>
                <SupabaseContext.Provider value={supabase}>
                    <SuspendedPostHogPageView />
                    {children}
                    <Toaster />
                </SupabaseContext.Provider>
            </QueryClientProvider>
        </>
    )
} 