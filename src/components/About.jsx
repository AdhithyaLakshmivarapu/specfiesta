export default function About() {
    return (
        <section id="about" className="py-28 px-4 relative">
            {/* Top divider */}
            <div className="section-divider mb-16" />

            <div className="max-w-3xl mx-auto">
                {/* Section title with radial glow */}
                <div className="relative text-center mb-10">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[80px] bg-secondary-500/6 rounded-full blur-[60px]" />
                    <h2 className="relative text-3xl md:text-4xl font-bold">
                        About <span className="text-secondary-400">SPECFIESTA</span>
                    </h2>
                </div>

                {/* Glass card wrapper */}
                <div className="reveal bg-white/[0.03] border border-white/[0.06] backdrop-blur-lg rounded-2xl p-6 md:p-10">
                    <p className="text-white/50 text-base md:text-lg leading-relaxed mb-6">
                        SPECFIESTA is the flagship technical fest of St. Peter&apos;s
                        Engineering College, organized by Clustrix — the college&apos;s
                        premier tech club. Driven by a passion for innovation, coding, and
                        cutting-edge technology, Clustrix has grown into a thriving community
                        that pushes boundaries through workshops, hackathons, and
                        collaborative projects.
                    </p>
                    <p className="text-white/50 text-base md:text-lg leading-relaxed">
                        SPECFIESTA 2026 brings together the brightest minds on campus for a
                        day of creativity, competition, and collaboration. From presentations
                        and design challenges to debugging battles and pure fun — this is
                        where your ideas come alive.
                    </p>
                </div>
            </div>
        </section>
    );
}
