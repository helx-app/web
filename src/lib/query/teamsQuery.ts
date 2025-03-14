"use client"

import { useQuery } from "@tanstack/react-query"
import { getAllTeams } from "../api/teams"

export const useTeamQuery = (enabled: boolean, jwt: string) => {
    return useQuery({
        queryKey: ["teams"],
        queryFn: () => getAllTeams(jwt),
        enabled,
        notifyOnChangeProps: "all"
    })
}