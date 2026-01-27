"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Check, ArrowRight, Sparkles, Loader2, Zap, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";


export default function WaitlistPage() {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [company, setCompany] = useState("");
    const [type, setType] = useState<"Individual" | "Developer" | "Enterprise">("Individual");
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/waitlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, name, company, type }),
            });

            const result = await response.json();

            if (!response.ok) {
                setError(result.error || "Something went wrong. Please try again.");
            } else {
                setIsSubmitted(true);
            }
        } catch (err) {
            setError("Failed to submit. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-purple-100 selection:text-purple-900 overflow-x-hidden">
            <SiteHeader />

            <section className="pt-40 pb-32 px-4 relative overflow-hidden">
                {/* Background Decorations */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
                    <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-100/30 rounded-full blur-[120px] animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-100/20 rounded-full blur-[100px]"></div>
                </div>

                <div className="container mx-auto max-w-4xl text-center">
                    <Badge variant="outline" className="mb-6 bg-purple-50 border-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm font-medium animate-in fade-in slide-in-from-bottom-3 duration-500">
                        <Sparkles className="w-4 h-4 mr-2 inline-block" />
                        Join the Future of Prompting
                    </Badge>

                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        Early access to Cosavu Extension
                    </h1>

                    <div className="bg-purple-50 border border-purple-100 rounded-3xl p-6 max-w-2xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom-5 duration-1000">
                        <p className="text-purple-900 font-medium">
                            <Zap className="w-5 h-5 inline-block mr-2 text-purple-600 mb-1" />
                            Waitlist members get <span className="font-bold underline">₹10,000 ($120)</span> in Cosavu pro extension for free at launch.
                        </p>
                    </div>

                    <Card className="max-w-md mx-auto p-8 border-neutral-200 shadow-2xl shadow-neutral-100/50 rounded-[2.5rem] relative z-10 bg-white/80 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-700">
                        {!isSubmitted ? (
                            <form onSubmit={handleSubmit} className="space-y-10">
                                <div className="text-left group">
                                    <label htmlFor="name" className="text-sm font-bold text-neutral-800 ml-5 mb-3 block transition-colors group-focus-within:text-black">Full Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        placeholder="Jane Doe"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full px-8 py-5 rounded-full border-2 border-neutral-100 bg-white focus:outline-none focus:ring-4 focus:ring-black/5 focus:border-black transition-all font-semibold text-black placeholder:text-neutral-400"
                                    />
                                </div>
                                <div className="text-left group">
                                    <label htmlFor="email" className="text-sm font-bold text-neutral-800 ml-5 mb-3 block transition-colors group-focus-within:text-black">Work Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        placeholder="jane@company.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-8 py-5 rounded-full border-2 border-neutral-100 bg-white focus:outline-none focus:ring-4 focus:ring-black/5 focus:border-black transition-all font-semibold text-black placeholder:text-neutral-400"
                                    />
                                </div>
                                <div className="text-left group">
                                    <label htmlFor="type" className="text-sm font-bold text-neutral-800 ml-5 mb-3 block transition-colors group-focus-within:text-black">I am a...</label>
                                    <div className="relative">
                                        <select
                                            id="type"
                                            value={type}
                                            onChange={(e) => setType(e.target.value as any)}
                                            className="w-full px-8 py-5 rounded-full border border-neutral-200 bg-neutral-50 focus:outline-none focus:ring-0 focus:border-black transition-all appearance-none cursor-pointer text-black font-semibold text-base"
                                        >
                                            <option value="Individual">Individual</option>
                                            <option value="Developer">Developer</option>
                                            <option value="Enterprise">Enterprise</option>
                                        </select>
                                        <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none">
                                            <ChevronDown className="w-5 h-5 text-neutral-400" />
                                        </div>
                                    </div>
                                </div>
                                <div className="text-left group">
                                    <label htmlFor="company" className="text-sm font-bold text-neutral-800 ml-5 mb-3 block transition-colors group-focus-within:text-black">Company (Optional)</label>
                                    <input
                                        id="company"
                                        type="text"
                                        placeholder="Acme Inc."
                                        value={company}
                                        onChange={(e) => setCompany(e.target.value)}
                                        className="w-full px-8 py-5 rounded-full border-2 border-neutral-100 bg-white focus:outline-none focus:ring-4 focus:ring-black/5 focus:border-black transition-all font-semibold text-black placeholder:text-neutral-400"
                                    />
                                </div>

                                {error && (
                                    <div className="text-red-500 text-sm py-2">{error}</div>
                                )}

                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full h-14 bg-black text-white hover:bg-neutral-800 rounded-full text-lg font-medium shadow-none transition-all group"
                                >
                                    {isLoading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>
                                            Submit Request
                                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </Button>
                            </form>
                        ) : (
                            <div className="py-8 text-center animate-in fade-in zoom-in-95 duration-500">
                                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Check className="w-10 h-10 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-medium mb-3">You're on the list!</h3>
                                <p className="text-neutral-500 leading-relaxed mb-8">
                                    Thanks for your interest. We'll send an invite to <span className="text-black font-semibold">{email}</span> as soon as a spot opens up.
                                </p>
                                <Link href="/">
                                    <Button variant="outline" className="rounded-full px-8">Return Home</Button>
                                </Link>
                            </div>
                        )}
                    </Card>


                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
