"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Download } from "lucide-react"
import { SessionContext } from "@/context/SessionContext";
import { getOneTeam, getPayments } from "@/lib/api/teams";
import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { useParams } from "next/navigation"

export function BillingHistory() {
    const params = useParams() as { id: string }

    const session = useContext(SessionContext)
    const team = useQuery({
        queryKey: ["team", params.id],
        queryFn: () => getOneTeam(session?.access_token!, params.id),
        enabled: !!session,
    })

    const payments = useQuery({
        queryKey: ["payments"],
        queryFn: () => getPayments(session?.access_token!, team.data?.data.subscriptions[0].dodo_subscription_id!),
        enabled: !!session && !!team.data?.data.subscriptions[0].id,
    })

    console.log(payments.data?.data)

    return (
        <Card>
            <CardHeader>
                <CardTitle>Billing History</CardTitle>
                <CardDescription>View your past invoices</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Invoice</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Payment Method</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {payments.data?.data.map((invoice) => (
                                <TableRow key={invoice.payment_id}>
                                    <TableCell className="font-medium whitespace-nowrap">{invoice.payment_id}</TableCell>
                                    <TableCell>
                                        <Badge variant={invoice.status === "succeeded" ? "outline" : "destructive"} className="capitalize">
                                            {invoice.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="uppercase">{invoice.payment_method}</TableCell>
                                    <TableCell>{`${invoice.currency} ${invoice.total_amount}`}</TableCell>
                                    <TableCell>{new Date(invoice.created_at).toUTCString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}

