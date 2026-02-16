import { useState, useEffect } from "react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Events", href: "#events" },
    { label: "About", href: "#about" },
    { label: "Register", href: "#register" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMenuOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-950/80 backdrop-blur-md border-b border-glass-border">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                {/* Club Name */}
                <a
                    href="#home"
                    onClick={(e) => handleNavClick(e, "#home")}
                    className="flex items-center gap-2"
                >
                    <span className="text-lg font-bold tracking-wide text-accent-400">
                        SPECFIESTA
                    </span>
                </a>

                {/* Desktop Nav */}
                <ul className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className="text-sm font-medium text-white/70 hover:text-accent-400 transition-colors duration-200"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Hamburger */}
                <button
                    className="md:hidden flex flex-col gap-1.5 p-2"
                    onClick={() => setMenuOpen(true)}
                    aria-label="Open menu"
                >
                    <span className="w-6 h-0.5 bg-white rounded-full" />
                    <span className="w-6 h-0.5 bg-white rounded-full" />
                    <span className="w-6 h-0.5 bg-white rounded-full" />
                </button>
            </div>

            {/* Mobile Overlay */}
            {menuOpen && (
                <div className="fixed inset-0 z-50 bg-dark-950/95 backdrop-blur-xl flex flex-col items-center justify-center">
                    <button
                        className="absolute top-5 right-5 text-3xl text-white/80 hover:text-white transition-colors"
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close menu"
                    >
                        ✕
                    </button>
                    <ul className="flex flex-col items-center gap-8">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className="text-2xl font-semibold text-white/80 hover:text-accent-400 transition-colors duration-200"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
}
