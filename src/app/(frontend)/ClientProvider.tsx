"use client";

import { SupabaseContext } from "@/context/SupabaseContext";
import { Database } from "@/types/database.types";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function ClientProvider({
    children
}: {
    children: React.ReactNode;
}) {
    const [supabase, setSupabase] = useState<SupabaseClient<Database> | null>(null);

    useEffect(() => {
        const client = createClient<Database>("https://dagxudqpgwjgdylzmwpu.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhZ3h1ZHFwZ3dqZ2R5bHptd3B1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzg5NzY1MjcsImV4cCI6MjA1NDU1MjUyN30.OiF-SXOB3L6KV58OEIppAUl5n_t5twGHQGo2CUCBPIo")
        setSupabase(client);

        return () => {
            setSupabase(null)
        }
    }, [])

    gsap.registerPlugin(useGSAP);

    return (
        <>
            <SupabaseContext.Provider value={supabase}>
                {children}
            </SupabaseContext.Provider>
        </>
    )
} 