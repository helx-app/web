import { BillingHistory } from "@/components/dashboard/billingHistory";
import { SubscriptionDetails } from "@/components/dashboard/subscriptionDetails";

export default function Page() {
    return (
        <main className="space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold mb-8">Billing</h1>
                <p className="text-muted-foreground">Manage your subscription, payment methods, and billing history.</p>
            </div>

            <SubscriptionDetails />

            <BillingHistory />
        </main>
    )
}