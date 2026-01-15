import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Linkedin, Twitter, Instagram, Facebook } from "lucide-react";

export function SiteFooter({
    ctaTitle = <span className="block">AI that works <br />everywhere <br />you work</span>,
    ctaButtonText = "Get Cosavu",
    ctaHref = "#"
}: {
    ctaTitle?: React.ReactNode,
    ctaButtonText?: string,
    ctaHref?: string
}) {
    return (
        <>
            {/* CTA Section */}
            <section className="relative py-32 px-4 overflow-hidden bg-white border-t border-neutral-100">
                <div className="container mx-auto max-w-6xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                    <h2 className="text-4xl md:text-6xl font-medium tracking-tighter max-w-xl text-left text-black">
                        {ctaTitle}
                    </h2>
                    <Link href={ctaHref}>
                        <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-8 h-14 text-lg font-medium shadow-none transition-transform hover:scale-105">
                            {ctaButtonText}
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Footer Section */}
            <footer className="bg-white text-black pt-24 pb-0 overflow-hidden relative border-t border-neutral-100">
                <div className="container mx-auto px-6 max-w-6xl relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-32">
                        {/* Column 1: Products */}
                        <div className="space-y-6">
                            <h4 className="font-medium text-sm text-neutral-400 uppercase tracking-widest">Products</h4>
                            <ul className="space-y-4 text-sm font-medium text-neutral-600">
                                <li><Link href="/product/save-energy-bot" className="hover:text-black transition-colors">Save Energy Bot</Link></li>
                                <li><Link href="/enterprise" className="hover:text-black transition-colors">Workspace Saver</Link></li>
                                <li><Link href="/developers" className="hover:text-black transition-colors">Cosavu Developers</Link></li>
                                <li><Link href="/extension" className="hover:text-black transition-colors">Extension</Link></li>
                            </ul>
                        </div>

                        {/* Column 2: Company */}
                        <div className="space-y-6">
                            <h4 className="font-medium text-sm text-neutral-400 uppercase tracking-widest">Company</h4>
                            <ul className="space-y-4 text-sm font-medium text-neutral-600">
                                <li><Link href="/about" className="hover:text-black transition-colors">About Us</Link></li>
                                <li><Link href="/blog" className="hover:text-black transition-colors">Blog</Link></li>

                            </ul>
                        </div>

                        {/* Column 3: Legal */}
                        <div className="space-y-6">
                            <h4 className="font-medium text-sm text-neutral-400 uppercase tracking-widest">Legal</h4>
                            <ul className="space-y-4 text-sm font-medium text-neutral-600">
                                <li><Link href="/terms" className="hover:text-black transition-colors">Terms</Link></li>
                                <li><Link href="/privacy" className="hover:text-black transition-colors">Privacy Policy</Link></li>
                                <li><Link href="/trust" className="hover:text-black transition-colors">Trust</Link></li>
                            </ul>
                        </div>

                        {/* Column 4: Contact & Socials */}
                        <div className="space-y-6">
                            <h4 className="font-medium text-sm text-neutral-400 uppercase tracking-widest">Connect</h4>
                            <ul className="space-y-4 text-sm font-medium text-neutral-600">
                                <li><Link href="#" className="flex items-center gap-2 hover:text-black transition-colors"><Linkedin className="w-4 h-4" /> LinkedIn</Link></li>
                                <li><Link href="#" className="flex items-center gap-2 hover:text-black transition-colors"><Twitter className="w-4 h-4" /> X / Twitter</Link></li>
                                <li><Link href="#" className="flex items-center gap-2 hover:text-black transition-colors"><Instagram className="w-4 h-4" /> Instagram</Link></li>
                                <li><Link href="#" className="flex items-center gap-2 hover:text-black transition-colors"><Facebook className="w-4 h-4" /> Facebook</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-neutral-100 py-8 flex items-center gap-4 text-xs text-neutral-400">
                        <Image src="/cosavu.svg" alt="Cosavu" width={20} height={20} className="opacity-50" />
                        <span>© 2026 Cosavu Platform Inc.</span>
                    </div>
                </div>

                {/* Big Background Text */}
                <div className="w-full text-center pointer-events-none select-none leading-none">
                    <h1 className="text-[12rem] md:text-[18rem] font-bold text-neutral-50 tracking-tighter opacity-100 translate-y-[20%]">
                        COSAVU
                    </h1>
                </div>
            </footer>
        </>
    );
}
