import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Events from "./components/Events";
import About from "./components/About";
import RegistrationForm from "./components/RegistrationForm";
import Contact from "./components/Contact";
import { DottedSurface } from "./components/ui/dotted-surface";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Fixed black gradient background layer */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950" />

      {/* Three.js dotted surface — above gradient, below content */}
      <DottedSurface className="z-10" />

      {/* Page content — above everything */}
      <div className="relative z-20 min-h-screen">
        <Navbar />
        <Hero />
        <Events />
        <About />
        <RegistrationForm />
        <Contact />
        <footer className="text-center py-8 text-white/30 text-xs border-t border-glass-border">
          © 2026 SPECFIESTA. All rights reserved.
        </footer>
      </div>
    </>
  );
}
