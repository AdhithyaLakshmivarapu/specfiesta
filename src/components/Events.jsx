import { useState } from "react";
import { events } from "../data/events";

export default function Events() {
    const [openId, setOpenId] = useState(null);

    const toggle = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    const scrollToRegister = (e) => {
        e.preventDefault();
        document.querySelector("#register")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section id="events" className="py-28 px-4 relative">
            {/* Top divider */}
            <div className="section-divider mb-16" />

            <div className="max-w-4xl mx-auto">
                {/* Section title with radial glow */}
                <div className="relative text-center mb-14">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[80px] bg-accent-500/6 rounded-full blur-[60px]" />
                    <h2 className="relative text-3xl md:text-4xl font-bold text-white">
                        Events
                    </h2>
                </div>

                <div className="grid gap-5">
                    {events.map((event, index) => {
                        const isOpen = openId === event.id;
                        return (
                            <div
                                key={event.id}
                                className={`rounded-2xl backdrop-blur-lg overflow-hidden transition-all duration-300 ease-out border ${isOpen
                                    ? "bg-white/[0.06] border-accent-500/20 shadow-lg shadow-accent-500/5"
                                    : "bg-white/[0.03] border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.05] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-dark-950/50"
                                    }`}
                            >
                                {/* Card Header */}
                                <button
                                    onClick={() => toggle(event.id)}
                                    className="w-full flex items-center gap-4 p-5 md:p-6 text-left cursor-pointer group"
                                    aria-expanded={isOpen}
                                >
                                    <span className="text-3xl flex-shrink-0">{event.icon}</span>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg md:text-xl font-semibold text-white tracking-tight">
                                            {event.title}
                                        </h3>
                                        <p className="text-sm md:text-base text-white/35 mt-0.5 truncate">
                                            {event.teaser}
                                        </p>
                                    </div>
                                    {/* SVG Chevron with rotation */}
                                    <svg
                                        className={`w-5 h-5 text-white/30 transition-transform duration-300 ease-out flex-shrink-0 ${isOpen ? "rotate-180" : ""
                                            }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Accordion Content */}
                                <div
                                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="px-5 md:px-6 pb-6 pt-0 border-t border-white/[0.06]">
                                            {/* Description */}
                                            <p className="text-white/50 text-sm md:text-base leading-relaxed mt-5 mb-5">
                                                {event.description}
                                            </p>

                                            {/* Info grid */}
                                            <div className="grid grid-cols-2 gap-3 text-sm md:text-base mb-6">
                                                <div className="bg-white/[0.04] rounded-xl p-3 border border-white/[0.04]">
                                                    <p className="text-white/25 text-xs mb-0.5">Date</p>
                                                    <p className="text-white/75 font-medium">
                                                        {event.date}
                                                    </p>
                                                </div>
                                                <div className="bg-white/[0.04] rounded-xl p-3 border border-white/[0.04]">
                                                    <p className="text-white/25 text-xs mb-0.5">Venue</p>
                                                    <p className="text-white/75 font-medium">
                                                        {event.venue}
                                                    </p>
                                                </div>
                                                <div className="bg-white/[0.04] rounded-xl p-3 border border-white/[0.04]">
                                                    <p className="text-white/25 text-xs mb-0.5">
                                                        Mode
                                                    </p>
                                                    <p className="text-white/75 font-medium">
                                                        {event.teamSize}
                                                    </p>
                                                </div>
                                                <div className="bg-white/[0.04] rounded-xl p-3 border border-white/[0.04]">
                                                    <p className="text-white/25 text-xs mb-0.5">Prize</p>
                                                    <p className="text-accent-400 font-bold text-sm">
                                                        {event.prize}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Detailed Sections */}
                                            {event.sections && event.sections.length > 0 && (
                                                <div className="space-y-4 mb-6">
                                                    {event.sections.map((section, sIdx) => (
                                                        <div
                                                            key={sIdx}
                                                            className="bg-white/[0.03] border border-white/[0.04] rounded-xl p-4"
                                                        >
                                                            <h4 className="text-white/80 text-sm md:text-base font-semibold mb-2.5">
                                                                {section.title}
                                                            </h4>
                                                            <ul className="space-y-1.5">
                                                                {section.items.map((item, iIdx) => (
                                                                    <li
                                                                        key={iIdx}
                                                                        className="text-white/45 text-sm leading-relaxed flex items-start gap-2"
                                                                    >
                                                                        <span className="text-accent-400/50 mt-1.5 text-[6px]">●</span>
                                                                        <span>{item}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            <button
                                                onClick={scrollToRegister}
                                                className="w-full font-semibold py-3 rounded-xl transition-all duration-300 text-sm md:text-base text-dark-950 hover:-translate-y-0.5 cursor-pointer"
                                                style={{
                                                    background: "linear-gradient(135deg, #0d9488, #14b8a6, #2dd4bf)",
                                                }}
                                            >
                                                Register for {event.title}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
