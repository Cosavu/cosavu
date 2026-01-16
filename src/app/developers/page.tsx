"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Menu,
    X,
    Copy,
    Check,
    ArrowRight
} from "lucide-react";
import { SiteFooter } from "@/components/site-footer";

export default function DevelopersPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [copiedCLI, setCopiedCLI] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const cliCommand = "npm install -g @cosavu/cli";

    const copyCLI = () => {
        navigator.clipboard.writeText(cliCommand);
        setCopiedCLI(true);
        setTimeout(() => setCopiedCLI(false), 2000);
    };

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
                        <Link href="/developers" className="text-black transition-colors font-medium">Developers</Link>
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

                {/* Mobile Menu */}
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
                            <Button className="w-full bg-black text-white rounded-full">Get Cosavu Free</Button>
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Content Area */}
            <main className="pt-32 pb-24 px-6">
                <div className="container mx-auto max-w-7xl">
                    <div className="mb-12 flex items-center gap-2 text-sm text-neutral-400 font-medium">
                        <span>Features</span>
                        <span>/</span>
                        <span className="text-neutral-600">Developer Hub</span>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">

                        {/* LEFT: CLI & IDE INSTALL */}
                        <div className="border border-neutral-200 rounded-[2rem] p-8 md:p-12 flex flex-col hover:border-neutral-300 transition-all">
                            <h2 className="text-3xl font-medium tracking-tight mb-4">IDE & CLI</h2>
                            <p className="text-neutral-500 text-lg mb-10 leading-relaxed">
                                Built to help you ship faster, right from your terminal or favorite editor.
                            </p>

                            <div className="flex items-center bg-neutral-50 border border-neutral-200 rounded-xl px-5 py-3 mb-12 group">
                                <code className="text-sm font-mono text-neutral-800 flex-grow">
                                    <span className="text-neutral-400 mr-2">curl</span>
                                    {cliCommand}
                                </code>
                                <button
                                    onClick={copyCLI}
                                    className="ml-4 text-neutral-400 hover:text-black transition-colors"
                                >
                                    {copiedCLI ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                                </button>
                            </div>

                            <div className="mt-auto">
                                <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-6">Available on</p>
                                <div className="flex items-center gap-8">
                                    <Link href="https://marketplace.visualstudio.com/items?itemName=Cosavu.cosavu-optimizer" target="_blank" title="VS Code" className="grayscale hover:grayscale-0 transition-all cursor-pointer">
                                        <Image src="/vscode.svg" alt="VS Code" width={24} height={24} />
                                    </Link>
                                    <Link href="https://open-vsx.org/extension/cosavu/cosavu-optimizer" target="_blank" title="Windsurf" className="grayscale hover:grayscale-0 transition-all cursor-pointer">
                                        <Image src="/windsurf-black-symbol.svg" alt="Windsurf" width={24} height={24} />
                                    </Link>
                                    <Link href="https://open-vsx.org/extension/cosavu/cosavu-optimizer" target="_blank" title="Cursor" className="grayscale hover:grayscale-0 transition-all cursor-pointer">
                                        <Image src="/AVATAR_CIRCLE_2D_LIGHT.png" alt="Cursor" width={24} height={24} />
                                    </Link>
                                    <Link href="https://open-vsx.org/extension/cosavu/cosavu-optimizer" target="_blank" title="Antigravity" className="grayscale hover:grayscale-0 transition-all cursor-pointer">
                                        <Image src="/antigravity.svg" alt="Antigravity" width={24} height={24} />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: API & BUILD */}
                        <div className="border border-neutral-200 rounded-[2rem] p-8 md:p-12 flex flex-col hover:border-neutral-300 transition-all bg-neutral-50/20">
                            <h2 className="text-3xl font-medium tracking-tight mb-4 text-black">Build on Cosavu</h2>
                            <p className="text-neutral-500 text-lg mb-10 leading-relaxed">
                                Integrate our optimization engine into your applications via the cloud API. Choose from <b>Cosavu Small</b> (Ultra fast), <b>Medium</b>, or <b>Large</b> based on your complexity needs.
                            </p>

                            <div className="bg-white border border-neutral-200 rounded-2xl p-6 mb-12 font-mono text-sm overflow-hidden shadow-none">
                                <div className="mb-2">
                                    <span className="text-purple-600 font-bold">POST</span> <span className="text-black">/v1/optimize</span>
                                </div>
                                <div className="text-neutral-500 mb-4">
                                    Authorization: Bearer ...
                                </div>
                                <div className="text-black">
                                    <span className="text-neutral-400">{'{'}</span>
                                    <span className="text-green-600"> "prompt"</span>: <span className="text-blue-600">"we make your search better..."</span>
                                    <span className="text-neutral-400">, ... {'}'}</span>
                                </div>
                            </div>

                            <div className="mt-auto">
                                <Link href="/developers/doc">
                                    <Button className="w-full bg-black text-white hover:bg-neutral-800 rounded-full h-14 text-lg font-medium shadow-none gap-2">
                                        API Reference
                                        <ArrowRight size={20} />
                                    </Button>
                                </Link>
                                <p className="text-xs text-neutral-400 mt-6 text-center">
                                    99.9% Uptime SLA • Production-ready
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </main>

            {/* Secondary Features (Minimal grid) */}
            <section className="py-24 px-6 border-t border-neutral-100">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid md:grid-cols-3 gap-12 text-sm">
                        <div>
                            <h3 className="font-semibold mb-3 font-mono text-xs uppercase tracking-wider text-neutral-400">Documentation</h3>
                            <p className="text-neutral-500 leading-relaxed mb-4">Learn how to integrate the core optimizer into your enterprise software.</p>
                            <Link href="#" className="font-medium hover:underline flex items-center gap-1">Get Started <ArrowRight size={14} /></Link>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-3 font-mono text-xs uppercase tracking-wider text-neutral-400">Security</h3>
                            <p className="text-neutral-500 leading-relaxed mb-4">Zero data training by default. Your proprietary data stays yours.</p>
                            <Link href="/privacy" className="font-medium hover:underline flex items-center gap-1">Privacy Policy <ArrowRight size={14} /></Link>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-3 font-mono text-xs uppercase tracking-wider text-neutral-400">Support</h3>
                            <p className="text-neutral-500 leading-relaxed mb-4">Join our Discord hub or talk to an engineer for custom integrations.</p>
                            <Link href="#" className="font-medium hover:underline flex items-center gap-1">Contact Engineering <ArrowRight size={14} /></Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <SiteFooter ctaTitle="Build distinct AI behavior." ctaButtonText="Read Documentation" ctaHref="/developers/doc" />
        </div>
    );
}
