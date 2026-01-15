"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";

export default function TermsPage() {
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
                    <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-8">Terms of Service</h1>
                    <p className="text-lg text-neutral-600 mb-4">Effective Date: January 1, 2026</p>
                </div>
            </section>

            {/* Content */}
            <section className="pb-32 px-6">
                <div className="container mx-auto max-w-3xl text-neutral-800 space-y-12 leading-relaxed">
                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">1. Introduction</h2>
                        <p className="mb-4">
                            Welcome to Cosavu. By accessing or using our website, extension, or services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">2. Using our Services</h2>
                        <p className="mb-4">
                            You must follow any policies made available to you within the Services. Don't misuse our Services. For example, don't interfere with our Services or try to access them using a method other than the interface and the instructions that we provide.
                        </p>
                        <p>
                            We may suspend or stop providing our Services to you if you do not comply with our terms or policies or if we are investigating suspected misconduct.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">3. Your Cosavu Account</h2>
                        <p className="mb-4">
                            You may need a Cosavu Account in order to use some of our Services. You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer, and you agree to accept responsibility for all activities that occur under your account or password.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">4. Privacy and Copyright Protection</h2>
                        <p className="mb-4">
                            Cosavu's privacy policies explain how we treat your personal data and protect your privacy when you use our Services. By using our Services, you agree that Cosavu can use such data in accordance with our privacy policies.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">5. Modifying and Terminating our Services</h2>
                        <p className="mb-4">
                            We are constantly changing and improving our Services. We may add or remove functionalities or features, and we may suspend or stop a Service altogether.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-medium mb-4 text-black">6. Liability for our Services</h2>
                        <p className="mb-4">
                            To the extent permitted by law, Cosavu, and Cosavu's suppliers and distributors, will not be responsible for lost profits, revenues, or data, financial losses or indirect, special, consequential, exemplary, or punitive damages.
                        </p>
                    </div>
                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
