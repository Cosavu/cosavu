"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";

export default function PrivacyPage() {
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
                <div className="container mx-auto max-w-3xl">
                    <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-8">Privacy Policy</h1>
                    <p className="text-lg text-neutral-600 mb-4">Last Updated: January 1, 2026</p>
                </div>
            </section>

            {/* Content */}
            <section className="pb-32 px-6">
                <div className="container mx-auto max-w-3xl text-neutral-800 space-y-12 leading-relaxed">
                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">1. Overview</h2>
                        <p className="mb-4">
                            At Cosavu, we believe that your data is yours. This Privacy Policy outlines what data we collect, how we use it, and the controls you have over your information. We do not sell your personal data.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">2. Data We Collect</h2>
                        <p className="mb-4">
                            <strong>Account Information:</strong> When you create an account, we collect your email address and basic profile information.
                        </p>
                        <p className="mb-4">
                            <strong>Usage Data:</strong> We collect anonymous metrics about how you use our features (e.g., number of prompts optimized) to improve the product.
                        </p>
                        <p className="mb-4">
                            <strong>Content:</strong> We process your text to provide our core services (optimization). We do not use your text inputs to train our models unless you explicitly opt-in or contribute to our open datasets.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">3. How We Use Data</h2>
                        <ul className="list-disc pl-5 space-y-2 mb-4">
                            <li>To provide, maintain, and improve our services.</li>
                            <li>To communicate with you about updates and security alerts.</li>
                            <li>To prevent fraud and abuse.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">4. Data Security</h2>
                        <p className="mb-4">
                            We implement industry-standard security measures to protect your data. All data in transit is encrypted via TLS.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">5. Your Rights</h2>
                        <p className="mb-4">
                            You have the right to access, correct, or delete your personal data. You can exercise these rights by contacting us at support@cosavu.com.
                        </p>
                    </div>
                </div>
            </section>

            <SiteFooter
                ctaTitle={<span className="block">Your data <br />stays yours. <br />Period.</span>}
                ctaButtonText="Get Cosavu Free"
                ctaHref="/#demo"
            />
        </div>
    );
}
