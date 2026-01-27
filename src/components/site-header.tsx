"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function SiteHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navLinks = [
        { href: "/extension", label: "Extension" },
        { href: "/pricing", label: "Pricing" },
        { href: "/developers", label: "Developers" },
        { href: "/enterprise", label: "Enterprise" },
    ];

    const isActive = (href: string) => pathname === href;

    return (
        <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
            <div className="bg-white/70 backdrop-blur-xl border border-neutral-200 rounded-full px-6 py-3 flex items-center justify-between shadow-none">
                <Link href="/" className="flex items-center gap-2">
                    <Image src="/cosavu.svg" alt="Cosavu" width={32} height={32} />
                    <span className="font-medium text-xl tracking-tight">Cosavu</span>
                </Link>

                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`transition-colors ${isActive(link.href) ? "text-black font-medium" : "hover:text-black"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-3">

                    <Link href="/waitlist">
                        <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-5 shadow-none">
                            Join Waitlist
                        </Button>
                    </Link>
                </div>

                <button className="md:hidden p-2" onClick={toggleMenu}>
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden mt-2 bg-white/90 backdrop-blur-xl border border-neutral-200 rounded-3xl p-4 space-y-4 shadow-none">
                    <div className="flex flex-col gap-4 text-sm font-medium text-neutral-600">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={toggleMenu}
                                className={isActive(link.href) ? "text-black font-medium" : ""}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                    <div className="flex flex-col gap-3 pt-4 border-t border-neutral-100">

                        <Link href="/waitlist" className="w-full" onClick={toggleMenu}>
                            <Button className="w-full bg-black text-white rounded-full">Join Waitlist</Button>
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
