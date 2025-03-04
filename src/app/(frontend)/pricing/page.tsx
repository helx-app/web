import { Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar";
import Footer from "@/components/sections/Footer";
import Aurora from "@/components/background/Aurora";
import Link from "next/link";

export default function Page() {
    const features = [
        { name: "Projects", free: "3", production: "10", enterprise: "Unlimited" },
        { name: "Storage", free: "10GB", production: "50GB", enterprise: "According to Server" },
        { name: "Team Members", free: "1", production: "10", enterprise: "Unlimited" },
        { name: "Support", free: "24/7", production: "24/7 Priority", enterprise: "24/7 VIP" },
        { name: "Custom Domains", free: false, production: true, enterprise: true },
        { name: "Dedicated Server", free: false, production: false, enterprise: true },
    ]

    const PricingCard = ({ title, description, price, isPopular }: {
        title: string;
        description: string;
        price: number;
        isPopular?: boolean;
    }) => (
        <div className="relative group mb-8 lg:mb-0">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 to-primary rounded-xl opacity-0 group-hover:opacity-100 transition duration-300 blur"></div>
            <div className="relative bg-card border p-6 rounded-xl transition-all duration-300 group-hover:border-transparent h-full flex flex-col justify-between">
                {isPopular && (
                    <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-tr-xl rounded-bl-xl">
                        Popular
                    </div>
                )}
                <div>
                    <h3 className="text-xl font-bold">{title}</h3>
                    <p className="text-gray-400 text-sm mt-2">{description}</p>
                    <div className="mt-4">
                        <span className="text-4xl font-bold">${price}</span>
                        <span className="text-gray-400 ml-1">/month</span>
                    </div>
                </div>

                <Link href={"/dashboard"}>
                    <Button className="w-full mt-6">Get Started</Button>
                </Link>
            </div>
        </div>
    )

    return (
        <main className="relative">
            <div className="absolute inset-0 overflow-hidden">
                <Aurora colorStops={["#cb1a41", "", "#cb1a41"]} amplitude={.5} speed={1.5} />
            </div>

            <header className="absolute top-5 w-full z-10">
                <Navbar />
            </header>

            <section className="min-h-screen py-16 px-4 md:px-6 relative">
                <div className="container mx-auto relative mt-20">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Simple, Transparent Pricing</h2>
                        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                            Choose the perfect plan for your needs. Always know what you'll pay.
                        </p>
                    </div>

                    <div className="max-w-6xl mx-auto mt-20">
                        {/* Pricing Cards - Responsive Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                            <div className="hidden lg:block"></div> {/* Empty column for alignment */}
                            <PricingCard title="Free" description="For individuals" price={0} />
                            <PricingCard title="Production" description="For small teams" price={10} isPopular={true} />
                            <PricingCard title="Enterprise" description="For large organizations" price={99} />
                        </div>

                        {/* Feature Comparison Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-left">
                                        <th className="p-4 font-medium">Features</th>
                                        <th className="p-4 text-center">Free</th>
                                        <th className="p-4 text-center">Production</th>
                                        <th className="p-4 text-center">Enterprise</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {features.map((feature, index) => (
                                        <tr key={feature.name} className={index % 2 === 0 ? "bg-card/30" : "bg-card/10"}>
                                            <td className="p-4 font-medium">{feature.name}</td>
                                            <td className="p-4 text-center">
                                                {typeof feature.free === "boolean" ? (
                                                    feature.free ? (
                                                        <Check className="h-5 w-5 text-green-500 mx-auto" />
                                                    ) : (
                                                        <X className="h-5 w-5 text-gray-500 mx-auto" />
                                                    )
                                                ) : (
                                                    feature.free
                                                )}
                                            </td>
                                            <td className="p-4 text-center">
                                                {typeof feature.production === "boolean" ? (
                                                    feature.production ? (
                                                        <Check className="h-5 w-5 text-green-500 mx-auto" />
                                                    ) : (
                                                        <X className="h-5 w-5 text-gray-500 mx-auto" />
                                                    )
                                                ) : (
                                                    feature.production
                                                )}
                                            </td>
                                            <td className="p-4 text-center">
                                                {typeof feature.enterprise === "boolean" ? (
                                                    feature.enterprise ? (
                                                        <Check className="h-5 w-5 text-green-500 mx-auto" />
                                                    ) : (
                                                        <X className="h-5 w-5 text-gray-500 mx-auto" />
                                                    )
                                                ) : (
                                                    feature.enterprise
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="relative">
                <Footer />
            </footer>
        </main>
    )
}

