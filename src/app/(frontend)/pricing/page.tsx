import { Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar";
import Footer from "@/components/sections/Footer";
import Aurora from "@/components/background/Aurora";
import Link from "next/link";

export default function Page() {
    const features = [
        { name: "Projects", starter: "1", pro: "4", super: "10" },
        // { name: "Team Members", starter: "1", pro: "5", super: "10" },
        { name: "Support", starter: "24/7", pro: "24/7 Priority", super: "24/7 VIP" },
        { name: "Uptime Guarantee", starter: "99.9%", pro: "99.99%", super: "99.99%" },
        { name: "Custom Domains", starter: true, pro: true, super: true },
        { name: "Deploy 100+ Apps", starter: true, pro: true, super: true },
        { name: "SSL Certificates", starter: true, pro: true, super: true },
        { name: "Storage", starter: "Unlimited, fair usage", pro: "Unlimited, fair usage", super: "Unlimited, fair usage" },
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
                    <Button className="w-full mt-6">Try for FREE</Button>
                </Link>
            </div>
        </div>
    )

    return (
        <main className="relative">
            <div className="absolute inset-0 overflow-hidden h-screen">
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
                            <PricingCard title="Starter" description="Good for starter deploy" price={5} />
                            <PricingCard title="Pro" description="Save 10% on 4 projects" price={18} />
                            <PricingCard title="Super" description="Get 2 projects FREE when you buy 10" price={40} isPopular />
                        </div>

                        {/* Feature Comparison Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-left">
                                        <th className="p-4 font-medium">Features</th>
                                        <th className="p-4 text-center">Starter</th>
                                        <th className="p-4 text-center">Pro</th>
                                        <th className="p-4 text-center">Super</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {features.map((feature, index) => (
                                        <tr key={index} className={index % 2 === 0 ? "bg-card/30" : "bg-card/10"}>
                                            <td className="p-4 font-medium">{feature.name}</td>
                                            <td className="p-4 text-center">
                                                {typeof feature.starter === "boolean" ? (
                                                    feature.starter ? (
                                                        <Check className="h-5 w-5 text-green-500 mx-auto" />
                                                    ) : (
                                                        <X className="h-5 w-5 text-gray-500 mx-auto" />
                                                    )
                                                ) : (
                                                    feature.starter
                                                )}
                                            </td>
                                            <td className="p-4 text-center">
                                                {typeof feature.pro === "boolean" ? (
                                                    feature.pro ? (
                                                        <Check className="h-5 w-5 text-green-500 mx-auto" />
                                                    ) : (
                                                        <X className="h-5 w-5 text-gray-500 mx-auto" />
                                                    )
                                                ) : (
                                                    feature.pro
                                                )}
                                            </td>
                                            <td className="p-4 text-center">
                                                {typeof feature.super === "boolean" ? (
                                                    feature.super ? (
                                                        <Check className="h-5 w-5 text-green-500 mx-auto" />
                                                    ) : (
                                                        <X className="h-5 w-5 text-gray-500 mx-auto" />
                                                    )
                                                ) : (
                                                    feature.super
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

            <Footer />
        </main>
    )
}

