import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiArrowLeft,
  FiArrowRight,
  FiTarget,
  FiGlobe,
  FiZap,
  FiShield,
  FiHeart,
  FiCompass,
} from "react-icons/fi";

const slides = [
  {
    label: "Our Mission",
    number: "01",
    eyebrow: "WHY WE EXIST",
    title: "Making digital",
    highlight: "opportunities accessible.",
    description:
      "We make professional digital solutions, brand visibility and online marketing accessible to businesses and individuals of different sizes.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=90",
    stat: "01",
    statLabel: "Our purpose",
    note: "Technology should create opportunities, not barriers.",
    icon: FiTarget,
  },
  {
    label: "Our Vision",
    number: "02",
    eyebrow: "WHERE WE ARE GOING",
    title: "Connecting brands",
    highlight: "to global opportunities.",
    description:
      "We aspire to become a trusted digital technologies and media company connecting businesses with customers and opportunities in Nigeria and around the world.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1800&q=90",
    stat: "Global",
    statLabel: "Our ambition",
    note: "From local beginnings to worldwide possibilities.",
    icon: FiGlobe,
  },
  {
    label: "Our Values",
    number: "03",
    eyebrow: "WHAT DEFINES US",
    title: "Driven by purpose.",
    highlight: "Defined by creativity.",
    description:
      "Our values shape how we think, create, communicate and deliver. They are the foundation of every relationship and every solution we build.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=90",
    stat: "06",
    statLabel: "Guiding values",
    note: "Our principles are present in everything we do.",
    icon: FiHeart,
  },
];

const values = [
  { title: "Creativity", icon: FiZap },
  { title: "Reliability", icon: FiShield },
  { title: "Affordability", icon: FiHeart },
  { title: "Customer Focus", icon: FiTarget },
  { title: "Transparency", icon: FiCompass },
  { title: "Continuous Improvement", icon: FiArrowUpRight },
];

const MissionVision = () => {
  const [active, setActive] = useState(0);

  const current = slides[active];
  const ActiveIcon = current.icon;

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 7500);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  return (
    <main className="bg-[#101E30] text-white overflow-hidden">
      {/* MAIN STORY SECTION */}
      <section className="relative min-h-[850px] lg:min-h-[calc(100vh-80px)] flex items-center">
        {/* BACKGROUND ATMOSPHERE */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(38,77,115,0.28),transparent_45%)]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C5A46D]/[0.04] blur-[120px] rounded-full" />

        {/* CONTENT CONTAINER */}
        <div className="relative z-10 max-w-[1500px] w-full mx-auto px-6 md:px-12 xl:px-24 py-28">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-16 lg:gap-10 items-center">
            {/* LEFT CONTENT */}
            <div className="relative z-20">
              <div className="flex items-center gap-4 mb-10">
                <span className="w-12 h-px bg-[#C5A46D]" />
                <span className="text-[#D2B47C] text-[10px] tracking-[0.35em] uppercase">
                  INTROGLOBAL / {current.eyebrow}
                </span>
              </div>

              <div key={active} className="mission-reveal">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-[#C5A46D] text-xs font-semibold tracking-widest">
                    {current.number}
                  </span>
                  <span className="w-8 h-px bg-white/20" />
                  <span className="text-white/45 text-[10px] tracking-[0.25em] uppercase">
                    {current.label}
                  </span>
                </div>

                <h1 className="font-serif text-[clamp(3.2rem,6.5vw,6.8rem)] leading-[0.98] tracking-tight">
                  {current.title}
                  <span className="block italic text-[#D2B47C] mt-2">
                    {current.highlight}
                  </span>
                </h1>

                <p className="text-white/60 text-sm md:text-base leading-8 max-w-xl mt-9">
                  {current.description}
                </p>

                <div className="flex flex-wrap gap-5 mt-10">
                  <Link
                    to="/services"
                    className="group inline-flex items-center gap-8 bg-[#C5A46D] text-[#101E30] px-7 py-5 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white transition-all duration-300"
                  >
                    Explore Our Services
                    <FiArrowUpRight
                      size={18}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </Link>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 text-white/70 text-[10px] uppercase tracking-[0.2em] hover:text-[#D2B47C] transition-colors"
                  >
                    Start a Conversation
                    <FiArrowUpRight />
                  </Link>
                </div>
              </div>

              {/* SLIDE CONTROLS */}
              <div className="flex items-center gap-6 mt-16">
                <span className="font-serif text-3xl text-[#D2B47C]">
                  {current.number}
                </span>

                <div className="flex gap-2">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.number}
                      onClick={() => setActive(index)}
                      aria-label={`View ${slide.label}`}
                      aria-current={active === index ? "true" : undefined}
                      className={`h-[3px] transition-all duration-500 ${
                        active === index
                          ? "w-14 bg-[#C5A46D]"
                          : "w-6 bg-white/20 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex gap-2 ml-auto">
                  <button
                    onClick={previousSlide}
                    aria-label="Previous slide"
                    className="w-11 h-11 border border-white/15 flex items-center justify-center hover:bg-[#C5A46D] hover:text-[#101E30] transition-all"
                  >
                    <FiArrowLeft />
                  </button>

                  <button
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="w-11 h-11 border border-white/15 flex items-center justify-center hover:bg-[#C5A46D] hover:text-[#101E30] transition-all"
                  >
                    <FiArrowRight />
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT VISUAL PANEL */}
            <div className="relative min-h-[440px] md:min-h-[580px]">
              {/* DECORATIVE FRAME */}
              <div className="absolute top-[-20px] right-[-15px] w-40 h-40 border border-[#C5A46D]/20 hidden md:block" />
              <div className="absolute bottom-[-20px] left-[-15px] w-40 h-40 border border-[#C5A46D]/20 hidden md:block" />

              {/* MAIN IMAGE */}
              <div className="absolute inset-0 overflow-hidden rounded-sm">
                {slides.map((slide, index) => (
                  <div
                    key={slide.number}
                    className={`absolute inset-0 transition-all duration-[1400ms] ${
                      active === index
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-110"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}

                <div className="absolute inset-0 bg-gradient-to-t from-[#101E30]/90 via-[#101E30]/10 to-[#101E30]/20" />
                <div className="absolute inset-0 bg-[#101E30]/15" />
              </div>

              {/* FLOATING TOP LABEL */}
              <div className="absolute top-6 left-6 flex items-center gap-3 bg-[#101E30]/80 backdrop-blur-md border border-white/10 px-4 py-3">
                <span className="w-2 h-2 rounded-full bg-[#C5A46D] animate-pulse" />
                <span className="text-[9px] uppercase tracking-[0.25em] text-white/80">
                  Our Philosophy
                </span>
              </div>

              {/* FLOATING BOTTOM CARD */}
              <div
                key={active}
                className="absolute bottom-6 left-6 right-6 md:left-8 md:right-8 bg-[#101E30]/90 backdrop-blur-xl border border-white/10 p-6 md:p-8 mission-card"
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-[#C5A46D] text-[9px] tracking-[0.3em] uppercase mb-4">
                      {current.label}
                    </p>

                    <p className="font-serif text-xl md:text-2xl leading-snug max-w-sm">
                      "{current.note}"
                    </p>
                  </div>

                  <div className="w-12 h-12 shrink-0 border border-[#C5A46D]/40 flex items-center justify-center text-[#D2B47C]">
                    <ActiveIcon size={22} />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 mt-6 pt-5">
                  <span className="text-white/40 text-[9px] uppercase tracking-[0.2em]">
                    INTROGLOBAL
                  </span>

                  <span className="text-[#D2B47C] text-xs font-serif">
                    {current.stat}
                    <span className="text-white/40 ml-2 font-sans text-[9px] uppercase tracking-widest">
                      {current.statLabel}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VERTICAL BRANDING */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden 2xl:block">
          <p className="text-white/25 text-[9px] uppercase tracking-[0.4em] [writing-mode:vertical-rl]">
            INTROGLOBAL — Digital Technologies & Media
          </p>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="relative bg-[#0B1726] border-t border-white/[0.06] py-24 md:py-32">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 xl:px-24">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-16 items-start">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="w-10 h-px bg-[#C5A46D]" />
                <span className="text-[#D2B47C] text-[10px] uppercase tracking-[0.3em]">
                  The Foundation
                </span>
              </div>

              <h2 className="font-serif text-4xl md:text-6xl leading-tight">
                What we
                <span className="block italic text-[#D2B47C]">stand for.</span>
              </h2>

              <p className="text-white/50 text-sm leading-8 mt-7 max-w-md">
                Great digital solutions are built on more than technology. They
                are built on principles, trust and a commitment to delivering
                meaningful value.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
              {values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <div
                    key={value.title}
                    className="group bg-[#0B1726] p-7 md:p-8 hover:bg-[#14263C] transition-all duration-500"
                  >
                    <div className="flex justify-between items-center mb-12">
                      <Icon
                        size={23}
                        className="text-[#C5A46D] group-hover:scale-110 transition-transform"
                      />
                      <span className="text-white/25 text-xs font-serif">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl text-white/90">
                      {value.title}
                    </h3>

                    <div className="w-8 h-px bg-[#C5A46D]/50 mt-5 group-hover:w-16 transition-all duration-500" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(197,164,109,0.12),transparent_55%)]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="text-[#D2B47C] text-[10px] uppercase tracking-[0.4em]">
            The Journey Ahead
          </span>

          <h2 className="font-serif text-4xl md:text-6xl leading-tight mt-7">
            Your vision.
            <span className="block italic text-[#D2B47C]">
              Our digital expertise.
            </span>
          </h2>

          <p className="text-white/50 text-sm leading-7 max-w-xl mx-auto mt-7">
            Every great brand begins with an idea. Let's turn yours into
            something the world can discover.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-8 mt-10 bg-[#C5A46D] text-[#101E30] px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white transition-colors"
          >
            Let's Work Together
            <FiArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default MissionVision;
