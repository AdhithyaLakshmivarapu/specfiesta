import { contacts, clubEmail, socials } from "../data/contacts";

export default function Contact() {
    return (
        <section id="contact" className="relative py-28 px-4">
            {/* Navy-tinted background for section differentiation */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-950/50 to-navy-900/40 pointer-events-none" />

            {/* Subtle animated accent dot */}
            <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-secondary-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10">
                {/* Top divider */}
                <div className="section-divider mb-16" />

                <div className="max-w-3xl mx-auto text-center">
                    {/* Section title with radial glow */}
                    <div className="relative inline-block mb-12">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[80px] bg-secondary-500/6 rounded-full blur-[60px]" />
                        <h2 className="relative text-3xl md:text-4xl font-bold text-white">Contact Us</h2>
                    </div>

                    {/* Email */}
                    <div className="reveal mb-10">
                        <p className="text-white/25 text-sm uppercase tracking-[0.2em] mb-2">
                            Email
                        </p>
                        <a
                            href={`mailto:${clubEmail}`}
                            className="text-accent-400/90 hover:text-accent-300 text-lg font-medium transition-colors duration-200"
                        >
                            {clubEmail}
                        </a>
                    </div>

                    {/* Social Links */}
                    <div className="reveal mb-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href={socials.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.06] rounded-xl px-6 py-3.5 backdrop-blur-lg hover:border-secondary-400/30 hover:bg-white/[0.06] transition-all duration-300 group"
                        >
                            <svg
                                className="w-5 h-5 text-secondary-400 group-hover:text-secondary-300 transition-colors duration-300"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                            <span className="text-white/70 text-sm md:text-base font-medium">
                                {socials.instagramHandle}
                            </span>
                        </a>

                        <a
                            href={socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.06] rounded-xl px-6 py-3.5 backdrop-blur-lg hover:border-secondary-400/30 hover:bg-white/[0.06] transition-all duration-300 group"
                        >
                            <svg
                                className="w-5 h-5 text-secondary-400 group-hover:text-secondary-300 transition-colors duration-300"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                            <span className="text-white/70 text-sm md:text-base font-medium">
                                {socials.linkedinHandle}
                            </span>
                        </a>
                    </div>

                    {/* Coordinators */}
                    <div className="reveal">
                        <p className="text-white/25 text-sm uppercase tracking-[0.2em] mb-6">
                            Event Coordinators
                        </p>
                        <div className="grid sm:grid-cols-2 gap-4 max-w-md mx-auto">
                            {contacts.map((person) => (
                                <div
                                    key={person.phone}
                                    className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-5 md:p-6 backdrop-blur-lg transition-all duration-300 hover:border-accent-400/30 hover:bg-white/[0.06] hover:-translate-y-0.5 group"
                                >
                                    {/* Icon */}
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-8 h-8 rounded-full bg-accent-500/10 flex items-center justify-center flex-shrink-0">
                                            <svg className="w-4 h-4 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                            </svg>
                                        </div>
                                        <p className="text-white font-semibold text-sm md:text-base">{person.name}</p>
                                    </div>
                                    <a
                                        href={`tel:${person.phone.replace(/\s/g, "")}`}
                                        className="text-accent-400/70 text-sm md:text-base hover:text-accent-300 transition-colors duration-200 ml-11"
                                    >
                                        {person.phone}
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
