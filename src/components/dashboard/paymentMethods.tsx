"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, PlusCircle, Trash2 } from "lucide-react"

export function PaymentMethods() {
    const [open, setOpen] = useState(false)

    // This would come from your backend in a real application
    const paymentMethods = [
        {
            id: "card1",
            type: "card",
            last4: "4242",
            expMonth: 12,
            expYear: 2025,
            brand: "Visa",
            isDefault: true,
        },
        {
            id: "card2",
            type: "card",
            last4: "1234",
            expMonth: 8,
            expYear: 2026,
            brand: "Mastercard",
            isDefault: false,
        },
    ]

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Payment Methods</h3>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button size="sm">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Payment Method
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add Payment Method</DialogTitle>
                            <DialogDescription>Add a new credit or debit card to your account.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Cardholder Name</Label>
                                <Input id="name" placeholder="John Doe" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="number">Card Number</Label>
                                <Input id="number" placeholder="4242 4242 4242 4242" />
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="month">Expiry Month</Label>
                                    <Select>
                                        <SelectTrigger id="month">
                                            <SelectValue placeholder="Month" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                                                <SelectItem key={month} value={month.toString()}>
                                                    {month.toString().padStart(2, "0")}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="year">Expiry Year</Label>
                                    <Select>
                                        <SelectTrigger id="year">
                                            <SelectValue placeholder="Year" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() + i).map((year) => (
                                                <SelectItem key={year} value={year.toString()}>
                                                    {year}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="cvc">CVC</Label>
                                    <Input id="cvc" placeholder="123" />
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={() => setOpen(false)}>Save Card</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4">
                {paymentMethods.map((method) => (
                    <Card key={method.id}>
                        <CardContent className="p-6">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div className="flex items-center space-x-4">
                                    <div className="rounded-full bg-muted p-2">
                                        <CreditCard className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-medium">
                                            {method.brand} •••• {method.last4}
                                            {method.isDefault && <span className="ml-2 text-xs text-muted-foreground">(Default)</span>}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Expires {method.expMonth.toString().padStart(2, "0")}/{method.expYear}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
                                    {!method.isDefault && (
                                        <Button variant="outline" size="sm">
                                            Set as Default
                                        </Button>
                                    )}
                                    <Button variant="outline" size="sm" className="text-destructive">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}

