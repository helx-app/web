import { BillingHistory } from "@/components/dashboard/billingHistory";
import { PaymentMethods } from "@/components/dashboard/paymentMethods";
import { SubscriptionDetails } from "@/components/dashboard/subscriptionDetails";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Page() {
    return (
        <main className="space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold mb-8">Billing</h1>
                <p className="text-muted-foreground">Manage your subscription, payment methods, and billing history.</p>
            </div>

            <SubscriptionDetails />

            <Tabs defaultValue="payment" className="w-full">
                <TabsList className="grid w-full grid-cols-2 text-xs sm:text-sm md:text-base lg:w-[400px]">
                    <TabsTrigger value="payment">Payment Methods</TabsTrigger>
                    <TabsTrigger value="history">Billing History</TabsTrigger>
                </TabsList>
                <TabsContent value="payment" className="mt-6">
                    <PaymentMethods />
                </TabsContent>
                <TabsContent value="history" className="mt-6">
                    <BillingHistory />
                </TabsContent>
            </Tabs>
        </main>
    )
}