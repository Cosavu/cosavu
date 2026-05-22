"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowRight, Menu, X, Shield, Zap, Code2, MessageSquare, Linkedin, Twitter, Instagram, Facebook } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";

export default function ProductsPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const products = [
        {
            id: "save-energy-bot",
            name: "Save Energy Bot",
            tagline: "The core prompt optimization engine.",
            description: "Transforms messy, verbose intent into clean, structural instructions. Designed to reduce token noise by up to 80% while increasing output accuracy.",
            icon: Zap,
            color: "text-amber-500",
            image: "/pexels-diva-29716987.jpg",
            href: "/product/save-energy-bot"
        },
        {
            id: "cosavu-developers",
            name: "Cosavu Developers",
            tagline: "Built for engineers and complex LLM workflows.",
            description: "Advanced debugging, context-aware code generation, and team-wide prompt standardization. Includes seamless integration for IDEs and CLI.",
            icon: Code2,
            color: "text-[#3EFFFC]",
            image: "/pexels-kseniya-lapteva-93670191-9175415.jpg",
            href: "/developers"
        },
        {
            id: "workspace-energy-saver",
            name: "Workspace Energy Saver",
            tagline: "Enterprise-grade efficiency for teams.",
            description: "Collaborative prompt management for Notion, Google Docs, and internal tools. Standardize outputs across your entire organization with governing controls.",
            icon: Shield,
            color: "text-green-500",
            image: "/pexels-kseniya-lapteva-93670191-9176225.jpg",
            href: "/enterprise"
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
                        <Link href="/product" className="text-black transition-colors font-medium">Product</Link>
                        <Link href="/pricing" className="hover:text-black transition-colors">Pricing</Link>
                        <Link href="/extension" className="hover:text-black transition-colors">Extension</Link>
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
                            <Link href="/pricing" onClick={toggleMenu}>Pricing</Link>
                            <Link href="/extension" onClick={toggleMenu}>Extension</Link>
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

            {/* Header */}
            <section className="pt-40 pb-20 px-4">
                <div className="container mx-auto text-center max-w-3xl">
                    <Badge variant="outline" className="mb-6 bg-neutral-100 border-neutral-200 text-neutral-700 px-3 py-1 rounded-full text-sm">
                        Our Products
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">
                        The Cosavu Ecosystem
                    </h1>
                    <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto">
                        Tools built to help you interact with AI more effectively. From individual prompt builders to enterprise-wide standardization.
                    </p>
                </div>
            </section>

            {/* Product Cards Grid */}
            <section className="pb-32 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
                        {products.map((product, i) => (
                            <Link key={i} href={product.href} className="group">
                                <Card className="p-0 border-neutral-200 shadow-none rounded-[2.5rem] overflow-hidden h-full hover:border-black transition-all group-hover:-translate-y-2">
                                    <div className="relative h-48 bg-neutral-50 flex items-center justify-center">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                        />
                                    </div>
                                    <div className="p-8">
                                        <div className="flex items-center gap-2 mb-4">
                                            <product.icon className={`w-5 h-5 ${product.color}`} />
                                            <h3 className="text-xl font-medium text-black">{product.name}</h3>
                                        </div>
                                        <p className="text-neutral-900 font-medium text-sm mb-3">
                                            {product.tagline}
                                        </p>
                                        <p className="text-neutral-500 text-sm mb-8 leading-relaxed">
                                            {product.description}
                                        </p>
                                        <div className="flex items-center text-sm font-medium group-hover:gap-2 transition-all">
                                            Explore {product.name} <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <SiteFooter ctaTitle={<>The right tool <br />for every prompt.</>} ctaButtonText="Explore Products" ctaHref="#" />
        </div>
    );
}
