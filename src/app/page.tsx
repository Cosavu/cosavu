"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { SiteFooter } from "@/components/site-footer";
import {
    ArrowRight,
    Check,
    Copy,
    Terminal,
    MessageSquare,
    Search,
    Shield,
    Zap,
    Menu,
    X,
    Code2,
    Briefcase,
    FileText,
    Chrome,
    Sparkles
} from "lucide-react";
import PromptDemo from "@/components/PromptDemo";

export default function LandingPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-purple-100 selection:text-purple-900 overflow-x-hidden">

            {/* Navigation */}
            <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
                <div className="bg-white/70 backdrop-blur-xl border border-neutral-200 rounded-full px-6 py-3 flex items-center justify-between shadow-none">
                    <div className="flex items-center gap-2">
                        <Image src="/cosavu.svg" alt="Cosavu" width={32} height={32} />
                        <span className="font-medium text-xl tracking-tight">Cosavu</span>
                    </div>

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

            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0 hidden lg:block">
                    <Image
                        src="/anime-sunset-sky-in-soft-shades-of-pink-and-purple-powerpoint-background_705369d365__960_540.jpg"
                        alt="Background"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                    {/* Minimal overlay for text readability without darkening much */}
                    <div className="absolute inset-0 bg-black/5"></div>
                </div>

                <div className="container relative z-10 mx-auto px-4 text-center max-w-4xl">
                    <Badge variant="outline" className="mb-6 bg-neutral-100 lg:bg-black/20 backdrop-blur-md border-neutral-200 lg:border-white/10 text-neutral-900 lg:text-white px-3 py-1 rounded-full text-sm font-medium shadow-none">
                        <span className="flex items-center gap-1.5">
                            <Zap className="w-3.5 h-3.5" />
                            Less noise. More usable output.
                        </span>
                    </Badge>

                    <h1 className="text-5xl md:text-7xl font-medium text-black lg:text-white tracking-tight leading-[1.1] mb-6">
                        Write the perfect prompt <br /> in seconds.
                    </h1>

                    <p className="text-lg md:text-xl text-neutral-600 lg:text-white leading-relaxed max-w-2xl mx-auto mb-10 opacity-95">
                        Cosavu turns your rough idea into a clear, copy-paste prompt for ChatGPT, Claude, Gemini, and Grok—so you get usable answers with fewer retries.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                        <Link href="#demo">
                            <Button className="h-14 px-10 bg-black lg:bg-white text-white lg:text-black text-lg font-medium rounded-full hover:bg-neutral-800 lg:hover:bg-neutral-100 hover:scale-105 transition-all shadow-none">
                                Generate a Prompt
                            </Button>
                        </Link>
                        <Link href="/extension">
                            <Button variant="outline" className="h-14 px-10 bg-transparent lg:bg-black/20 backdrop-blur-md border-neutral-200 lg:border-white/20 text-black lg:text-white text-lg font-medium rounded-full hover:bg-neutral-50 lg:hover:bg-black/40 transition-all shadow-none">
                                Install Extension
                            </Button>
                        </Link>
                    </div>

                    <p className="text-sm text-neutral-500 lg:text-white font-medium flex items-center justify-center gap-6">
                        <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> Works anywhere</span>
                        <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> Built for teams</span>
                    </p>
                </div>
            </section>

            {/* Live Demo Section */}
            <section className="py-24 bg-white border-t border-neutral-100" id="demo">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <Badge variant="outline" className="mb-4 bg-neutral-100 border-neutral-200 text-neutral-700 px-3 py-1 rounded-full text-sm">
                            Try it now
                        </Badge>
                        <h2 className="text-3xl md:text-4xl font-medium mb-4">See the optimizer in action</h2>
                        <p className="text-neutral-600">
                            Paste any messy prompt below and watch Cosavu transform it into a clean, structured instruction.
                        </p>
                    </div>
                    <PromptDemo />
                </div>
            </section>



            {/* Social Proof */}
            <section className="py-12 border-b border-neutral-100">
                <div className="container mx-auto px-4 text-center">
                    <h3 className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-6">Built for people who use AI every day</h3>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
                        {/* Placeholders for logos */}
                        <span className="text-xl font-medium font-serif">Founders</span>
                        <span className="text-xl font-medium font-mono">Developers</span>
                        <span className="text-xl font-medium font-sans">Analysts</span>
                        <span className="text-xl font-medium">Operators</span>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="bg-white border-y border-neutral-100 overflow-hidden" id="how-it-works">
                <div className="flex flex-col lg:flex-row min-h-[750px]">
                    {/* Left: Text Container */}
                    <div className="w-full lg:w-1/2 flex items-center justify-end bg-white py-20 px-6 md:px-12 lg:px-24">
                        <div className="max-w-xl w-full">
                            <div className="mb-12">
                                <h2 className="text-4xl md:text-5xl font-medium mb-6 leading-[1.1] tracking-tight">
                                    From messy idea → <br /> clean prompt
                                    <span className="text-neutral-400 block mt-2 text-2xl md:text-3xl font-normal">(in one second)</span>
                                </h2>
                            </div>

                            <div className="space-y-12">
                                {[
                                    { title: "1. Paste your rough intent", desc: "Just dump your thoughts, messy context, and notes. No need for formatting." },
                                    { title: "2. Structural Analysis", desc: "Cosavu splits your input into Instruction, Context, and Constraint blocks automatically." },
                                    { title: "3. Refine & Reduce", desc: "Our engine optimizes each block for maximum clarity while stripping out 70-80% of unnecessary tokens." },
                                    { title: "4. One-click Apply", desc: "Use the browser extension to instantly replace your messy text with the optimized version." },
                                ].map((step, i) => (
                                    <div key={i} className="flex items-start gap-5">
                                        <div className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center mt-1 flex-shrink-0 bg-neutral-50">
                                            <span className="text-xs font-bold text-black">{i + 1}</span>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-medium mb-2 text-black">{step.title}</h3>
                                            <p className="text-neutral-500 text-base leading-relaxed">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Background & Image Overlay */}
                    <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-8 lg:p-24 min-h-[500px] border-l border-neutral-100 bg-neutral-50/30">
                        {/* Background Texture/Image - Restored Color */}
                        <div className="absolute inset-0 z-0 opacity-100">
                            <Image
                                src="/pexels-anniroenkae-2832468.jpg"
                                alt="Section Background"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>

                        {/* CTA Vector Overlay - No Shadows, Only Borders */}
                        <div className="relative z-10 w-full max-w-2xl transform lg:scale-110 border border-neutral-200 bg-white p-0 overflow-hidden">
                            <Image
                                src="/one_click_cta.svg"
                                alt="How Cosavu Works"
                                width={1200}
                                height={900}
                                className="w-full h-auto"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Why not just ask ChatGPT directly? - Centered Content Style */}
            <section className="bg-white border-y border-neutral-100 py-24" id="why-cosavu">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-4xl md:text-5xl font-medium mb-6 leading-[1.1] tracking-tight text-black">
                            Why not just ask <br /> ChatGPT directly?
                        </h2>
                        <p className="text-neutral-600 text-lg mb-12 leading-relaxed">
                            Most people bury the real ask inside long context. Output format is unclear, constraints get forgotten, and you waste tokens on noise.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10 text-left">
                            {[
                                { label: "Stop essays", desc: "Get actions, not lectures" },
                                { label: "Enforce constraints", desc: "Tone, length, scope" },
                                { label: "Fewer retries", desc: "Right answer first time" },
                                { label: "Save tokens", desc: "Up to 80% reduction" }
                            ].map((item, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="text-black font-semibold text-lg">{item.label}</div>
                                    <div className="text-neutral-500 text-base leading-relaxed">{item.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-medium text-center mb-16">Cosavu Save Energy Bot Features</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Code2, title: "Prompt Builder", desc: "Converts rough intent into a clean, tool-ready prompt." },
                            { icon: MessageSquare, title: "Clarify-First", desc: "Asks a few questions before generating long outputs (optional)." },
                            { icon: Terminal, title: "Output Control", desc: "Choose format (bullets/table/JSON), set length limits, reduce repetition." },
                            { icon: Shield, title: "Privacy First", desc: "Governance-ready. We don't train on your data. You control what you paste." },
                        ].map((feat, i) => (
                            <Card key={i} className="p-6 border-neutral-200 shadow-none hover:border-neutral-400 transition-all">
                                <feat.icon className="w-8 h-8 mb-4 text-black" />
                                <h3 className="font-medium text-lg mb-2">{feat.title}</h3>
                                <p className="text-neutral-600 text-sm leading-relaxed">{feat.desc}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>



            {/* Extension Section - Matching How It Works Style */}
            <section className="bg-white border-y border-neutral-100 overflow-hidden" id="extension">
                <div className="flex flex-col lg:flex-row min-h-[750px] items-stretch">
                    {/* Left: Text Container */}
                    <div className="w-full lg:w-1/2 flex items-center justify-end bg-white py-20 px-6 md:px-12 lg:px-24">
                        <div className="max-w-xl w-full">
                            <Badge variant="outline" className="mb-6 bg-neutral-100 border-neutral-200 text-neutral-700 px-3 py-1 rounded-full text-sm">
                                <Chrome className="w-3.5 h-3.5 mr-1.5 inline" />
                                Browser Extension
                            </Badge>
                            <h2 className="text-4xl md:text-5xl font-medium mb-6 leading-[1.1] tracking-tight">
                                Optimize prompts <br /> anywhere you type
                            </h2>
                            <p className="text-neutral-600 text-lg mb-10 leading-relaxed">
                                Generate clean prompts directly in ChatGPT, Claude, Gemini, Google Docs, Notion, and anywhere else. No tab switching.
                            </p>

                            <div className="space-y-6 mb-12">
                                {[
                                    "Floating button appears on focus",
                                    "Native support for ChatGPT & Claude",
                                    "One-click 'Apply Fix' insertion",
                                    "Minimalist 'Save Energy' interface"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-5 h-5 rounded-full border border-neutral-300 flex items-center justify-center flex-shrink-0">
                                            <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                        </div>
                                        <span className="text-neutral-700 text-base">{item}</span>
                                    </div>
                                ))}
                            </div>

                            <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-10 h-14 text-lg shadow-none">
                                Install Extension
                            </Button>
                        </div>
                    </div>

                    {/* Right: Foreground & UI Overlay */}
                    <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-8 lg:p-24 min-h-[500px]">
                        {/* Photographic Background */}
                        <div className="absolute inset-0 z-0">
                            <Image
                                src="/pexels-kseniya-lapteva-93670191-9176225.jpg"
                                alt="Extension Background"
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-white/5"></div>
                        </div>

                        {/* UI Mockup Overlay */}
                        <div className="relative z-10 w-full max-w-xl transform lg:scale-75">
                            <Image
                                src="/chatgpt.com_ 1.svg"
                                alt="Cosavu Extension on ChatGPT"
                                width={1200}
                                height={900}
                                className="w-full h-auto border border-neutral-100"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Developers Section - Flipped Dual Container Style */}
            <section className="bg-white border-y border-neutral-100 overflow-hidden" id="developers">
                <div className="flex flex-col lg:flex-row min-h-[750px] items-stretch">
                    {/* Left: Image Container (Flipped) */}
                    <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-8 lg:p-24 min-h-[500px]">
                        {/* Photographic Background */}
                        <div className="absolute inset-0 z-0">
                            <Image
                                src="/pexels-kseniya-lapteva-93670191-9175415.jpg"
                                alt="Developers Background"
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-white/10"></div>
                        </div>

                        {/* Text Overlay (No Terminal UI) */}
                        <div className="relative z-10 w-full max-w-2xl transform lg:scale-110">
                            <Image
                                src="/code.svg"
                                alt="Developer Prompt Transformation"
                                width={800}
                                height={600}
                                className="w-full h-auto drop-shadow-2xl"
                                priority
                            />
                        </div>
                    </div>

                    {/* Right: Text Container */}
                    <div className="w-full lg:w-1/2 flex items-center justify-start bg-white py-20 px-6 md:px-12 lg:px-24">
                        <div className="max-w-xl w-full">
                            <Badge variant="outline" className="mb-6 bg-neutral-100 border-neutral-200 text-neutral-700 px-3 py-1 rounded-full text-sm">
                                <Code2 className="w-3.5 h-3.5 mr-1.5 inline" />
                                For Developers
                            </Badge>
                            <h2 className="text-4xl md:text-5xl font-medium mb-6 leading-[1.1] tracking-tight">
                                Write your rough prompt and let Cosavu optimize it
                            </h2>
                            <p className="text-neutral-600 text-lg mb-10 leading-relaxed">
                                <b>Save Energy Bot</b> understands your context and rewrites your prompts. Stop engineering prompts—let Seb handle the structure and constraints for you.
                            </p>

                            <h3 className="text-xl font-medium mb-6 text-black">Context-aware optimization with SEB</h3>

                            <div className="space-y-6 mb-12">
                                {[
                                    "Precision instructions: root cause → fix → tests",
                                    "Zero manual prompt engineering required",
                                    "Standardize high-quality code across your team"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-5 h-5 rounded-full border border-neutral-300 flex items-center justify-center flex-shrink-0">
                                            <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                        </div>
                                        <span className="text-neutral-700 text-base">{item}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="https://marketplace.visualstudio.com/items?itemName=Cosavu.cosavu-optimizer">
                                    <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-10 h-14 text-lg shadow-none">
                                        Install Extension
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Enterprise */}
            <section className="py-20 bg-neutral-50" id="enterprise">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <h2 className="text-3xl font-medium mb-4">Enterprise AI prompts that reduce noise and wasted credits</h2>
                    <p className="text-neutral-600 mb-10">When teams prompt inconsistently, outputs vary—and time + credits get burned. Cosavu standardizes prompting so teams ship faster with consistent structure.</p>

                    <div className="grid md:grid-cols-3 gap-8 text-left mb-10">
                        <div>
                            <h3 className="font-medium mb-2">Cost Reduction</h3>
                            <p className="text-sm text-neutral-600">Cut your LLM spend by 60-80% across the organization by stripping token noise before it hits your models.</p>
                        </div>
                        <div>
                            <h3 className="font-medium mb-2">Workspace Integration</h3>
                            <p className="text-sm text-neutral-600">Unified SEB access across Slack, Notion, and Google Docs. Optimize prompts wherever your team works.</p>
                        </div>
                        <div>
                            <h3 className="font-medium mb-2">Governance</h3>
                            <p className="text-sm text-neutral-600">SSO/SAML ready. Custom system instructions and prompt standardization for every department.</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
                        <Link href="mailto:sales@cosavu.com">
                            <Button size="lg" className="h-14 px-10 bg-black text-white hover:bg-neutral-800 rounded-full shadow-none text-lg font-medium">
                                Book an Enterprise Demo
                            </Button>
                        </Link>
                        <Link href="/enterprise" className="text-neutral-500 hover:text-black font-medium transition-colors flex items-center gap-2 group">
                            Learn more about Enterprise
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-all" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 border-t border-neutral-200">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h2 className="text-3xl font-medium text-center mb-12">Frequently asked questions</h2>
                    <Accordion type="single" collapsible className="w-full">
                        {[
                            { q: "What is a prompt generator?", a: "A prompt generator turns your goal into a clear instruction for AI tools—so you get better outputs with fewer retries." },
                            { q: "How do I write better prompts for ChatGPT?", a: "Define the goal, include only relevant context, specify output format, and set constraints (tone, length, scope). Cosavu does this automatically." },
                            { q: "How do I reduce hallucinations?", a: "Request 'facts vs assumptions,' list unknowns, and ask for verification steps when sources aren’t available." },
                            { q: "How do I write coding prompts that work?", a: "Provide environment details, expected vs actual behavior, minimal repro steps, and request output as root cause → fix → tests → edge cases." },
                            { q: "Do better prompts reduce token cost?", a: "Usually yes—because they reduce retries, avoid overly long outputs, and keep conversations tighter." }
                        ].map((faq, i) => (
                            <AccordionItem key={i} value={`item-${i}`}>
                                <AccordionTrigger className="text-left font-medium">{faq.q}</AccordionTrigger>
                                <AccordionContent className="text-neutral-600">
                                    {faq.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </section>



            {/* Footer */}
            <SiteFooter ctaTitle="Get better answers today." ctaButtonText="Generate a Prompt" ctaHref="#demo" />
        </div>
    );
}
