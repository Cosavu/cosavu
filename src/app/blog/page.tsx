"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";

export default function BlogPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const posts = [
        {
            title: "Why 'Chain of Thought' is Overrated for Simple Tasks",
            date: "Jan 12, 2026",
            category: "Engineering",
            desc: "Stop wasting tokens. Here is when you actually need the model to think step-by-step.",
            slug: "why-chain-of-thought-is-overrated"
        },
        {
            title: "The Enterprise Information Leak",
            date: "Jan 05, 2026",
            category: "Security",
            desc: "How 40% of sensitive corporate data ends up in training sets via poorly structured prompts.",
            slug: "enterprise-context-leak"
        },
        {
            title: "Prompt Engineering is Dead",
            date: "Dec 15, 2025",
            category: "Opinion",
            desc: "Long live Prompt Optimization. Why manual tweaking is a waste of human potential.",
            slug: "prompt-engineering-is-dead"
        }
    ];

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

            {/* Header */}
            <section className="pt-40 pb-20 px-6">
                <div className="container mx-auto max-w-4xl">
                    <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-8">
                        The Cosavu Blog
                    </h1>
                    <p className="text-xl text-neutral-600 mb-12 max-w-2xl leading-relaxed">
                        Insights on prompt engineering, AI strategy, and product updates from the team.
                    </p>
                </div>
            </section>

            {/* Posts */}
            <section className="pb-32 px-6">
                <div className="container mx-auto max-w-4xl">
                    <div className="grid gap-12">
                        {posts.map((post, i) => (
                            <Link href={`/blog/${post.slug}`} key={i}>
                                <div className="group cursor-pointer border-b border-neutral-100 pb-12 last:border-0 hover:opacity-70 transition-opacity">
                                    <div className="flex items-center gap-4 mb-3 text-sm">
                                        <Badge variant="outline" className="text-neutral-500 border-neutral-200 font-normal">{post.category}</Badge>
                                        <span className="text-neutral-400">{post.date}</span>
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-medium mb-3 group-hover:underline decoration-neutral-300 underline-offset-4">{post.title}</h2>
                                    <p className="text-neutral-600 text-lg leading-relaxed max-w-2xl">{post.desc}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-neutral-50 text-center px-6">
                <div className="container mx-auto max-w-2xl">
                    <h2 className="text-2xl font-medium mb-4">Subscribe to our newsletter</h2>
                    <p className="text-neutral-600 mb-8">Get the latest prompting strategies delivered to your inbox.</p>
                    <div className="flex gap-4 max-w-md mx-auto">
                        <input type="email" placeholder="email@company.com" className="flex-1 h-12 px-4 rounded-full border border-neutral-200 focus:outline-none focus:ring-1 focus:ring-black" />
                        <Button className="h-12 px-6 bg-black text-white rounded-full">Subscribe</Button>
                    </div>
                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
