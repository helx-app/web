"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Download } from "lucide-react"

export function BillingHistory() {
    // This would come from your backend in a real application
    const invoices = [
        {
            id: "INV-001",
            date: "Mar 26, 2025",
            amount: "$49.99",
            status: "paid",
            description: "Pro Plan - Monthly",
        },
        {
            id: "INV-002",
            date: "Feb 26, 2025",
            amount: "$49.99",
            status: "paid",
            description: "Pro Plan - Monthly",
        },
        {
            id: "INV-003",
            date: "Jan 26, 2025",
            amount: "$49.99",
            status: "paid",
            description: "Pro Plan - Monthly",
        },
        {
            id: "INV-004",
            date: "Dec 26, 2024",
            amount: "$49.99",
            status: "paid",
            description: "Pro Plan - Monthly",
        },
        {
            id: "INV-005",
            date: "Nov 26, 2024",
            amount: "$49.99",
            status: "paid",
            description: "Pro Plan - Monthly",
        },
    ]

    return (
        <Card>
            <CardHeader>
                <CardTitle>Billing History</CardTitle>
                <CardDescription>View and download your past invoices</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Invoice</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="hidden md:table-cell">Description</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {invoices.map((invoice) => (
                                <TableRow key={invoice.id}>
                                    <TableCell className="font-medium whitespace-nowrap">{invoice.id}</TableCell>
                                    <TableCell>{invoice.date}</TableCell>
                                    <TableCell>{invoice.amount}</TableCell>
                                    <TableCell>
                                        <Badge variant={invoice.status === "paid" ? "outline" : "destructive"} className="capitalize">
                                            {invoice.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{invoice.description}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" className="px-2 sm:px-3">
                                            <Download className="h-4 w-4 sm:mr-2" />
                                            <span className="hidden sm:inline">PDF</span>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}

