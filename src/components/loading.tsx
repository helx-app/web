"use client"

import { Loader } from "lucide-react"

export default function Loading() {
    return (
        <main className="h-screen w-screen bg-background flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
                <Loader size={64} className="stroke-primary animate-spin" />
                <p className="">
                    Loading...
                </p>
            </div>
        </main>
    )
}