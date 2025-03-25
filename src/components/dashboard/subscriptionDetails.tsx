"use client"

import { useContext, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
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
import { getOneTeam } from "@/lib/api/teams"

export function SubscriptionDetails() {
    const [changePlanOpen, setChangePlanOpen] = useState(false)
    const [cancelDialogOpen, setCancelDialogOpen] = useState(false)
    const [selectedPlan, setSelectedPlan] = useState("pro")
    const params = useParams() as { id: string }
    const session = useContext(SessionContext)
    const team = useQuery({
        queryKey: ["team", params.id],
        queryFn: () => getOneTeam(session?.access_token!, params.id),
        enabled: !!session,
    })

    // This would come from your backend in a real application
    const subscription = {
        status: "active",
        plan: team.data?.data.plan.name || "",
        renewalDate: "April 26, 2025",
        price: `$${team.data?.data.plan.price || ""}`,
        billingCycle: "monthly",
    }

    // Available plans
    const plans = [
        {
            id: "starter",
            name: "Starter",
            price: "$9.99",
            description: "Perfect for individuals and small projects",
            features: ["Up to 3 projects", "1 team member", "5GB storage", "Basic analytics"],
        },
        {
            id: "pro",
            name: "Pro",
            price: "$49.99",
            description: "Ideal for growing teams and businesses",
            features: [
                "Unlimited projects",
                "Up to 10 team members",
                "50GB storage",
                "Advanced analytics",
                "Priority support",
            ],
        },
        {
            id: "enterprise",
            name: "Enterprise",
            price: "$199.99",
            description: "For large organizations with advanced needs",
            features: [
                "Unlimited projects",
                "Unlimited team members",
                "500GB storage",
                "Advanced analytics & reporting",
                "Dedicated support",
                "SSO & advanced security",
            ],
        },
    ]

    const handleChangePlan = () => {
        // In a real app, this would call an API to update the subscription
        console.log(`Changing plan to: ${selectedPlan}`)
        setChangePlanOpen(false)
        // You would typically show a success message and update the UI here
    }

    const handleCancelSubscription = () => {
        // In a real app, this would call an API to cancel the subscription
        console.log("Cancelling subscription")
        setCancelDialogOpen(false)
        // You would typically show a success message and update the UI here
    }

    return (
        <>
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <CardTitle>Subscription Status</CardTitle>
                        {subscription.status === "active" ? (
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
                            <span className="font-semibold">{subscription.plan}</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                            <span className="text-sm font-medium">Price</span>
                            <span>
                                {subscription.price} / {subscription.billingCycle}
                            </span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                            <span className="text-sm font-medium">Next Renewal</span>
                            <span>{subscription.renewalDate}</span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col sm:flex-row sm:justify-between gap-3 pt-2">
                    <Button variant="outline" className="w-full sm:w-auto" onClick={() => setCancelDialogOpen(true)}>
                        Cancel Subscription
                    </Button>
                    <Dialog open={changePlanOpen} onOpenChange={setChangePlanOpen}>
                        <DialogTrigger asChild>
                            <Button className="w-full sm:w-auto">Change Plan</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>Change Subscription Plan</DialogTitle>
                                <DialogDescription>
                                    Select a new plan that better fits your needs. Changes will take effect immediately.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="py-4">
                                <RadioGroup value={selectedPlan} onValueChange={setSelectedPlan} className="space-y-4">
                                    {plans.map((plan) => (
                                        <div
                                            key={plan.id}
                                            className={`flex items-start space-x-3 border rounded-lg p-4 ${selectedPlan === plan.id ? "border-primary" : "border-border"
                                                }`}
                                        >
                                            <RadioGroupItem value={plan.id} id={plan.id} className="mt-1" />
                                            <div className="flex-1">
                                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                                    <Label htmlFor={plan.id} className="text-base font-medium">
                                                        {plan.name}
                                                    </Label>
                                                    <div className="font-bold">
                                                        {plan.price}
                                                        <span className="text-sm font-normal text-muted-foreground"> / month</span>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                                                <ul className="mt-3 space-y-1">
                                                    {plan.features.map((feature) => (
                                                        <li key={feature} className="flex items-center text-sm">
                                                            <Check className="mr-2 h-4 w-4 text-primary" />
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    ))}
                                </RadioGroup>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setChangePlanOpen(false)}>
                                    Cancel
                                </Button>
                                <Button onClick={handleChangePlan}>Confirm Change</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardFooter>
            </Card>

            <AlertDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure you want to cancel?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Your subscription will be canceled immediately. You'll lose access to premium features at the end of your
                            current billing period on {subscription.renewalDate}.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>No, keep my subscription</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleCancelSubscription}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            Yes, cancel subscription
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}

