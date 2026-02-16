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

            {/* Gradient glow */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent-500/15 rounded-full blur-[120px]" />

            <div className="relative z-10 text-center max-w-3xl mx-auto">
                <p className="text-accent-400 text-base md:text-lg font-medium tracking-widest uppercase mb-4">
                    February 28, 2026
                    <br />
                    St. Peter&apos;s Engineering College
                </p>

                <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-4">
                    <span className="text-white">SPEC</span>
                    <span className="text-accent-400">FIESTA</span>
                    <span className="text-white"> 2026</span>
                </h1>

                {/* Logo below title */}
                <div className="flex justify-center mb-6">
                    <img
                        src={logoImg}
                        alt="SPECFIESTA logo"
                        className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-2 border-accent-500/30 shadow-lg shadow-accent-500/10"
                    />
                </div>

                <p className="text-white/50 text-base sm:text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
                    The ultimate campus tech fest — ideas collide, skills rise, and
                    boundaries fall.
                </p>
                <button
                    onClick={handleRegisterClick}
                    className="inline-block bg-accent-500 hover:bg-accent-400 text-dark-950 font-bold text-base md:text-lg px-10 py-4 rounded-full transition-colors duration-200 shadow-lg shadow-accent-500/20"
                >
                    Register Now
                </button>
            </div>
        </section>
    );
}
