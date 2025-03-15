"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { SessionContext } from "@/context/SessionContext";
import { SupabaseContext } from "@/context/SupabaseContext";
import { useContext } from "react";

export default function Page() {
    const session = useContext(SessionContext)
    const supabase = useContext(SupabaseContext)

    console.log(session?.user)

    return (
        <main>
            <h1 className="text-3xl font-bold mb-8">
                Account
            </h1>

            <Card className="pt-6 max-w-md">
                <CardTitle className="px-6">
                    Danger Zone
                </CardTitle>
                <CardContent className="mt-10">
                    <Button variant={"destructive"} onClick={() => supabase?.auth.signOut()}>
                        Sign Out
                    </Button>
                </CardContent>
            </Card>
        </main>
    )
}