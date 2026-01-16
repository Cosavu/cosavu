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
                        <Badge variant="outline" className="text-neutral-600 border-neutral-200">Engineering</Badge>
                        <span className="text-neutral-400 text-sm">Jan 12, 2026</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-medium tracking-tight mb-8 leading-tight">
                        Why 'Chain of Thought' is Overrated for Simple Tasks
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

            {/* Image */}
            <section className="px-6 mb-16">
                <div className="container mx-auto max-w-4xl">
                    <div className="aspect-[21/9] relative rounded-2xl overflow-hidden shadow-sm">
                        <Image
                            src="/pexels-steve-1234853.jpg"
                            alt="Chain of Thought Illustration"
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
                        In the rush to maximize model performance, "Chain of Thought" (CoT) prompting has become the default hammer for every nail. Need to summarize an email? CoT. Need to extract a date? CoT. Need to tell a joke? "Let's think step by step about why the chicken crossed the road."
                    </p>
                    <p>
                        While CoT is undeniably powerful for complex reasoning tasks - math problems, multi-step logic puzzles, and strategic planning - it introduces unnecessary latency and token costs for straightforward tasks.
                    </p>

                    <h2 className="text-2xl font-medium text-black mt-12 mb-4">The Latency Tax</h2>
                    <p>
                        Every token generated in a "thought process" is a token you pay for, both in money and in time. For a user waiting on a UI response, an extra 200 tokens of "reasoning" can mean an extra 2-5 seconds of waiting. In a real-time application, this is unacceptable.
                    </p>

                    <h2 className="text-2xl font-medium text-black mt-12 mb-4">When to Skip the Thinking</h2>
                    <p>
                        Our benchmarks show that for classification, entity extraction, and simple summarization, zero-shot or few-shot prompting performs effectively indistinguishably from CoT, but with 60% lower latency.
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Classification:</strong> Just provide clear definitions of the categories.</li>
                        <li><strong>Extraction:</strong> Use a one-shot example showing the desired JSON output.</li>
                        <li><strong>Creative Writing:</strong> CoT can actually stifle creativity by forcing a rigid structure too early.</li>
                    </ul>

                    <p>
                        At Cosavu, our optimization engine automatically detects when a prompt is "over-engineered" with unnecessary reasoning steps and prunes them, saving our enterprise customers an average of 30% on their inference bills.
                    </p>
                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
