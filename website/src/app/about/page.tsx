"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Users, Globe, Target, Smile } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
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

            {/* Hero */}
            <section className="pt-40 pb-20 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <h1 className="text-4xl md:text-7xl font-medium tracking-tight mb-8">
                        We help humans <br /> speak AI.
                    </h1>
                    <p className="text-xl text-neutral-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                        LLMs are powerful, but they need clear instructions. We build the infrastructure that translates human intent into machine-perfect prompts.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="py-20 bg-neutral-50 px-6">
                <div className="container mx-auto max-w-5xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-medium mb-6">The Context Gap</h2>
                            <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                                The biggest bottleneck in AI adoption isn't the model—it's the prompt. Teams waste hours rewriting, retrying, and getting mediocre results because they don't know the "magic words."
                            </p>
                            <p className="text-neutral-600 text-lg leading-relaxed">
                                Cosavu bridges this gap. We structure, optimize, and refine your input so models give you exactly what you need, the first time.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <Card className="p-6 border-none shadow-none bg-white">
                                <Target className="w-8 h-8 mb-4 text-black" />
                                <h3 className="font-medium text-lg">Precision</h3>
                                <p className="text-sm text-neutral-500 mt-2">No more hallucinations.</p>
                            </Card>
                            <Card className="p-6 border-none shadow-none bg-white">
                                <Users className="w-8 h-8 mb-4 text-black" />
                                <h3 className="font-medium text-lg">Democracy</h3>
                                <p className="text-sm text-neutral-500 mt-2">Pro results for everyone.</p>
                            </Card>
                            <Card className="p-6 border-none shadow-none bg-white">
                                <Globe className="w-8 h-8 mb-4 text-black" />
                                <h3 className="font-medium text-lg">Universal</h3>
                                <p className="text-sm text-neutral-500 mt-2">Works with any LLM.</p>
                            </Card>
                            <Card className="p-6 border-none shadow-none bg-white">
                                <Smile className="w-8 h-8 mb-4 text-black" />
                                <h3 className="font-medium text-lg">Human</h3>
                                <p className="text-sm text-neutral-500 mt-2">Built for people.</p>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-32 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-3xl font-medium mb-16">Our Philosophy</h2>
                    <div className="grid md:grid-cols-3 gap-12">
                        <div>
                            <h3 className="text-xl font-medium mb-3">Clarity over Hype</h3>
                            <p className="text-neutral-600">We don't sell "magic." We sell structure, logic, and proven optimization techniques.</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-medium mb-3">Action over Talk</h3>
                            <p className="text-neutral-600">Our tools don't lecture you on how to prompt. They just do it for you.</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-medium mb-3">Privacy First</h3>
                            <p className="text-neutral-600">Your ideas are yours. We build tools that respect your data ownership.</p>
                        </div>
                    </div>
                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
