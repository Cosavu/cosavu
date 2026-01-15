"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Shield, Layout, Users } from "lucide-react";

export default function WorkspacePage() {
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

            <section className="pt-40 pb-20 px-4">
                <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Badge variant="outline" className="mb-6 bg-green-50 border-green-200 text-green-700 px-3 py-1 rounded-full text-sm">
                            For Teams
                        </Badge>
                        <h1 className="text-4xl md:text-7xl font-medium tracking-tight mb-6 leading-[1.1]">
                            Workspace Energy Saver
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed mb-8">
                            Standardize and optimize AI usage across your entire organization. Reduce wasted tokens and ensure consistent, high-quality outputs team-wide.
                        </p>
                        <ul className="space-y-6 mb-10">
                            {[
                                { icon: Layout, title: "Shared Knowledge Base", desc: "Centralize your best-performing prompts." },
                                { icon: Users, title: "Role-Based Access", desc: "Control who can access Developer-tier models." },
                                { icon: Shield, title: "Enterprise Privacy", desc: "GDPR-compliant and no data training." }
                            ].map((item, i) => (
                                <li key={i} className="flex gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                                        <item.icon className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-neutral-900">{item.title}</h3>
                                        <p className="text-sm text-neutral-500">{item.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-8 h-12">
                            Request Team Demo
                        </Button>
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden border border-neutral-100">
                        <Image src="/pexels-kseniya-lapteva-93670191-9176225.jpg" alt="Workspace Energy Saver" fill className="object-cover" />
                    </div>
                </div>
            </section>
        </div>
    );
}
