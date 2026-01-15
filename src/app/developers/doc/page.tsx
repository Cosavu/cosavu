"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Copy,
    Check,
    Menu,
    X,
    ArrowRight
} from "lucide-react";
import Prism from "prismjs";
import "prismjs/themes/prism.css";
import "prismjs/components/prism-json";
import "prismjs/components/prism-bash";
import { useEffect } from "react";

export default function APIDocumentation() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [copiedToken, setCopiedToken] = useState(false);

    useEffect(() => {
        Prism.highlightAll();
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const copyToClipboard = (text: string, setter: (v: boolean) => void) => {
        navigator.clipboard.writeText(text);
        setter(true);
        setTimeout(() => setter(false), 2000);
    };

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-neutral-100 selection:text-black">
            <style jsx global>{`
                pre[class*="language-"] {
                    background: #ffffff !important;
                    margin: 0 !important;
                    padding: 1.5rem !important;
                }
                code[class*="language-"] {
                    background: none !important;
                    text-shadow: none !important;
                }
                .token.operator, .token.entity, .token.url, .language-css .token.string, .style .token.string {
                    background: none !important;
                }
            `}</style>
            {/* Header / Nav */}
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
                            Get API Key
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
                            <Link href="/extension" onClick={toggleMenu}>Extension</Link>
                            <Link href="/pricing" onClick={toggleMenu}>Pricing</Link>
                            <Link href="/developers" onClick={toggleMenu}>Developers</Link>
                            <Link href="/enterprise" onClick={toggleMenu}>Enterprise</Link>
                        </div>
                        <div className="flex flex-col gap-3 pt-4 border-t border-neutral-100">
                            <Button variant="ghost" className="w-full justify-start">Log In</Button>
                            <Button className="w-full bg-black text-white rounded-full">Get API Key</Button>
                        </div>
                    </div>
                )}
            </nav>

            <div className="container mx-auto max-w-7xl pt-32 pb-24 px-6 md:px-12 flex flex-col lg:flex-row gap-16">

                {/* Sidebar Navigation */}
                <aside className="lg:w-64 flex-shrink-0 hidden lg:block">
                    <div className="sticky top-32 space-y-8">
                        <div>
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 mb-4">Core</h3>
                            <div className="flex flex-col gap-2 text-[13px]">
                                <Link href="#introduction" className="text-black font-semibold">Introduction</Link>
                                <Link href="#authentication" className="text-neutral-500 hover:text-black transition-colors">Authentication</Link>
                                <Link href="#base-url" className="text-neutral-500 hover:text-black transition-colors">Base URL</Link>
                                <Link href="#rate-limits" className="text-neutral-500 hover:text-black transition-colors">Rate Limits</Link>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 mb-4">Endpoints</h3>
                            <div className="flex flex-col gap-3 text-[13px]">
                                <Link href="#post-optimize" className="flex items-center gap-2 text-neutral-500 hover:text-black transition-colors">
                                    <span className="text-[9px] font-bold text-neutral-400">POST</span>
                                    /optimize
                                </Link>
                                <Link href="#get-health" className="flex items-center gap-2 text-neutral-500 hover:text-black transition-colors">
                                    <span className="text-[9px] font-bold text-neutral-400">GET</span>
                                    /health
                                </Link>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 mb-4">Schemas</h3>
                            <div className="flex flex-col gap-2 text-[13px]">
                                <Link href="#prompt-ir" className="text-neutral-500 hover:text-black transition-colors">Prompt IR Object</Link>
                                <Link href="#block-types" className="text-neutral-500 hover:text-black transition-colors">Block Types</Link>
                                <Link href="#errors" className="text-neutral-500 hover:text-black transition-colors">Error Handling</Link>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 max-w-3xl">
                    <section id="introduction" className="mb-20">
                        <Badge variant="outline" className="mb-6 border-neutral-200 text-neutral-500 px-3 py-0.5 rounded-full text-[11px] font-semibold">API v1.2</Badge>
                        <h1 className="text-5xl font-medium tracking-tight mb-8">Documentation</h1>
                        <p className="text-neutral-600 text-xl leading-relaxed font-medium">
                            The Cosavu API provides programmatic access to our state-of-the-art prompt optimization engine. Build cost-efficient LLM agents by reducing noise and enforcing structural integrity at the source.
                        </p>
                    </section>

                    <section id="authentication" className="mb-16 scroll-mt-32">
                        <h2 className="text-2xl font-semibold mb-6">Authentication</h2>
                        <p className="text-neutral-500 mb-6 leading-relaxed">
                            The Cosavu API uses Bearer Authentication. All requests must include an API key in the request header. You can manage your API keys in the developer dashboard.
                        </p>
                        <div className="bg-neutral-50 border border-neutral-100 rounded-2xl p-6 relative group overflow-hidden">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Example Header</span>
                                <button
                                    onClick={() => copyToClipboard("Authorization: Bearer cosavu_live_...", setCopiedToken)}
                                    className="text-neutral-400 hover:text-black transition-colors"
                                >
                                    {copiedToken ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                                </button>
                            </div>
                            <div className="rounded-xl border border-neutral-100 overflow-hidden bg-white">
                                <pre className="language-bash">
                                    <code className="language-bash">
                                        {`Authorization: Bearer cosavu_live_key****************`}
                                    </code>
                                </pre>
                            </div>
                        </div>
                    </section>

                    <section id="base-url" className="mb-20 scroll-mt-32">
                        <h2 className="text-2xl font-semibold mb-4">Base URL</h2>
                        <p className="text-neutral-500 mb-6 leading-relaxed">
                            All API requests should be made to the following base internal endpoint.
                        </p>
                        <div className="p-6 border border-neutral-100 rounded-2xl bg-white font-mono text-black text-lg">
                            api.cosavu.com/v1
                        </div>
                    </section>

                    <section id="rate-limits" className="mb-20 scroll-mt-32">
                        <h2 className="text-2xl font-semibold mb-4">Rate Limits</h2>
                        <p className="text-neutral-500 mb-8 leading-relaxed">
                            Rate limits vary by plan tier. Limits are applied per API key on a per-minute basis.
                        </p>
                        <div className="border border-neutral-100 rounded-2xl overflow-hidden">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-neutral-50 border-b border-neutral-100 text-neutral-400 uppercase text-[10px] font-bold tracking-widest">
                                    <tr>
                                        <th className="px-6 py-4">Plan</th>
                                        <th className="px-6 py-4">Limit (RPM)</th>
                                        <th className="px-6 py-4">Window</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-50">
                                    <tr>
                                        <td className="px-6 py-4 font-medium">Free</td>
                                        <td className="px-6 py-4">10 req</td>
                                        <td className="px-6 py-4 text-neutral-400">60 seconds</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 font-medium">Pro</td>
                                        <td className="px-6 py-4">100 req</td>
                                        <td className="px-6 py-4 text-neutral-400">60 seconds</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 font-medium text-indigo-600">Enterprise</td>
                                        <td className="px-6 py-4">Custom</td>
                                        <td className="px-6 py-4 text-neutral-400">Continuous</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <div className="h-px bg-neutral-100 my-20"></div>

                    {/* Optimize Endpoint */}
                    <section id="post-optimize" className="mb-24 scroll-mt-32">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="bg-black text-white text-[10px] font-bold px-2 py-0.5 rounded">POST</span>
                            <h2 className="text-2xl font-bold font-mono">/optimize</h2>
                        </div>
                        <p className="text-neutral-600 text-lg mb-10 leading-relaxed">
                            Submits raw prompt text to the optimization engine. The engine decomposes the input into structural blocks, refines instructions, and strips redundant tokens.
                        </p>

                        <div className="space-y-12">
                            <div>
                                <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-400 mb-6">Request Body</h3>
                                <div className="border border-neutral-100 rounded-2xl overflow-hidden bg-white p-6 font-mono text-[13px]">
                                    <div className="flex flex-col gap-4">
                                        <div className="flex justify-between border-b border-neutral-100 pb-2">
                                            <span className="text-black font-bold">prompt</span>
                                            <span className="text-neutral-400 italic">string (required)</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-black font-bold">target_model</span>
                                            <span className="text-neutral-400 italic">string (optional)</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-400 mb-6">cURL Example</h3>
                                <div className="rounded-2xl border border-neutral-100 overflow-hidden">
                                    <pre className="language-bash !m-0 !rounded-none">
                                        <code className="language-bash">
                                            {`curl -X POST https://api.cosavu.com/v1/optimize \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "prompt": "Write a summary of the quarterly report focus on finance.",
    "target_model": "gpt-4"
  }'`}
                                        </code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Prompt IR Schema */}
                    <section id="prompt-ir" className="mb-20 scroll-mt-32">
                        <h2 className="text-2xl font-semibold mb-6">Response: Prompt IR Object</h2>
                        <p className="text-neutral-500 mb-8 leading-relaxed">
                            The engine returns a Prompt Intermediate Representation (IR) consisting of identified blocks and token metadata.
                        </p>
                        <div className="rounded-2xl border border-neutral-100 overflow-hidden">
                            <pre className="language-json !m-0 !rounded-none">
                                <code className="language-json">
                                    {`{
  "original_text": "...",
  "blocks": [
    {
      "block_type": "INSTRUCTION",
      "content": "Summarize Q3 financial report...",
      "original_tokens": 42,
      "optimized_tokens": 12,
      "is_compressed": true
    }
  ],
  "total_original_tokens": 42,
  "total_optimized_tokens": 12,
  "latency_ms": 284.5
}`}
                                </code>
                            </pre>
                        </div>
                    </section>

                    {/* Block Types Explanation */}
                    <section id="block-types" className="mb-20 scroll-mt-32">
                        <h3 className="text-lg font-semibold mb-4">Block Types</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { name: "IDENTITY", desc: "System persona definitions" },
                                { name: "CONTEXT", desc: "Background data/knowledge" },
                                { name: "INSTRUCTION", desc: "Specific action requests" },
                                { name: "CONSTRAINT", desc: "Formatting or safety rules" },
                                { name: "EXAMPLE", desc: "Few-shot demonstrations" },
                                { name: "OUTPUT", desc: "Format specifications" }
                            ].map((type) => (
                                <div key={type.name} className="p-4 bg-neutral-50 rounded-xl border border-neutral-100">
                                    <div className="font-mono text-[11px] font-bold text-neutral-400 mb-1">{type.name}</div>
                                    <div className="text-sm font-medium text-neutral-700">{type.desc}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="errors" className="mb-32 scroll-mt-32">
                        <h2 className="text-2xl font-semibold mb-6">Error Handling</h2>
                        <div className="space-y-4">
                            {[
                                { code: "400", label: "Bad Request", desc: "Often due to empty prompt or invalid JSON." },
                                { code: "401", label: "Unauthorized", desc: "Invalid or missing API key." },
                                { code: "429", label: "Too Many Requests", desc: "Rate limit exceeded for your tier." },
                                { code: "500", label: "Internal Error", desc: "Optimization cluster timeout or malfunction." }
                            ].map((err) => (
                                <div key={err.code} className="flex gap-6 items-start pb-4 border-b border-neutral-50">
                                    <span className="font-mono font-bold text-neutral-400 w-12">{err.code}</span>
                                    <div>
                                        <div className="font-semibold text-sm">{err.label}</div>
                                        <div className="text-sm text-neutral-500">{err.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Health Endpoint */}
                    <section id="get-health" className="mb-24 scroll-mt-32">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="bg-neutral-100 text-neutral-600 text-[10px] font-bold px-2 py-0.5 rounded">GET</span>
                            <h2 className="text-2xl font-bold font-mono">/health</h2>
                        </div>
                        <p className="text-neutral-600 text-lg mb-8">
                            Returns the current operational status of the optimization clusters.
                        </p>
                        <div className="rounded-2xl border border-neutral-100 overflow-hidden">
                            <pre className="language-json !m-0 !rounded-none">
                                <code className="language-json">
                                    {`{
  "status": "ok",
  "engine": "Cosavu-Cluster-Alpha-7",
  "version": "1.2.0"
}`}
                                </code>
                            </pre>
                        </div>
                    </section>

                    {/* Best Practices */}
                    <section id="best-practices" className="mb-32 scroll-mt-32">
                        <h2 className="text-2xl font-semibold mb-8">Best Practices</h2>
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-lg font-medium mb-2">Explicit Context Separation</h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    The optimizer works best when context (data, background info) is clearly distinct from instructions.
                                    Use clear headers like <code className="text-sm bg-neutral-100 px-1.5 py-0.5 rounded">CONTEXT:</code> or <code className="text-sm bg-neutral-100 px-1.5 py-0.5 rounded">DATA:</code> in your prompts.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-medium mb-2">Target Specific Models</h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    Setting the <code className="text-sm bg-neutral-100 px-1.5 py-0.5 rounded">target_model</code> parameter allows the engine to strip tokens known to be redundant for that specific architecture (e.g., removing excessive formatting for GPT-4).
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-medium mb-2">Latency Management</h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    Optimization takes 200-500ms on average. For real-time chat applications, we recommend optimizing system prompts asynchronously or during agent initialization, rather than on every user turn.
                                </p>
                            </div>
                        </div>
                    </section>

                    <div className="bg-neutral-50 rounded-[2.5rem] p-12 text-center border border-neutral-100">
                        <h2 className="text-2xl font-bold mb-4">Integrate Enterprise Optimization</h2>
                        <p className="text-neutral-500 mb-8 max-w-sm mx-auto">
                            Deploy custom model tiers and 5k+ RPM capacity with Enterprise clusters.
                        </p>
                        <Link href="/enterprise">
                            <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-10 h-14 text-lg font-medium shadow-none gap-2">
                                Talk to an Engineer
                                <ArrowRight size={20} />
                            </Button>
                        </Link>
                    </div>
                </main>
            </div>

            {/* Footer */}
            <footer className="py-12 border-t border-neutral-100 text-sm bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-wrap justify-between items-center gap-8">
                        <div className="flex items-center gap-2">
                            <Image src="/cosavu.svg" alt="Cosavu" width={24} height={24} />
                            <span className="font-medium">Cosavu</span>
                        </div>
                        <div className="flex gap-8 text-neutral-500 font-medium font-sans">
                            <Link href="/product" className="hover:text-black">Product</Link>
                            <Link href="/pricing" className="hover:text-black">Pricing</Link>
                            <Link href="/extension" className="hover:text-black">Extension</Link>
                            <Link href="/developers" className="hover:text-black">Developers</Link>
                            <Link href="/enterprise" className="hover:text-black">Enterprise</Link>
                        </div>
                        <div className="text-neutral-400 font-sans">
                            © 2026 Cosavu
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
