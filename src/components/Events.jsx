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
        <section id="events" className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    Events
                </h2>

                <div className="grid gap-5">
                    {events.map((event) => {
                        const isOpen = openId === event.id;
                        return (
                            <div
                                key={event.id}
                                className="bg-glass border border-glass-border rounded-2xl backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-accent-500/30"
                            >
                                {/* Card Header */}
                                <button
                                    onClick={() => toggle(event.id)}
                                    className="w-full flex items-center gap-4 p-5 text-left cursor-pointer"
                                    aria-expanded={isOpen}
                                >
                                    <span className="text-3xl flex-shrink-0">{event.icon}</span>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg md:text-xl font-semibold text-white">
                                            {event.title}
                                        </h3>
                                        <p className="text-base text-white/40 mt-0.5 truncate">
                                            {event.teaser}
                                        </p>
                                    </div>
                                    <span
                                        className={`text-white/40 text-xl transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                            }`}
                                    >
                                        ▾
                                    </span>
                                </button>

                                {/* Accordion Content */}
                                <div
                                    className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="px-5 pb-5 pt-0 border-t border-glass-border">
                                            <p className="text-white/60 text-base leading-relaxed mt-4 mb-4">
                                                {event.description}
                                            </p>

                                            <div className="grid grid-cols-2 gap-3 text-base mb-5">
                                                <div className="bg-dark-800/60 rounded-xl p-3">
                                                    <p className="text-white/30 text-xs mb-0.5">Date</p>
                                                    <p className="text-white/80 font-medium">
                                                        {event.date}
                                                    </p>
                                                </div>
                                                <div className="bg-dark-800/60 rounded-xl p-3">
                                                    <p className="text-white/30 text-xs mb-0.5">Venue</p>
                                                    <p className="text-white/80 font-medium">
                                                        {event.venue}
                                                    </p>
                                                </div>
                                                <div className="bg-dark-800/60 rounded-xl p-3">
                                                    <p className="text-white/30 text-xs mb-0.5">
                                                        Mode
                                                    </p>
                                                    <p className="text-white/80 font-medium">
                                                        {event.teamSize}
                                                    </p>
                                                </div>
                                                <div className="bg-dark-800/60 rounded-xl p-3">
                                                    <p className="text-white/30 text-xs mb-0.5">Prize</p>
                                                    <p className="text-accent-400 font-bold">
                                                        {event.prize}
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                onClick={scrollToRegister}
                                                className="w-full bg-accent-600 hover:bg-accent-500 text-white font-semibold py-2.5 rounded-xl transition-colors duration-200 text-base"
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
