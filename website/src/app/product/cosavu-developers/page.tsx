"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Code2, Terminal, Cpu } from "lucide-react";

export default function DevelopersPage() {
    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-purple-100 selection:text-purple-900 overflow-x-hidden">
            <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
                <div className="bg-white/70 backdrop-blur-xl border border-neutral-200 rounded-full px-6 py-3 flex items-center justify-between shadow-none">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/cosavu.svg" alt="Cosavu" width={32} height={32} />
                        <span className="font-medium text-xl tracking-tight">Cosavu</span>
                    </Link>
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
                        <Link href="/product" className="hover:text-black transition-colors">Product</Link>
                        <Link href="/pricing" className="hover:text-black transition-colors">Pricing</Link>
                        <Link href="/extension" className="hover:text-black transition-colors">Extension</Link>
                        <Link href="/developers" className="hover:text-black transition-colors font-medium">Developers</Link>
                        <Link href="/enterprise" className="hover:text-black transition-colors">Enterprise</Link>
                    </div>
                    <div className="hidden md:flex items-center gap-3">
                        <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-5 h-9 text-sm shadow-none">
                            Get Started
                        </Button>
                    </div>
                </div>
            </nav>

            <section className="pt-40 pb-20 px-4">
                <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Badge variant="outline" className="mb-6 bg-[#3EFFFC]/10 border-[#3EFFFC]/30 text-[#3EFFFC] px-3 py-1 rounded-full text-sm">
                            For Engineers
                        </Badge>
                        <h1 className="text-4xl md:text-7xl font-medium tracking-tight mb-6 leading-[1.1]">
                            Cosavu Developers
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed mb-8">
                            Empower your technical workflows with advanced prompt engineering tools, API access, and custom model optimization.
                        </p>
                        <div className="grid grid-cols-2 gap-6 mb-10">
                            {[
                                { icon: Terminal, name: "CLI Integration" },
                                { icon: Code2, name: "API Reference" },
                                { icon: Cpu, name: "Advanced Logic" },
                                { icon: Shield, name: "Secure Context" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <item.icon className="w-5 h-5 text-[#3EFFFC]" />
                                    <span className="text-sm font-medium">{item.name}</span>
                                </div>
                            ))}
                        </div>
                        <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-8 h-12">
                            Access Documentation
                        </Button>
                    </div>
                    <div className="relative aspect-square overflow-hidden border border-neutral-100 flex items-center justify-center">
                        <Image src="/pexels-kseniya-lapteva-93670191-9175415.jpg" alt="Cosavu Developers" fill className="object-cover" />
                    </div>
                </div>
            </section>
        </div>
    );
}

const Shield = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /></svg>
);
