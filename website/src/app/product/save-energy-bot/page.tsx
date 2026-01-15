"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Menu, X, Zap } from "lucide-react";
import PromptDemo from "@/components/PromptDemo";

export default function SaveEnergyBotPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-purple-100 selection:text-purple-900 overflow-x-hidden">
            {/* Header & Nav */}
            <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
                <div className="bg-white/70 backdrop-blur-xl border border-neutral-200 rounded-full px-6 py-3 flex items-center justify-between shadow-none">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/cosavu.svg" alt="Cosavu" width={32} height={32} />
                        <span className="font-medium text-xl tracking-tight">Cosavu</span>
                    </Link>
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
                        <Link href="/product" className="hover:text-black transition-colors font-medium">Product</Link>
                        <Link href="/pricing" className="hover:text-black transition-colors">Pricing</Link>
                        <Link href="/extension" className="hover:text-black transition-colors">Extension</Link>
                        <Link href="/developers" className="hover:text-black transition-colors">Developers</Link>
                        <Link href="/enterprise" className="hover:text-black transition-colors">Enterprise</Link>
                    </div>
                    <div className="hidden md:flex items-center gap-3">
                        <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-5 h-9 text-sm shadow-none">
                            Get Started
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Product Hero */}
            <section className="pt-40 pb-20 px-4">
                <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Badge variant="outline" className="mb-6 bg-amber-50 border-amber-200 text-amber-700 px-3 py-1 rounded-full text-sm">
                            Core Product
                        </Badge>
                        <h1 className="text-4xl md:text-7xl font-medium tracking-tight mb-6 leading-[1.1]">
                            Save Energy Bot
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed mb-8">
                            The ultimate prompt refiner. Save Energy Bot (SEB) analyzes your intent, strips the fluff, and structures it for maximum AI performance.
                        </p>
                        <div className="space-y-4 mb-10">
                            {["80% token reduction", "Context-aware structuring", "Multi-model compatibility"].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center">
                                        <Check className="w-3 h-3 text-amber-700" />
                                    </div>
                                    <span className="text-neutral-700">{item}</span>
                                </div>
                            ))}
                        </div>
                        <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-8 h-12">
                            Try Live Demo Below
                        </Button>
                    </div>
                    <div className="relative aspect-video overflow-hidden border border-neutral-100">
                        <Image src="/pexels-diva-29716987.jpg" alt="Save Energy Bot" fill className="object-cover" />
                    </div>
                </div>
            </section>

            {/* Live Demo Integration */}
            <section className="py-32 bg-neutral-50 border-y border-neutral-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-3xl font-medium mb-4">Experience the transformation</h2>
                        <p className="text-neutral-500">SEB is embedded directly into our optimizer engine.</p>
                    </div>
                    <PromptDemo />
                </div>
            </section>
        </div>
    );
}
