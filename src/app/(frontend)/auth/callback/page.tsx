"use client"

import { SupabaseContext } from "@/context/SupabaseContext"
import { getToken } from "@/lib/github/token"
import { useRouter, useSearchParams } from "next/navigation"
import { useContext, useEffect } from "react"

export default function Page() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [supabase] = useContext(SupabaseContext)

    const code = searchParams.get("code")

    useEffect(() => {
        (async () => {
            if (!code || !supabase) return

            const token = await getToken(code)
            const user = await supabase?.auth.getUser()

            if (!user) {
                router.push("/dashboard/sign-in")
                return
            }

            if (!token.access_token) {
                router.push("/dashboard")
                return
            }

            const exist = await supabase?.from("user_details")
                .select()

            const accessTokenExpiredTime = new Date(new Date().getTime() + token.expires_in * 1000)
                .toISOString()
                .replace('T', ' ')
                .substring(0, 19)
            const refreshTokenExpiredTime = new Date(new Date().getTime() + token.refresh_token_expires_in * 1000)
                .toISOString()
                .replace('T', ' ')
                .substring(0, 19)

            const tokenData = {
                access_token: token.access_token,
                access_token_expires_in: accessTokenExpiredTime,
                refresh_token: token.refresh_token,
                refresh_token_expires_in: refreshTokenExpiredTime,
            }

            if (exist.data!.length > 0) {
                await supabase.from("user_details")
                    .update(tokenData)
                    .eq("user_id", user?.data.user?.id!)
            } else {
                await supabase?.from("user_details")
                    .insert({
                        ...tokenData,
                        user_id: user?.data.user?.id,
                    })
            }

            router.push("/dashboard/new")

        })()
    }, [code, supabase])

    return (
        <div>
            <h1>Auth Callback</h1>
            <p>Code: {code}</p>
        </div>
    )
}