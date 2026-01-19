"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Check, Menu, X, Zap } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";

export default function PricingPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [currency, setCurrency] = useState<"USD" | "INR">("USD");
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const plans = [
        {
            name: "Free",
            priceUSD: "0",
            priceINR: "0",
            description: "Perfect for trying out Cosavu",
            features: [
                "Full Access to Cosavu Small",
                "Advanced Structural Analysis",
                "Standard Response Time",
                "Free Chrome Extension"
            ],
            buttonText: "Start for free",
            highlight: false,
            href: "/login"
        },
        {
            name: "Pro",
            priceUSD: "5",
            priceINR: "450",
            description: "For power users who need more depth",
            features: [
                "Full Access to Cosavu Medium",
                "Advanced Structural Analysis",
                "Priority Support",
                "Premium Output Control"
            ],
            buttonText: "Upgrade to Pro",
            highlight: true,
            href: "https://buy.stripe.com/test_7sY8wPau9ao8b9Tc4ocfK00"
        },
        {
            name: "Developer",
            priceUSD: "20",
            priceINR: "1800",
            description: "Built for engineers and complex workflows",
            features: [
                "Full Access to Cosavu Large",
                "Native support to Cursor, VS Code, Antigravity, Windsurf",
                "Custom Code Audits",
                "API Documentation access"
            ],
            buttonText: "Join as Developer",
            highlight: false,
            href: "https://buy.stripe.com/test_cNi5kD31Hcwg1zj5G0cfK01"
        },
        {
            name: "Enterprise",
            priceUSD: "Custom",
            priceINR: "Custom",
            description: "Full workspace optimization & cost control",
            features: [
                "Cosavu Access in Slack, Notion, Docs & Teams",
                "60% reduction in LLM credits costs",
                "Unlimited Access to Small, Medium & Large",
                "Priority Technical Support"
            ],
            buttonText: "Contact Sales",
            highlight: false,
            href: "mailto:support@cosavu.com"
        }
    ];

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-purple-100 selection:text-purple-900 overflow-x-hidden">
            {/* Navigation (Mirroring landing page) */}
            <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
                <div className="bg-white/70 backdrop-blur-xl border border-neutral-200 rounded-full px-6 py-3 flex items-center justify-between shadow-none">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/cosavu.svg" alt="Cosavu" width={32} height={32} />
                        <span className="font-medium text-xl tracking-tight">Cosavu</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
                        <Link href="/product" className="hover:text-black transition-colors">Product</Link>
                        <Link href="/extension" className="hover:text-black transition-colors">Extension</Link>
                        <Link href="/pricing" className="text-black transition-colors font-medium">Pricing</Link>
                        <Link href="/developers" className="hover:text-black transition-colors">Developers</Link>
                        <Link href="/enterprise" className="hover:text-black transition-colors">Enterprise</Link>
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <Button variant="ghost" className="text-neutral-600 hover:text-black hover:bg-neutral-100 rounded-full">
                            Log In
                        </Button>
                        <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-5 shadow-none">
                            Get Cosavu Free
                        </Button>
                    </div>

                    <button className="md:hidden p-2" onClick={toggleMenu}>
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {isMenuOpen && (
                    <div className="md:hidden mt-2 bg-white/90 backdrop-blur-xl border border-neutral-200 rounded-3xl p-4 space-y-4 shadow-none">
                        <div className="flex flex-col gap-4 text-sm font-medium text-neutral-600">
                            <Link href="/product" onClick={toggleMenu}>Product</Link>
                            <Link href="/extension" onClick={toggleMenu}>Extension</Link>
                            <Link href="/pricing" onClick={toggleMenu}>Pricing</Link>
                            <Link href="/developers" onClick={toggleMenu}>Developers</Link>
                            <Link href="/enterprise" onClick={toggleMenu}>Enterprise</Link>
                        </div>
                        <div className="flex flex-col gap-3 pt-4 border-t border-neutral-100">
                            <Button variant="ghost" className="w-full justify-start">Log In</Button>
                            <Button className="w-full bg-black text-white rounded-full">Get Cosavu Free</Button>
                        </div>
                    </div>
                )}
            </nav>

            {/* Pricing Header */}
            <section className="pt-40 pb-20 px-4">
                <div className="container mx-auto text-center max-w-3xl">
                    <Badge variant="outline" className="mb-6 bg-neutral-100 border-neutral-200 text-neutral-700 px-3 py-1 rounded-full text-sm">
                        Pricing
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">
                        Scale your prompts <br /> without the noise.
                    </h1>
                    <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto">
                        Whether you're starting out or building complex workflows, there’s a plan for you. Use credits more efficiently and get better results.
                    </p>
                </div>
            </section>

            {/* Pricing Tabs & Cards */}
            <section className="pb-32 px-4">
                <div className="container mx-auto max-w-7xl">
                    <div className="flex justify-center mb-12">
                        <div className="bg-neutral-100 p-1 rounded-full inline-flex">
                            <button
                                onClick={() => setCurrency("USD")}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${currency === "USD" ? "bg-white text-black shadow-sm" : "text-neutral-500 hover:text-black"
                                    }`}
                            >
                                USD
                            </button>
                            <button
                                onClick={() => setCurrency("INR")}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${currency === "INR" ? "bg-white text-black shadow-sm" : "text-neutral-500 hover:text-black"
                                    }`}
                            >
                                INR
                            </button>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {plans.map((plan, i) => {
                            const price = currency === "USD" ? plan.priceUSD : plan.priceINR;
                            const symbol = currency === "USD" ? "$" : "₹";

                            return (
                                <Card
                                    key={i}
                                    className={`relative p-8 flex flex-col border-neutral-200 shadow-none transition-all ${plan.highlight ? 'border-black ring-1 ring-black scale-105 z-10' : 'hover:border-neutral-400'
                                        }`}
                                >
                                    {plan.highlight && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                            Most Popular
                                        </div>
                                    )}

                                    <div className="mb-8">
                                        <h3 className="text-xl font-medium mb-2">{plan.name}</h3>
                                        <div className="flex items-baseline gap-1">
                                            {price === "Custom" ? (
                                                <span className="text-4xl font-bold">Custom</span>
                                            ) : (
                                                <>
                                                    <span className="text-4xl font-bold">{symbol}{price}</span>
                                                    <span className="text-neutral-500 text-sm">/mo</span>
                                                </>
                                            )}
                                        </div>
                                        <p className="text-neutral-500 text-sm mt-4 leading-relaxed">
                                            {plan.description}
                                        </p>
                                    </div>

                                    <div className="space-y-4 mb-10 flex-grow">
                                        {plan.features.map((feature, j) => (
                                            <div key={j} className="flex items-start gap-3">
                                                <div className="w-5 h-5 rounded-full bg-neutral-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                    <Check className="w-3 h-3 text-black" />
                                                </div>
                                                <span className="text-sm text-neutral-600">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Button
                                        asChild
                                        className={`w-full rounded-full h-12 text-sm font-medium shadow-none transition-all ${plan.highlight
                                            ? 'bg-black text-white hover:bg-neutral-800'
                                            : 'bg-white border border-neutral-200 text-black hover:bg-neutral-50'
                                            }`}
                                    >
                                        <Link href={plan.href}>
                                            {plan.buttonText}
                                        </Link>
                                    </Button>
                                </Card>
                            );
                        })}
                    </div>

                    <div className="mt-20 text-center">
                        <p className="text-neutral-500 text-sm flex items-center justify-center gap-2">
                            <Zap className="w-4 h-4 text-purple-500" />
                            Need more credits? Add Pay As You Go credits to any plan.
                        </p>
                    </div>
                </div>
            </section>



            {/* Footer (Mirroring landing page) */}
            <SiteFooter ctaTitle="Stop paying for credits noise." ctaButtonText="Start for Free" ctaHref="/#demo" />
        </div>
    );
}
