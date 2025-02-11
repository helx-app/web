"use client";

import { SupabaseContext } from "@/context/SupabaseContext";
import { User } from "@supabase/supabase-js";
import { usePathname, useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";

export default function Page({
    children
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const path = usePathname();
    const [supabase, setSupabase] = useContext(SupabaseContext);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        if (!supabase) return;

        if (
            path === "/dashboard/sign-up" ||
            path === "/dashboard/sign-in"
        ) return;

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

    return (
        <main>
            {children}
        </main>
    )
}