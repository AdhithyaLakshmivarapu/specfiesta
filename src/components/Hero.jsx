import logoImg from "../assets/logo.png";

export default function Hero() {
    const handleRegisterClick = (e) => {
        e.preventDefault();
        document.querySelector("#register")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center px-4 pt-20 overflow-hidden"
        >
            {/* Subtle background grid effect */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Gradient glow — reduced intensity */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-500/8 rounded-full blur-[140px]" />

            <div className="relative z-10 text-center max-w-3xl mx-auto">
                <p className="text-accent-400/80 text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-5">
                    February 28, 2026
                    <br />
                    St. Peter&apos;s Engineering College
                </p>

                {/* Main heading with animated underline */}
                <div className="relative inline-block mb-4">
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
                        <span className="text-white">SPEC</span>
                        <span className="text-accent-400">FIESTA</span>
                        <span className="text-white"> 2026</span>
                    </h1>
                    <div
                        className="absolute -bottom-2 left-1/2 h-[2px] w-3/4 origin-center -translate-x-1/2 animate-underline-grow"
                        style={{
                            background:
                                "linear-gradient(90deg, transparent, #2dd4bf, #a78bfa, transparent)",
                            transformOrigin: "center",
                            transform: "scaleX(0)",
                        }}
                    />
                </div>

                {/* Logo below title — reduced glow */}
                <div className="flex justify-center mb-6 mt-2">
                    <img
                        src={logoImg}
                        alt="SPECFIESTA logo"
                        className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border border-white/10 shadow-lg shadow-dark-950/50"
                    />
                </div>

                <p className="text-white/45 text-base sm:text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
                    The ultimate campus tech fest — ideas collide, skills rise, and
                    boundaries fall.
                </p>

                {/* Gradient CTA button with hover lift */}
                <button
                    onClick={handleRegisterClick}
                    className="inline-block font-bold text-base md:text-lg px-10 py-4 rounded-full transition-all duration-300 shadow-lg shadow-accent-500/15 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent-500/25 text-dark-950 cursor-pointer"
                    style={{
                        background: "linear-gradient(135deg, #14b8a6, #2dd4bf, #5eead4)",
                    }}
                >
                    Register Now
                </button>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-scroll-bounce">
                <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
                <svg
                    className="w-5 h-5 text-white/30"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7" />
                </svg>
            </div>
        </section>
    );
}
