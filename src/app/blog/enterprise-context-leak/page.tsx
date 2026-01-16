"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";

export default function BlogPost() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-neutral-100 selection:text-black overflow-x-hidden">
            {/* Navigation */}
            <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
                <div className="bg-white/70 backdrop-blur-xl border border-neutral-200 rounded-full px-6 py-3 flex items-center justify-between shadow-none">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/cosavu.svg" alt="Cosavu" width={32} height={32} />
                        <span className="font-medium text-xl tracking-tight">Cosavu</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
                        <Link href="/product" className="hover:text-black transition-colors">Product</Link>
                        <Link href="/extension" className="hover:text-black transition-colors">Extension</Link>
                        <Link href="/pricing" className="hover:text-black transition-colors">Pricing</Link>
                        <Link href="/developers" className="hover:text-black transition-colors">Developers</Link>
                        <Link href="/enterprise" className="hover:text-black transition-colors">Enterprise</Link>
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <Button variant="ghost" className="text-neutral-600 hover:text-black hover:bg-neutral-100 rounded-full">
                            Log In
                        </Button>
                        <Link href="/#demo">
                            <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-5 shadow-none">
                                Get Cosavu Free
                            </Button>
                        </Link>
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
                            <Link href="/#demo">
                                <Button className="w-full bg-black text-white rounded-full">Get Cosavu Free</Button>
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* Post Header */}
            <section className="pt-40 pb-12 px-6">
                <div className="container mx-auto max-w-3xl">
                    <Link href="/blog" className="inline-flex items-center text-sm font-medium text-neutral-500 hover:text-black transition-colors mb-8">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Blog
                    </Link>
                    <div className="mb-6 flex items-center gap-3">
                        <Badge variant="outline" className="text-neutral-600 border-neutral-200">Security</Badge>
                        <span className="text-neutral-400 text-sm">Jan 05, 2026</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-medium tracking-tight mb-8 leading-tight">
                        The Enterprise Information Leak
                    </h1>
                    <div className="flex items-center gap-3 border-b border-neutral-100 pb-12">
                        <div className="w-10 h-10 rounded-full bg-neutral-200 overflow-hidden relative">
                            {/* Author Avatar Placeholder */}
                            <div className="absolute inset-0 bg-neutral-300"></div>
                        </div>
                        <div>
                            <p className="font-medium text-sm">Thishyaketh</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Image Placeholder */}
            {/* Image */}
            <section className="px-6 mb-16">
                <div className="container mx-auto max-w-4xl">
                    <div className="aspect-[21/9] relative rounded-2xl overflow-hidden shadow-sm">
                        <Image
                            src="/pexels-steve-1690351.jpg"
                            alt="Enterprise Data Leak Illustration"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="pb-32 px-6">
                <div className="container mx-auto max-w-2xl text-lg leading-relaxed text-neutral-700 space-y-8">
                    <p>
                        "Just paste the Q4 report and summarize it." This simple instruction is happening thousands of times a day in your organization. And in about 40% of cases, that data is leaving your secure boundary.
                    </p>
                    <p>
                        The "Data Leak" isn't malicious; it's structural. Employees want to use LLMs to do their jobs faster. When the official tools are clunky or restricted, they turn to public web interfaces. They paste strategies, PII, and code into model windows that treat inputs as training data.
                    </p>

                    <h2 className="text-2xl font-medium text-black mt-12 mb-4">Structuring for Security</h2>
                    <p>
                        The solution isn't to ban LLMs - that's fighting gravity. The solution is to structure the interaction. By providing dedicated, enterprise-grade prompt interfaces that sanitize inputs *before* they hit the model, you enable productivity without sacrificing security.
                    </p>

                    <h2 className="text-2xl font-medium text-black mt-12 mb-4">PII Redaction on the Fly</h2>
                    <p>
                        Cosavu's Enterprise tier introduces real-time PII detection. If a user pastes a customer list, our local-first heuristics engine flags and redacts names, emails, and SSNs before the prompt is ever sent to the inference provider. The model sees "[CUSTOMER_NAME]" instead of "John Doe", performs the analysis, and we re-hydrate the data locally on the return trip.
                    </p>
                    <p>
                        It's a seamless experience for the user, and a compliant one for the organization.
                    </p>
                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
