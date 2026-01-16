"use client";

import React, { useState } from "react";
import { ArrowRight, Loader2, Sparkles, Copy, Check } from "lucide-react";

interface OptimizeResult {
    original_text: string;
    blocks: Array<{
        block_type: string;
        content: string;
        original_tokens: number;
        optimized_tokens: number;
    }>;
    total_original_tokens: number;
    total_optimized_tokens: number;
    latency_ms: number;
}

export default function PromptDemo() {
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<OptimizeResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const examplePrompts = [
        "hey can u plz write me a cold email for partnership, make it strong but not too salesy, thanks",
        "i want to understand vietnam remittance market for 2026 give full report",
        "fix this bug its not working heres some logs",
    ];

    const handleOptimize = async () => {
        if (!input.trim()) return;

        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch("https://api.cosavu.com/optimize", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    prompt: input,
                    target_model: "gpt-4",
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to optimize prompt");
            }

            const data = await response.json();
            setResult(data);
        } catch (err) {
            setError("Could not connect to optimization server. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = () => {
        if (result) {
            const optimizedText = result.blocks.map(b => b.content).join("\n\n");
            navigator.clipboard.writeText(optimizedText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const reduction = result
        ? Math.round(((result.total_original_tokens - result.total_optimized_tokens) / result.total_original_tokens) * 100)
        : 0;

    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Input Section */}
            <div className="mb-8">
                <div className="relative">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Paste your messy prompt here..."
                        className="w-full h-60 p-4 pr-12 bg-white border border-neutral-800 rounded-2xl text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-400 resize-none font-mono text-base"
                    />
                    <button
                        onClick={handleOptimize}
                        disabled={isLoading || !input.trim()}
                        className="absolute bottom-4 right-4 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <ArrowRight className="w-5 h-5" />
                        )}
                    </button>
                </div>

                {/* Example Prompts */}
                <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-xs text-neutral-500">Try:</span>
                    {examplePrompts.map((prompt, i) => (
                        <button
                            key={i}
                            onClick={() => setInput(prompt)}
                            className="text-xs px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 rounded-full text-neutral-600 transition-colors truncate max-w-[200px]"
                        >
                            {prompt.slice(0, 40)}...
                        </button>
                    ))}
                </div>
            </div>

            {/* Error State */}
            {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm mb-6">
                    {error}
                </div>
            )}

            {/* Result Section */}
            {result && (
                <div className="space-y-6 animate-fade-in-up">
                    {/* Stats Bar */}
                    <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-xl">
                        <div className="flex items-center gap-2 text-green-700">
                            <Sparkles className="w-5 h-5" />
                            <span className="font-medium">Optimized!</span>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                            <div className="text-neutral-600">
                                <span className="text-neutral-400">Tokens:</span>{" "}
                                <span className="line-through text-neutral-400">{result.total_original_tokens}</span>{" "}
                                → <span className="font-medium text-green-700">{result.total_optimized_tokens}</span>
                            </div>
                            <div className="text-green-700 font-medium">
                                -{reduction}% reduction
                            </div>
                            <div className="text-neutral-400">
                                {result.latency_ms.toFixed(0)}ms
                            </div>
                        </div>
                    </div>

                    {/* Before / After Comparison */}
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Original */}
                        <div className="p-6 bg-neutral-50 border border-neutral-200 rounded-xl">
                            <div className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-3">
                                Original
                            </div>
                            <div className="font-mono text-base text-neutral-600 leading-relaxed whitespace-pre-wrap">
                                {result.original_text}
                            </div>
                        </div>

                        {/* Optimized */}
                        <div className="p-6 bg-white border border-green-200 rounded-xl relative">
                            <div className="flex items-center justify-between mb-3">
                                <div className="text-xs font-medium text-green-600 uppercase tracking-wide">
                                    Optimized
                                </div>
                                <button
                                    onClick={handleCopy}
                                    className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-black transition-colors"
                                >
                                    {copied ? (
                                        <>
                                            <Check className="w-3.5 h-3.5 text-green-600" />
                                            <span className="text-green-600">Copied!</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-3.5 h-3.5" />
                                            <span>Copy</span>
                                        </>
                                    )}
                                </button>
                            </div>
                            <div className="font-mono text-base text-neutral-900 leading-relaxed whitespace-pre-wrap">
                                {result.blocks.map(b => b.content).join("\n\n")}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Empty State */}
            {!result && !isLoading && !error && (
                <div className="text-center py-12 text-neutral-400">
                    <Sparkles className="w-10 h-10 mx-auto mb-4 opacity-50" />
                    <p>Enter a prompt above to see the magic</p>
                </div>
            )}
        </div>
    );
}
