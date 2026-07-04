import React from 'react';
import Link from 'next/link';


const links = [
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Jobs", href: "/jobs" },
    { name: "Press", href: "/jobs" },
    { name: "Accessibility", href: "/jobs" },
    { name: "Partners", href: "/jobs" },

];


export default function Footer() {
    return (
        <footer className="m-2 rounded-2xl border border-white/10 bg-slate-900">
            <div className="mx-auto max-w-7xl px-6 py-16">
                {/* Navigation */}
                <nav className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg text-gray-400 transition hover:text-white"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Social Icons */}
                <div className="mt-14 flex items-center justify-center gap-8">
                    <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-3xl text-gray-400 transition-all duration-300 hover:scale-110 hover:text-white"
                    >
                        <i className="fa-brands fa-facebook-f"></i>
                    </a>

                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-3xl text-gray-400 transition-all duration-300 hover:scale-110 hover:text-white"
                    >
                        <i className="fa-brands fa-instagram"></i>  </a>

                    <a
                        href="https://x.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-3xl text-gray-400 transition-all duration-300 hover:scale-110 hover:text-white"
                    >
                        <i className="fa-brands fa-x-twitter"></i>
                    </a>

                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-3xl text-gray-400 transition-all duration-300 hover:scale-110 hover:text-white"
                    >
                        <i className="fa-brands fa-github"></i>
                    </a>

                    <a
                        href="https://youtube.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-3xl text-gray-400 transition-all duration-300 hover:scale-110 hover:text-white"
                    >
                        <i className="fa-brands fa-youtube"></i>
                    </a>
                </div>
                {/* Copyright */}
                <div className="mt-16 text-center">
                    <p className="text-sm md:text-base text-gray-500">
                        © 2024 Your Company, Inc. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}