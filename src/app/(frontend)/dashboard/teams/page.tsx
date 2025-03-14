"use client"

import Loading from "@/components/loading"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { SessionContext } from "@/context/SessionContext"
import { useTeamQuery } from "@/lib/query/teamsQuery"
import { ArrowRight, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useContext } from "react"

export default function Page() {
    const session = useContext(SessionContext)
    const teams = useTeamQuery(!!session?.access_token, session?.access_token!)

    if (teams.isPending) {
        return (
            <Loading />
        )
    }

    return (
        <main>
            <h1 className="text-3xl font-bold mb-8">
                Teams
            </h1>
            <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {teams.data?.data.map((team, index) => (
                    <Link key={index} href={`/dashboard/teams/${team.id}/projects`} passHref>
                        <Card className="pt-6">
                            <CardTitle className="px-6 flex justify-between items-center">
                                {team.team_name}
                                <ChevronRight />
                            </CardTitle>
                            <CardContent className="px-6 mt-5">
                                <Badge className="">
                                    {team.plan.name}
                                </Badge>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </section>
        </main>
    )
}