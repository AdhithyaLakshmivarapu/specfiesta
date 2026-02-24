export default function RegistrationForm() {
    return (
        <section id="register" className="py-28 px-4 relative">
            {/* Top divider */}
            <div className="section-divider mb-16" />

            <div className="max-w-4xl mx-auto">
                {/* Section heading */}
                <div className="relative text-center mb-4">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[80px] bg-accent-500/6 rounded-full blur-[60px]" />
                    <h2 className="relative text-3xl md:text-4xl font-bold text-white">
                        Registration
                    </h2>
                </div>
                <p className="text-white/40 text-sm md:text-base text-center max-w-xl mx-auto mb-10 leading-relaxed">
                    Select your category carefully. Registration process differs for internal and external participants.
                </p>

                {/* Warning notice */}
                <div className="bg-white/[0.03] border border-yellow-500/15 rounded-xl px-5 py-3.5 mb-10 max-w-2xl mx-auto text-center">
                    <p className="text-yellow-200/60 text-sm font-medium">
                        ⚠ Incorrect category selection may result in registration rejection.
                    </p>
                </div>

                {/* Cards grid */}
                <div className="grid md:grid-cols-2 gap-6">

                    {/* Internal Card */}
                    <div className="bg-white/[0.03] border border-accent-500/15 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent-500/5 hover:border-accent-500/25 flex flex-col">
                        <div className="mb-6">
                            <p className="text-accent-400/70 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
                                Internal Participants
                            </p>
                            <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
                                St. Peter&apos;s Engineering College Students
                            </h3>
                        </div>

                        <ul className="space-y-3 mb-8 flex-1">
                            <li className="flex items-start gap-3 text-white/50 text-sm leading-relaxed">
                                <span className="text-accent-400/40 mt-1 text-[6px] flex-shrink-0">●</span>
                                <span>Registration amount: <strong className="text-white/70">₹600</strong> (already collected through college process)</span>
                            </li>
                            <li className="flex items-start gap-3 text-white/50 text-sm leading-relaxed">
                                <span className="text-accent-400/40 mt-1 text-[6px] flex-shrink-0">●</span>
                                <span>Payment proof upload required inside the form</span>
                            </li>
                            <li className="flex items-start gap-3 text-white/50 text-sm leading-relaxed">
                                <span className="text-accent-400/40 mt-1 text-[6px] flex-shrink-0">●</span>
                                <span>If payment was made via cash, contact a student coordinator before submitting</span>
                            </li>
                            <li className="flex items-start gap-3 text-white/50 text-sm leading-relaxed">
                                <span className="text-accent-400/40 mt-1 text-[6px] flex-shrink-0">●</span>
                                <span>All payment instructions and QR details will be provided inside the registration form</span>
                            </li>
                        </ul>

                        <a
                            href="https://docs.google.com/forms/d/e/1FAIpQLScKqbDJKj3VNt_P3I_nRhGPFZkR30GOtgiebMvjjU9xykCnIg/viewform?usp=dialog"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center font-semibold py-3.5 rounded-xl transition-all duration-300 text-sm md:text-base bg-accent-500/15 text-accent-400 border border-accent-500/20 hover:bg-accent-500/25 hover:border-accent-500/35"
                        >
                            Proceed to Internal Registration →
                        </a>
                    </div>

                    {/* External Card */}
                    <div className="bg-white/[0.03] border border-secondary-500/15 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary-500/5 hover:border-secondary-500/25 flex flex-col">
                        <div className="mb-6">
                            <p className="text-secondary-400/70 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
                                External Participants
                            </p>
                            <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
                                Other Colleges
                            </h3>
                        </div>

                        <ul className="space-y-3 mb-8 flex-1">
                            <li className="flex items-start gap-3 text-white/50 text-sm leading-relaxed">
                                <span className="text-secondary-400/40 mt-1 text-[6px] flex-shrink-0">●</span>
                                <span>Entry Pass: <strong className="text-white/70">₹100</strong> per participant — covers all events (no need to pay separately for each event)</span>
                            </li>
                            <li className="flex items-start gap-3 text-white/50 text-sm leading-relaxed">
                                <span className="text-secondary-400/40 mt-1 text-[6px] flex-shrink-0">●</span>
                                <span>Complete payment as instructed inside the form</span>
                            </li>
                            <li className="flex items-start gap-3 text-white/50 text-sm leading-relaxed">
                                <span className="text-secondary-400/40 mt-1 text-[6px] flex-shrink-0">●</span>
                                <span>Upload payment screenshot</span>
                            </li>
                            <li className="flex items-start gap-3 text-white/50 text-sm leading-relaxed">
                                <span className="text-secondary-400/40 mt-1 text-[6px] flex-shrink-0">●</span>
                                <span>Enter valid transaction ID</span>
                            </li>
                            <li className="flex items-start gap-3 text-white/50 text-sm leading-relaxed">
                                <span className="text-secondary-400/40 mt-1 text-[6px] flex-shrink-0">●</span>
                                <span>All payment instructions and QR details will be shown inside the form</span>
                            </li>
                        </ul>

                        <a
                            href="https://docs.google.com/forms/d/e/1FAIpQLSc0cqg8Pz5v-lERZud0ZWh_SIiMkm0dy3dXo7IQ0JbkxO-7eA/viewform?usp=dialog"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center font-semibold py-3.5 rounded-xl transition-all duration-300 text-sm md:text-base bg-secondary-500/15 text-secondary-400 border border-secondary-500/20 hover:bg-secondary-500/25 hover:border-secondary-500/35"
                        >
                            Proceed to External Registration →
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
