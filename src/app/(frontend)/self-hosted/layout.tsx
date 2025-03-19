"use client"

import Loading from "@/components/loading"
import { Suspense } from "react"

export default function Layout({ children }: {
    children: React.ReactNode
}) {
    return (
        <Suspense fallback={<Loading />}>
            {children}
        </Suspense>
    )
}