"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Menu,
    X,
    Check,
    Zap,
    Shield,
    BarChart3,
    Globe,
    ArrowRight,
    Building2,
    Lock,
    Code2
} from "lucide-react";
import { SiteFooter } from "@/components/site-footer";

export default function EnterprisePage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const solutions = [
        {
            title: "Universal SEB Integration",
            description: "Deploy the Save Energy Bot across all your workspace apps—Slack, Notion, Google Docs, and Microsoft Teams—to optimize prompts at the source.",
            icon: Zap,
            color: "text-amber-500"
        },
        {
            title: "Cost Control",
            description: "Cut your LLM spend by 60-80% by stripping token noise before it hits your production models.",
            icon: BarChart3,
            color: "text-blue-500"
        },
        {
            title: "Enterprise Governance",
            description: "Manage custom system instructions and enforce prompt standardization across whole departments.",
            icon: Shield,
            color: "text-green-500"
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
                        <Link href="/enterprise" className="text-black transition-colors font-medium">Enterprise</Link>
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <Button variant="ghost" className="text-neutral-600 hover:text-black hover:bg-neutral-100 rounded-full">
                            Log In
                        </Button>
                        <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-5 shadow-none">
                            Contact Sales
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
                            <Button className="w-full bg-black text-white rounded-full">Contact Sales</Button>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="pt-48 pb-24 px-6">
                <div className="container mx-auto max-w-7xl text-center">
                    <Badge variant="outline" className="mb-6 bg-neutral-50 border-neutral-200 text-neutral-600 px-4 py-1.5 rounded-full text-sm font-medium flex-inline gap-2">
                        <Building2 className="w-3.5 h-3.5" />
                        Built for Scale
                    </Badge>
                    <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-8 leading-[1.05] max-w-4xl mx-auto">
                        Unified Intelligence. <br />
                        <span className="text-neutral-400">Zero Token Waste.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-neutral-500 leading-relaxed max-w-2xl mx-auto mb-12">
                        Deploy the **Save Energy Bot (SEB)** across your entire organization to cut LLM costs by **60-80%** while improving output quality.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button className="h-14 px-10 bg-black text-white text-lg font-medium rounded-full hover:bg-neutral-800 transition-all shadow-none">
                            Request Enterprise Demo
                        </Button>
                        <Button variant="outline" className="h-14 px-10 border-neutral-200 text-lg font-medium rounded-full hover:bg-neutral-50 transition-all shadow-none">
                            View Pricing Models
                        </Button>
                    </div>
                </div>
            </section>

            {/* Dashboard Visual Section */}
            <section className="py-12 px-6">
                <div className="container mx-auto max-w-6xl">
                    <div className="relative border border-neutral-200 rounded-[2.5rem] bg-neutral-50/50 overflow-hidden aspect-[16/9] flex items-center justify-center">
                        <Image
                            src="/pexels-davidgari-18325213.jpg"
                            alt="Cosavu Enterprise Dashboard"
                            fill
                            className="object-cover opacity-90 contrast-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                        <div className="absolute inset-0 z-10 p-12 flex flex-col items-center justify-center gap-12 pointer-events-none">
                            <div className="flex flex-wrap justify-between w-full max-w-5xl gap-8 pointer-events-auto">
                                <div className="bg-white/80 backdrop-blur-xl border border-white/20 px-8 py-6 rounded-3xl shadow-xl animate-in fade-in slide-in-from-left-4 duration-700">
                                    <div className="text-4xl font-bold text-black">-74%</div>
                                    <div className="text-neutral-500 text-xs font-bold uppercase tracking-wider mt-1">Avg. Token Savings</div>
                                </div>
                                <div className="bg-white/80 backdrop-blur-xl border border-white/20 px-8 py-6 rounded-3xl shadow-xl animate-in fade-in slide-in-from-right-4 duration-1000">
                                    <div className="text-4xl font-bold text-black">300ms</div>
                                    <div className="text-neutral-500 text-xs font-bold uppercase tracking-wider mt-1">Optimization Speed</div>
                                </div>
                            </div>

                            <div className="bg-white/80 backdrop-blur-xl border border-white/20 px-12 py-8 rounded-[2.5rem] text-center shadow-2xl animate-in fade-in zoom-in duration-1000 pointer-events-auto">
                                <div className="text-6xl font-bold text-black mb-1">820M+</div>
                                <div className="text-neutral-500 text-xs font-bold uppercase tracking-widest">Total Workspace Tokens Saved</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Value Props */}
            <section className="py-32 px-6">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid md:grid-cols-3 gap-12">
                        {solutions.map((solution, i) => (
                            <div key={i} className="flex flex-col items-start gap-6 p-8 border border-neutral-100 rounded-3xl hover:border-neutral-200 transition-colors">
                                <div className={`w-12 h-12 rounded-2xl bg-white border border-neutral-100 flex items-center justify-center shadow-none ${solution.color}`}>
                                    <solution.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-medium mb-3">{solution.title}</h3>
                                    <p className="text-neutral-500 leading-relaxed">
                                        {solution.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Access Overview */}
            <section className="py-24 px-6 border-t border-neutral-100 bg-white">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-8">What Enterprise gets access to</h2>
                            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
                                {[
                                    "Save Energy Bot (SEB) across all apps",
                                    "60-80% lower token consumption",
                                    "Multi-department prompt governance",
                                    "Custom fine-tuned system prompts",
                                    "SSO, SAML & SCIM provisioning",
                                    "Unlimited access to Developer Models",
                                    "Regional data residency (EU/US/IN)",
                                    "White-glove deployment support"
                                ].map((perk, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-neutral-900 flex items-center justify-center">
                                            <Check className="w-3 h-3 text-white" />
                                        </div>
                                        <span className="text-neutral-700 font-medium">{perk}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-neutral-50 border border-neutral-200 rounded-[2.5rem] p-10">
                            <h3 className="text-xl font-medium mb-4">Workspace Integration</h3>
                            <p className="text-neutral-500 mb-8">Enterprise enables background optimization. Your team writes prompts normally—Cosavu SEB optimizes them before they reach the LLM API.</p>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center p-4 bg-white border border-neutral-200 rounded-2xl">
                                    <span className="font-medium">Raw Tokens</span>
                                    <span className="text-neutral-400 line-through">1,400 tokens</span>
                                </div>
                                <div className="flex justify-between items-center p-4 bg-white border border-neutral-200 rounded-2xl">
                                    <span className="font-medium text-black">SEB Optimized</span>
                                    <span className="text-black font-bold">280 tokens</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Optimizer Models Section */}
            <section className="py-24 px-6 bg-neutral-50/50 border-y border-neutral-100">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4">The Optimizer Engine</h2>
                        <p className="text-neutral-500 text-lg">Three specialized models designed for different prompt complexity tiers.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Cosavu Small",
                                role: "Ultra-Fast Refiner",
                                desc: "Optimized for chat-based inputs and quick formatting tasks. Minimal latency, high efficiency.",
                                cap: "Up to 5k Context"
                            },
                            {
                                name: "Cosavu Medium",
                                role: "Structural Analyzer",
                                desc: "Best for complex documents and multi-step instructions. Balances depth with processing speed.",
                                cap: "Up to 32k Context"
                            },
                            {
                                name: "Cosavu Large",
                                role: "Context Architect",
                                desc: "Handles entire codebases and massive knowledge bases. Our most powerful model for precision engineering.",
                                cap: "Up to 128k Context"
                            }
                        ].map((model, i) => (
                            <div key={i} className="bg-white border border-neutral-200 p-8 rounded-[2rem] hover:border-neutral-300 transition-all flex flex-col">
                                <Badge className="w-fit mb-4 bg-neutral-100 text-neutral-600 border-none px-3 py-1">{model.role}</Badge>
                                <h3 className="text-2xl font-medium mb-3">{model.name}</h3>
                                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-grow">
                                    {model.desc}
                                </p>
                                <div className="pt-6 border-t border-neutral-100 text-sm font-medium text-black">
                                    {model.cap}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Deep Dive: Technical Strategy */}
            <section className="py-24 px-6 border-t border-neutral-100">
                <div className="container mx-auto max-w-4xl">
                    <div className="text-center mb-16">
                        <Badge variant="outline" className="mb-4 bg-neutral-50 text-neutral-600 border-neutral-200">The Technology</Badge>
                        <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-6">Token Leaks are Structural. <br />Fix them at the source.</h2>
                        <p className="text-lg text-neutral-500 leading-relaxed max-w-2xl mx-auto">
                            Most enterprise tokens are wasted before they ever reach the model. Not because users are bad—but because apps blindly resend context.
                        </p>
                    </div>

                    <div className="space-y-24">
                        {/* 1. The Problem */}
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h3 className="text-2xl font-medium mb-4">The Enterprise Token Leak Map</h3>
                                <p className="text-neutral-500 mb-6 leading-relaxed">
                                    A typical workspace request stacks repeated context on every turn. Only <span className="text-black font-semibold">5–10%</span> of tokens are usually new.
                                </p>
                                <ul className="space-y-3 text-sm text-neutral-600">
                                    <li className="flex items-center gap-3 text-neutral-400 line-through decoration-neutral-300">
                                        <X className="w-4 h-4" /> System Instructions (Repeated)
                                    </li>
                                    <li className="flex items-center gap-3 text-neutral-400 line-through decoration-neutral-300">
                                        <X className="w-4 h-4" /> Full Document History (Repeated)
                                    </li>
                                    <li className="flex items-center gap-3 text-neutral-400 line-through decoration-neutral-300">
                                        <X className="w-4 h-4" /> App Behavior Rules (Repeated)
                                    </li>
                                    <li className="flex items-center gap-3 text-black font-medium">
                                        <Check className="w-4 h-4" /> User Prompt (New)
                                    </li>
                                </ul>
                            </div>
                            <div className="bg-neutral-50 p-8 rounded-[2rem] border border-neutral-100">
                                <h4 className="font-medium mb-6 text-sm uppercase tracking-wider text-neutral-400">Core Strategy</h4>
                                <div className="space-y-4 font-mono text-sm max-w-sm">
                                    <div className="bg-white p-3 rounded-lg border border-neutral-200 text-neutral-400">Raw Data</div>
                                    <div className="flex justify-center"><ArrowRight className="w-4 h-4 rotate-90 text-neutral-300" /></div>
                                    <div className="bg-white p-3 rounded-lg border border-neutral-200 text-black">Canonical Context</div>
                                    <div className="flex justify-center"><ArrowRight className="w-4 h-4 rotate-90 text-neutral-300" /></div>
                                    <div className="bg-black/5 p-3 rounded-lg border border-black/10 text-black font-medium">Delta Prompt</div>
                                </div>
                            </div>
                        </div>

                        {/* 2. Techniques */}
                        <div>
                            <h3 className="text-2xl font-medium mb-12 text-center">Optimization Techniques</h3>
                            <div className="grid md:grid-cols-3 gap-8">
                                <div className="bg-neutral-50 p-8 rounded-3xl border border-neutral-100">
                                    <div className="text-black mb-4"><Zap className="w-6 h-6" /></div>
                                    <h4 className="text-lg font-medium mb-2">Context Deduplication</h4>
                                    <p className="text-neutral-500 text-sm mb-4 leading-relaxed">
                                        Using content hashing and fingerprinting to identify unchanged blocks. If it's cached, we simply reference it.
                                    </p>
                                    <div className="text-2xl font-bold text-black">
                                        -30-50% Load
                                    </div>
                                </div>
                                <div className="bg-neutral-50 p-8 rounded-3xl border border-neutral-100">
                                    <div className="text-black mb-4"><BarChart3 className="w-6 h-6" /></div>
                                    <h4 className="text-lg font-medium mb-2">Instruction Hoisting</h4>
                                    <p className="text-neutral-500 text-sm mb-4 leading-relaxed">
                                        Moving static rules to server-side metadata. Users never pay for "You are a helpful assistant" again.
                                    </p>
                                    <div className="text-2xl font-bold text-black">
                                        -10-20% Load
                                    </div>
                                </div>
                                <div className="bg-neutral-50 p-8 rounded-3xl border border-neutral-100">
                                    <div className="text-black mb-4"><Code2 className="w-6 h-6" /></div>
                                    <h4 className="text-lg font-medium mb-2">Delta Prompting</h4>
                                    <p className="text-neutral-500 text-sm mb-4 leading-relaxed">
                                        Only sending what changed. "Paragraph 3 modified" instead of resending the entire 50-page contract.
                                    </p>
                                    <div className="text-2xl font-bold text-black">
                                        -20-40% Load
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 3. Workspace Specifics */}
                        <div className="bg-black text-white rounded-[2.5rem] p-12 relative overflow-hidden">
                            <div className="relative z-10 grid md:grid-cols-2 gap-16">
                                <div>
                                    <h3 className="text-2xl font-medium mb-6">Workspace-Specific Logic</h3>
                                    <p className="text-neutral-400 leading-relaxed mb-8">
                                        Generic compressors fail because code isn't prose, and chat isn't documentation. SEB applies domain-specific logic.
                                    </p>
                                    <div className="space-y-6">
                                        <div>
                                            <div className="text-white font-medium mb-1">Knowledge Tools</div>
                                            <div className="text-neutral-500 text-sm">Maintains semantic index, re-retrieving only relevant chunks.</div>
                                        </div>
                                        <div>
                                            <div className="text-white font-medium mb-1">IDEs & Code</div>
                                            <div className="text-neutral-500 text-sm">Sends AST summaries and function signatures instead of full file dumps.</div>
                                        </div>
                                        <div>
                                            <div className="text-white font-medium mb-1">Chat Systems</div>
                                            <div className="text-neutral-500 text-sm">Compresses history into state summaries and structured memory.</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-neutral-900/50 rounded-2xl p-8 border border-white/10 font-mono text-sm text-neutral-300">
                                    <div className="text-neutral-500 mb-4 uppercase tracking-wider text-xs font-bold">Internal Representation (IR)</div>
                                    <div className="space-y-2">
                                        <div className="text-neutral-400">ACTION: <span className="text-white">Rewrite</span></div>
                                        <div className="text-neutral-400">TARGET: <span className="text-white">Section 2</span></div>
                                        <div className="text-neutral-400">GOAL: <span className="text-white">Simpler language</span></div>
                                        <div className="text-neutral-400">CONSTRAINTS:</div>
                                        <div className="pl-4 text-white">- Keep meaning</div>
                                        <div className="pl-4 text-white">- Same length</div>
                                    </div>
                                    <div className="mt-8 pt-8 border-t border-white/5 text-neutral-500 text-xs italic">
                                        * Text is generated at the last moment to reduce ambiguity and cost.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 4. Enterprise Controls & Impact */}
                        <div className="grid md:grid-cols-2 gap-12">
                            <div>
                                <h3 className="text-2xl font-medium mb-6">Governance, not a Hack</h3>
                                <p className="text-neutral-500 leading-relaxed mb-8">
                                    This isn't just optimization; it's control. Admins can set max token budgets and lock system instructions, turning savings into policy.
                                </p>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="border-l-2 border-neutral-100 pl-4">
                                        <div className="text-3xl font-medium text-black mb-1">50-70%</div>
                                        <div className="text-sm text-neutral-500">Docs Reduction</div>
                                    </div>
                                    <div className="border-l-2 border-neutral-100 pl-4">
                                        <div className="text-3xl font-medium text-black mb-1">40-60%</div>
                                        <div className="text-sm text-neutral-500">Code Reduction</div>
                                    </div>
                                    <div className="border-l-2 border-neutral-100 pl-4">
                                        <div className="text-3xl font-medium text-black mb-1">30-50%</div>
                                        <div className="text-sm text-neutral-500">Chat Reduction</div>
                                    </div>
                                    <div className="border-l-2 border-neutral-100 pl-4">
                                        <div className="text-3xl font-medium text-black mb-1">45-65%</div>
                                        <div className="text-sm text-neutral-500">CRM Reduction</div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col justify-center items-start">
                                <h3 className="text-2xl font-medium mb-6">The Truth</h3>
                                <p className="text-xl text-neutral-800 leading-relaxed font-medium mb-6">
                                    "LLMs don’t need more context.<br />They need the right context."
                                </p>
                                <p className="text-neutral-500 leading-relaxed">
                                    Enterprise apps fail because they resend everything. Save Energy Bot fixes that by providing intelligent prompt optimization infrastructure between your apps and the LLM.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-neutral-50 border-y border-neutral-100 px-6">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4">Every App, Optimized.</h2>
                        <p className="text-neutral-500 text-lg">SEB integrates directly into the software your team already uses.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 grayscale opacity-60">
                        {["Slack", "Notion", "Google Docs", "Teams", "Linear", "Jira", "GitHub", "Confluence", "Outlook", "Salesforce", "Asana", "Zendesk"].map((app) => (
                            <div key={app} className="bg-white border border-neutral-200 px-6 py-4 rounded-xl text-center text-sm font-medium">
                                {app}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Security & Trust */}
            <section className="py-32 px-6">
                <div className="container mx-auto max-w-5xl">
                    <div className="bg-white border border-neutral-200 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                            <div className="flex-1">
                                <Badge className="bg-neutral-100 text-black border-neutral-200 mb-6 hover:bg-neutral-200">Trust & Security</Badge>
                                <h2 className="text-4xl font-medium tracking-tight mb-6 text-black">Built for the safest environments.</h2>
                                <p className="text-neutral-500 text-lg leading-relaxed mb-8">
                                    Cosavu Enterprise includes Zero-Data Training by default, SSO/SAML integration, and regional data residency to comply with GDPR, SOC2, and HIPAA.
                                </p>
                                <div className="flex items-center gap-6">
                                    <span className="flex items-center gap-2 text-black"><Lock className="w-4 h-4 text-black" /> SOC2 Compliant</span>
                                    <span className="flex items-center gap-2 text-black"><Globe className="w-4 h-4 text-black" /> Global Data Residency</span>
                                </div>
                            </div>
                            <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-10 h-14 text-lg font-medium shadow-none">
                                Request Security Pack
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <SiteFooter ctaTitle="Ready to cut your AI costs?" ctaButtonText="Talk to Sales" ctaHref="mailto:sales@cosavu.com" />
        </div>
    );
}
