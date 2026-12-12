import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const slides = [
  {
    label: "Our Mission",
    title: "Making digital",
    highlight: "opportunities accessible.",
    description:
      "To make professional digital solutions, brand visibility and online marketing accessible to businesses and individuals of different sizes.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=90",
  },
  {
    label: "Our Vision",
    title: "Connecting brands",
    highlight: "to global opportunities.",
    description:
      "To become a trusted digital technologies and media company connecting businesses with customers and opportunities in Nigeria and around the world.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=2200&q=90",
  },
  {
    label: "Our Core Values",
    title: "Driven by purpose.",
    highlight: "Defined by creativity.",
    description:
      "Creativity, reliability, affordability, customer focus, transparency and continuous improvement guide everything we do.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2200&q=90",
  },
];

const MissionVision = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6500);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="bg-[#101E30] text-white overflow-hidden">
      <section className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden">
        {/* AUTOMATIC BACKGROUND TRANSITIONS */}
        {slides.map((slide, index) => (
          <div
            key={slide.label}
            className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
              active === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt=""
              className={`w-full h-full object-cover ${
                active === index ? "animate-about-zoom" : ""
              }`}
            />
          </div>
        ))}

        {/* DARK OVERLAYS */}
        <div className="absolute inset-0 bg-[#101E30]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101E30] via-[#101E30]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101E30]/80 via-transparent to-[#101E30]/20" />

        {/* CONTENT */}
        <div className="relative z-10 w-full max-w-[1500px] mx-auto px-6 md:px-12 xl:px-24 pt-32 pb-24">
          <div className="max-w-4xl" key={active}>
            <div className="flex items-center gap-4 mb-8 about-content">
              <span className="w-12 h-px bg-[#C5A46D]" />

              <p className="text-[#D2B47C] text-[10px] uppercase tracking-[0.35em]">
                {slides[active].label}
              </p>
            </div>

            <h1 className="font-serif text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.98] tracking-tight about-title">
              {slides[active].title}
              <br />

              <span className="italic text-[#D2B47C]">
                {slides[active].highlight}
              </span>
            </h1>

            <p className="text-white/70 text-sm md:text-base leading-8 max-w-xl mt-9 about-description">
              {slides[active].description}
            </p>

            <div className="flex flex-wrap items-center gap-5 mt-12 about-content">
              <Link
                to="/services"
                className="inline-flex items-center gap-8 bg-[#C5A46D] text-[#101E30] px-7 py-5 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white transition-colors"
              >
                Explore Our Services
                <FiArrowUpRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 text-white/75 text-[10px] uppercase tracking-[0.2em] hover:text-[#D2B47C] transition-colors"
              >
                Get in Touch
                <FiArrowUpRight />
              </Link>
            </div>
          </div>

          {/* SLIDE INDICATOR */}
          <div className="flex items-center gap-5 mt-20">
            <span className="font-serif text-2xl text-[#D2B47C]">
              0{active + 1}
            </span>

            <div className="flex gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.label}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show ${slide.label}`}
                  aria-current={active === index ? "true" : undefined}
                  className={`h-[2px] transition-all duration-700 ${
                    active === index
                      ? "w-12 bg-[#D2B47C]"
                      : "w-6 bg-white/30 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            <span className="text-white/40 text-xs">0{slides.length}</span>
          </div>
        </div>

        {/* SIDE BRANDING */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block">
          <p className="text-white/30 text-[9px] uppercase tracking-[0.4em] [writing-mode:vertical-rl]">
            INTROGLOBAL — Digital Technologies & Media
          </p>
        </div>
      </section>
    </main>
  );
};

export default MissionVision;
