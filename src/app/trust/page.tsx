"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Shield, Server } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { Card } from "@/components/ui/card";

export default function TrustPage() {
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

            {/* Header */}
            <section className="pt-40 pb-20 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <div className="inline-flex items-center justify-center p-3 mb-6 bg-green-50 rounded-full text-green-700">
                        <Shield className="w-6 h-6" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-8">Trust & Security Center</h1>
                    <p className="text-lg text-neutral-600 mb-4 max-w-2xl mx-auto">
                        Security, privacy, and compliance are at the core of our platform. We are committed to maintaining the highest standards to protect your data.
                    </p>
                </div>
            </section>

            {/* Compliance Grid */}
            <section className="pb-32 px-6">
                <div className="container mx-auto max-w-5xl">
                    <div className="grid md:grid-cols-2 gap-8 mb-20">

                        <Card className="p-8 border-neutral-200 shadow-none">
                            <Server className="w-8 h-8 text-black mb-6" />
                            <h3 className="text-2xl font-medium mb-4">Data Residency</h3>
                            <p className="text-neutral-600 leading-relaxed">
                                Depending on your plan, we offer options to pin your data to specific geographic regions (e.g., US, EU) to meet compliance requirements.
                            </p>
                        </Card>
                        <Card className="p-8 border-neutral-200 shadow-none">
                            <Shield className="w-8 h-8 text-black mb-6" />
                            <h3 className="text-2xl font-medium mb-4">Zero Training Policy</h3>
                            <p className="text-neutral-600 leading-relaxed">
                                Cosavu does not use customer data from the Enterprise tiers to train our foundation models. Your intellectual property remains yours.
                            </p>
                        </Card>
                    </div>


                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
