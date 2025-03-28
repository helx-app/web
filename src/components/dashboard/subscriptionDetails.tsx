"use client"

import { useContext, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle2, Check } from "lucide-react"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useQuery } from "@tanstack/react-query"
import { useParams } from "next/navigation"
import { SessionContext } from "@/context/SessionContext"
import { getOneTeam, getPayments, getPortalSession, getSubscription } from "@/lib/api/teams"
import Link from "next/link"
import Loading from "../loading"

export function SubscriptionDetails() {
    const params = useParams() as { id: string }
    const session = useContext(SessionContext)

    const { data: team, isPending: teamPending } = useQuery({
        queryKey: ["team", params.id],
        queryFn: () => getOneTeam(session?.access_token!, params.id),
        enabled: !!session,
    })

    const { data: portalSession, isPending: portalSessionPending } = useQuery({
        queryKey: ["portalSession"],
        queryFn: () => getPortalSession(session?.access_token!),
        enabled: !!session,
    })

    const { data: subscription, isPending: subscriptionPending } = useQuery({
        queryKey: ["subscription", params.id],
        queryFn: () => getSubscription(session?.access_token!, team?.data.subscriptions[0].dodo_subscription_id!),
        enabled: !!session && !!team?.data.subscriptions[0].id,
    })

    const subscriptionData = {
        status: team?.data.active,
        plan: team?.data.plan.name || "",
        renewalDate: subscription?.data.next_billing_date || "",
        price: `$${team?.data.plan.price || ""}`,
        billingCycle: subscription?.data.payment_frequency_interval || "",
    }

    if (teamPending || subscriptionPending || portalSessionPending) {
        return <Loading />
    }

    return (
        <>
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <CardTitle>Subscription Status</CardTitle>
                        {subscriptionData.status ? (
                            <Badge className="w-fit bg-green-500 hover:bg-green-600">
                                <CheckCircle2 className="mr-1 h-3 w-3" /> Active
                            </Badge>
                        ) : (
                            <Badge variant="destructive" className="w-fit">
                                <AlertCircle className="mr-1 h-3 w-3" /> Inactive
                            </Badge>
                        )}
                    </div>
                    <CardDescription>Your current plan and billing details</CardDescription>
                </CardHeader>
                <CardContent className="pb-2">
                    <div className="grid gap-1">
                        <div className="flex items-center justify-between py-1">
                            <span className="text-sm font-medium">Current Plan</span>
                            <span className="font-semibold">{subscriptionData.plan}</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                            <span className="text-sm font-medium">Price</span>
                            <span>
                                {subscriptionData.price} / {subscriptionData.billingCycle}
                            </span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                            <span className="text-sm font-medium">Next Renewal</span>
                            <span>{new Date(subscriptionData?.renewalDate).toUTCString()}</span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col sm:flex-row sm:justify-between gap-3 pt-2">
                    <Link href={portalSession?.data.link || ""} passHref target="_blank">
                        <Button variant="outline" className="w-full sm:w-auto">
                            Manage Subscription
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </>
    )
}

