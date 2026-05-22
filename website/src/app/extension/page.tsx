"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Chrome, Check, Zap, Cpu, Shield, Menu, X, ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";

export default function ExtensionPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const features = [
        {
            title: "One-Click Optimization",
            description: "Replace messy text in any input field with a structured, optimized prompt instantly.",
            icon: Zap,
            color: "text-amber-500"
        },
        {
            title: "Native Integration",
            description: "Deep support for ChatGPT, Claude, Gemini, and Grok with custom UI overlays.",
            icon: Cpu,
            color: "text-[#3EFFFC]"
        },
        {
            title: "Privacy First",
            description: "No data training. Your prompts are analyzed locally or via secure, private endpoints.",
            icon: Shield,
            color: "text-green-500"
        }
    ];

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-purple-100 selection:text-purple-900 overflow-x-hidden">
            {/* Navigation */}
            <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
                <div className="bg-white/70 backdrop-blur-xl border border-neutral-200 rounded-full px-6 py-3 flex items-center justify-between shadow-none">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/cosavu.svg" alt="Cosavu" width={32} height={32} />
                        <span className="font-medium text-xl tracking-tight">Cosavu</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
                        <Link href="/product" className="hover:text-black transition-colors">Product</Link>
                        <Link href="/pricing" className="hover:text-black transition-colors">Pricing</Link>
                        <Link href="/extension" className="text-black transition-colors font-medium">Extension</Link>
                        <Link href="/developers" className="hover:text-black transition-colors">Developers</Link>
                        <Link href="/enterprise" className="hover:text-black transition-colors">Enterprise</Link>
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <Button variant="ghost" className="text-neutral-600 hover:text-black hover:bg-neutral-100 rounded-full">
                            Log In
                        </Button>
                        <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-5 shadow-none">
                            Install Extension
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
                            <Link href="/pricing" onClick={toggleMenu}>Pricing</Link>
                            <Link href="/extension" onClick={toggleMenu}>Extension</Link>
                            <Link href="/developers" onClick={toggleMenu}>Developers</Link>
                            <Link href="/enterprise" onClick={toggleMenu}>Enterprise</Link>
                        </div>
                        <div className="flex flex-col gap-3 pt-4 border-t border-neutral-100">
                            <Button variant="ghost" className="w-full justify-start">Log In</Button>
                            <Button className="w-full bg-black text-white rounded-full">Install Extension</Button>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="pt-40 pb-20 px-4">
                <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <Badge variant="outline" className="mb-6 bg-neutral-100 border-neutral-200 text-neutral-700 px-3 py-1 rounded-full text-sm">
                            <Chrome className="w-3.5 h-3.5 mr-1.5 inline" />
                            Chrome Extension
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-6 leading-[1.1]">
                            The AI Optimizer inside your browser.
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed mb-10">
                            Stop switching tabs. Cosavu Extension lives where you work—optimizing your prompts directly in ChatGPT, Claude, Gemini, and 100+ other sites.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-10 h-14 text-lg shadow-none">
                                Add to Chrome — Free
                            </Button>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-neutral-200 overflow-hidden">
                                        <Image src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" width={40} height={40} />
                                    </div>
                                ))}
                            </div>
                            <p className="text-sm font-medium text-neutral-500">
                                Trusted by <span className="text-black">5,000+</span> knowledge workers
                            </p>
                        </div>
                    </div>
                    <div className="relative flex justify-center perspective-1000"
                        onMouseMove={(e) => {
                            const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
                            const x = (e.clientX - left - width / 2) / 8;
                            const y = (e.clientY - top - height / 2) / 8;
                            e.currentTarget.style.transform = `rotateY(${x}deg) rotateX(${-y}deg) scale(1.1)`;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
                        }}
                        style={{ transition: "transform 0.1s ease-out" }}
                    >
                        <div className="absolute -inset-4 bg-gradient-to-tr from-purple-100 to-amber-100 blur-3xl opacity-50 z-0 rounded-full pointer-events-none"></div>
                        <div className="relative z-10 flex justify-center transition-transform duration-200 ease-out will-change-transform">
                            <Image
                                src="/chatgpt.com_ 1.svg"
                                alt="Extension Mockup"
                                width={280}
                                height={210}
                                className="w-[280px] h-auto rounded-xl"
                                style={{ transformStyle: "preserve-3d" }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-32 bg-neutral-50 border-y border-neutral-100">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-12">
                        {features.map((feature, i) => (
                            <div key={i} className="space-y-4">
                                <div className={`w-12 h-12 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center ${feature.color} shadow-sm`}>
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-medium">{feature.title}</h3>
                                <p className="text-neutral-500 leading-relaxed text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Compatibility Section */}
            <section className="py-32">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-medium mb-16">Compatible with all your favorite AI tools</h2>
                    <div className="flex flex-wrap justify-center gap-12 grayscale opacity-50 contrast-125">
                        {/* We can use text for now since we don't have all brand logos */}
                        <div className="text-2xl font-bold tracking-tighter">ChatGPT</div>
                        <div className="text-2xl font-bold tracking-tighter">Claude</div>
                        <div className="text-2xl font-bold tracking-tighter">GensChat</div>
                        <div className="text-2xl font-bold tracking-tighter">Gemini</div>
                        <div className="text-2xl font-bold tracking-tighter">Grok</div>
                        <div className="text-2xl font-bold tracking-tighter">DeepSeek</div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <SiteFooter />
        </div>
    );
}
