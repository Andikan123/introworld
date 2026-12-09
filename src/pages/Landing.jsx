import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiPause,
  FiPlay,
  FiCode,
  FiTrendingUp,
  FiPenTool,
  FiShoppingBag,
  FiMonitor,
  FiLayers,
  FiGlobe,
  FiMove,
  FiCheck,
  FiPlus,
} from "react-icons/fi";

const slides = [
  {
    eyebrow: "Digital Innovation Agency",
    title: "We build",
    highlight: "what's next.",
    description:
      "We transform ideas into powerful digital experiences that help businesses stand out, connect and grow.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=90",
    label: "Digital experiences that matter",
    number: "01",
  },
  {
    eyebrow: "Strategy Meets Creativity",
    title: "Make your",
    highlight: "mark online.",
    description:
      "From memorable websites to strategic digital marketing, we help brands make meaningful impressions.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=90",
    label: "Creative thinking. Real impact.",
    number: "02",
  },
  {
    eyebrow: "Technology for Growth",
    title: "Think bigger.",
    highlight: "Go further.",
    description:
      "We combine technology, creativity and business thinking to move ambitious brands forward.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=90",
    label: "Building the future of business",
    number: "03",
  },
];

const services = [
  {
    number: "01",
    icon: FiMonitor,
    title: "Website Design & Development",
    description:
      "Beautiful, responsive and high-performing websites designed to represent your brand and turn visitors into customers.",
    tags: ["Corporate Websites", "Web Applications", "E-commerce"],
  },
  {
    number: "02",
    icon: FiTrendingUp,
    title: "Digital Marketing",
    description:
      "Strategic digital campaigns that increase visibility, reach the right audience and help your business grow.",
    tags: ["Social Media", "SEO", "Digital Campaigns"],
  },
  {
    number: "03",
    icon: FiPenTool,
    title: "Branding & Creative Design",
    description:
      "Build a recognisable identity with thoughtful visuals, consistent branding and creative communication.",
    tags: ["Brand Identity", "Graphic Design", "Creative Content"],
  },
  {
    number: "04",
    icon: FiCode,
    title: "Technology Solutions",
    description:
      "Practical technology solutions that streamline business operations and create better digital experiences.",
    tags: ["Custom Solutions", "Automation", "Integrations"],
  },
  {
    number: "05",
    icon: FiShoppingBag,
    title: "E-commerce Solutions",
    description:
      "Digital storefronts that make it easier for businesses to showcase products and serve customers online.",
    tags: ["Online Stores", "Payment Integration", "Product Systems"],
  },
  {
    number: "06",
    icon: FiLayers,
    title: "Digital Consulting",
    description:
      "Clear digital direction to help businesses identify opportunities, choose the right tools and move forward.",
    tags: ["Digital Strategy", "Business Support", "Consulting"],
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn about your business, understand your goals and identify the opportunities ahead.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "We develop a clear direction and plan the right digital solution for your needs.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Our team turns the strategy into a thoughtful, functional and engaging digital experience.",
  },
  {
    number: "04",
    title: "Grow",
    description:
      "We help you launch, improve and build on your digital presence as your business evolves.",
  },
];

const projects = [
  {
    category: "Website Development",
    title: "Digital experiences built around people.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    number: "01",
  },
  {
    category: "Branding & Creative",
    title: "A stronger identity for modern businesses.",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
    number: "02",
  },
  {
    category: "Digital Strategy",
    title: "Connecting brands with new opportunities.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85",
    number: "03",
  },
];

const Landing = () => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const currentSlide = slides[active];

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (isPaused || isHovered) return;

    const timer = setInterval(nextSlide, 6500);
    return () => clearInterval(timer);
  }, [isPaused, isHovered]);

  return (
    <div className="bg-[#F7F6F2] text-[#14243A] overflow-hidden">
      {/* HERO */}
      <section
        className="relative min-h-[760px] h-[95vh] max-h-[1050px] bg-[#101E30] text-white overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background images */}
        {slides.map((slide, index) => (
          <div
            key={slide.number}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ${
              active === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt=""
              className={`w-full h-full object-cover transition-transform duration-[8000ms] ease-linear ${
                active === index ? "scale-110" : "scale-100"
              }`}
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-[#0B1726]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101E30] via-[#101E30]/85 to-[#101E30]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101E30] via-transparent to-[#101E30]/40" />

        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-[0.07] hero-grid pointer-events-none" />
        <div className="absolute left-[8%] top-0 h-full w-px bg-white/10 hidden xl:block" />
        <div className="absolute right-[8%] top-0 h-full w-px bg-white/10 hidden xl:block" />

        <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 xl:px-24 pt-40 pb-14 min-h-full flex flex-col justify-center">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Hero copy */}
            <div className="lg:col-span-7">
              <div
                key={`eyebrow-${active}`}
                className="hero-enter flex items-center gap-4 mb-8"
              >
                <span className="w-12 h-px bg-[#C5A46D]" />
                <span className="text-[#D2B47C] text-[10px] md:text-xs uppercase tracking-[0.35em]">
                  {currentSlide.eyebrow}
                </span>
              </div>

              <div key={`title-${active}`} className="hero-enter">
                <h1 className="font-serif text-[clamp(4rem,9vw,8.5rem)] leading-[0.91] tracking-[-0.055em]">
                  {currentSlide.title}
                  <br />
                  <span className="italic text-[#D2B47C] font-normal">
                    {currentSlide.highlight}
                  </span>
                </h1>
              </div>

              <p
                key={`description-${active}`}
                className="hero-enter-delayed max-w-xl text-white/65 text-sm md:text-base leading-8 mt-9"
              >
                {currentSlide.description}
              </p>

              <div className="hero-enter-delayed-2 flex flex-wrap gap-4 mt-10">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-10 bg-[#C5A46D] text-[#101E30] px-7 py-5 text-[10px] font-bold uppercase tracking-[0.17em] hover:bg-white transition-all duration-300"
                >
                  Explore Our Services
                  <FiArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-10 border border-white/35 px-7 py-5 text-[10px] uppercase tracking-[0.17em] hover:bg-white hover:text-[#101E30] transition-all duration-300"
                >
                  Let's Talk
                  <FiArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </Link>
              </div>
            </div>

            {/* Hero visual panel */}
            <div className="hidden lg:block lg:col-span-5">
              <div
                key={`visual-${active}`}
                className="hero-panel relative ml-auto max-w-[430px]"
              >
                <div className="relative aspect-[4/5] overflow-hidden border border-white/20">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.label}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101E30] via-transparent to-transparent" />

                  <div className="absolute top-6 left-6 right-6 flex justify-between items-center">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-white/80">
                      INTRO WORLD
                    </span>
                    <FiGlobe className="text-[#D2B47C] text-xl" />
                  </div>

                  <div className="absolute bottom-8 left-8 right-8">
                    <p className="text-[#D2B47C] text-[9px] tracking-[0.3em] uppercase mb-4">
                      {currentSlide.number} / 03
                    </p>
                    <h3 className="font-serif text-3xl leading-tight">
                      {currentSlide.label}
                    </h3>
                    <div className="h-px bg-white/30 mt-6" />
                    <p className="text-white/60 text-[10px] tracking-[0.2em] uppercase mt-4">
                      Creativity. Technology. Growth.
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-5 -left-5 w-28 h-28 border border-[#C5A46D]/70 -z-0" />
                <div className="absolute -top-5 -right-5 w-24 h-24 bg-[#C5A46D] -z-10" />
              </div>
            </div>
          </div>

          {/* Carousel footer */}
          <div className="mt-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex items-center gap-5">
              <span className="font-serif text-2xl text-[#D2B47C]">
                0{active + 1}
              </span>

              <div className="flex gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.number}
                    onClick={() => setActive(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`relative h-[3px] overflow-hidden transition-all duration-500 ${
                      active === index
                        ? "w-16 bg-white/30"
                        : "w-7 bg-white/25 hover:bg-white/60"
                    }`}
                  >
                    {active === index && !isPaused && (
                      <span
                        key={`progress-${active}`}
                        className="absolute inset-y-0 left-0 bg-[#C5A46D] hero-progress"
                      />
                    )}
                    {active === index && isPaused && (
                      <span className="absolute inset-0 bg-[#C5A46D]" />
                    )}
                  </button>
                ))}
              </div>

              <span className="font-serif text-white/35">03</span>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-7">
              <p className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-white/50">
                {currentSlide.label}
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={previousSlide}
                  aria-label="Previous slide"
                  className="w-11 h-11 border border-white/30 flex items-center justify-center hover:bg-[#C5A46D] hover:text-[#101E30] transition-all"
                >
                  <FiChevronLeft size={20} />
                </button>

                <button
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="w-11 h-11 border border-white/30 flex items-center justify-center hover:bg-[#C5A46D] hover:text-[#101E30] transition-all"
                >
                  <FiChevronRight size={20} />
                </button>

                <button
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? "Play carousel" : "Pause carousel"}
                  className="w-11 h-11 border border-white/30 flex items-center justify-center hover:text-[#D2B47C] transition-all"
                >
                  {isPaused ? <FiPlay size={16} /> : <FiPause size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute right-5 top-1/2 -translate-y-1/2 hidden 2xl:block">
          <span className="text-white/35 text-[9px] tracking-[0.4em] [writing-mode:vertical-rl] uppercase">
            INTRO WORLD — DIGITAL POSSIBILITIES
          </span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-28 md:py-36 px-6 md:px-12 xl:px-24">
        <div className="max-w-[1450px] mx-auto grid lg:grid-cols-12 gap-14 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="text-[#A88753] text-[10px] uppercase tracking-[0.35em] mb-7">
              Who We Are
            </p>

            <h2 className="font-serif text-5xl md:text-6xl xl:text-7xl leading-[1.05] tracking-tight">
              We see the
              <br />
              <span className="italic text-[#A88753]">possibilities</span>
              <br />
              behind every idea.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pt-12">
            <p className="text-[#14243A]/65 text-lg leading-9 max-w-2xl">
              IntroWorld is a digital solutions company helping businesses
              establish, strengthen and expand their presence in an increasingly
              connected world.
            </p>

            <p className="text-[#14243A]/55 text-sm leading-8 max-w-2xl mt-6">
              We bring together creative thinking, modern technology and
              strategic digital solutions to help businesses communicate better,
              reach more people and unlock new opportunities.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-8 mt-10 pb-3 border-b border-[#C5A46D] text-[10px] font-bold uppercase tracking-[0.2em] group"
            >
              More About IntroWorld
              <FiArrowUpRight className="text-[#A88753] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#101E30] text-white py-28 md:py-36 px-6 md:px-12 xl:px-24">
        <div className="max-w-[1450px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <p className="text-[#D2B47C] text-[10px] uppercase tracking-[0.35em] mb-6">
                What We Do
              </p>
              <h2 className="font-serif text-5xl md:text-7xl leading-none">
                Solutions for
                <br />
                <span className="italic text-[#D2B47C]">a digital world.</span>
              </h2>
            </div>

            <p className="text-white/50 text-sm leading-7 max-w-sm">
              From your first digital idea to your next stage of growth, we
              provide solutions that help your business move forward.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 border-t border-white/15">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  to="/services"
                  key={service.number}
                  className="group relative min-h-[330px] p-8 md:p-10 border-b border-white/15 xl:border-r xl:[&:nth-child(3n)]:border-r-0 hover:bg-white/[0.04] transition-colors duration-500"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[#D2B47C] text-xs tracking-widest">
                      {service.number}
                    </span>
                    <Icon className="text-[#D2B47C] text-2xl" />
                  </div>

                  <h3 className="font-serif text-3xl mt-12 mb-5 group-hover:text-[#D2B47C] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-white/50 text-sm leading-7 max-w-sm">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-7">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] uppercase tracking-wider border border-white/15 px-3 py-2 text-white/45"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <FiArrowUpRight className="absolute bottom-9 right-9 text-[#D2B47C] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </Link>
              );
            })}
          </div>

          <div className="mt-12 flex justify-between items-center">
            <p className="text-white/35 text-[10px] uppercase tracking-[0.2em]">
              Thoughtful solutions. Meaningful results.
            </p>
            <Link
              to="/services"
              className="text-[#D2B47C] text-[10px] uppercase tracking-[0.2em] flex items-center gap-3 hover:text-white transition-colors"
            >
              View All Services <FiArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY INTRO WORLD */}
      <section className="py-28 md:py-36 px-6 md:px-12 xl:px-24">
        <div className="max-w-[1450px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[5/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"
                alt="Creative team collaborating"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>

            <div className="absolute -bottom-8 -right-5 md:-right-8 bg-[#C5A46D] text-[#101E30] p-7 md:p-10 max-w-[230px]">
              <FiMove size={26} />
              <p className="font-serif text-2xl mt-7 leading-snug">
                Ideas into
                <br />
                possibilities.
              </p>
            </div>
          </div>

          <div className="lg:pl-10">
            <p className="text-[#A88753] text-[10px] uppercase tracking-[0.35em] mb-7">
              The IntroWorld Difference
            </p>

            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05]">
              More than
              <br />
              just digital.
              <br />
              <span className="italic text-[#A88753]">It's purposeful.</span>
            </h2>

            <p className="text-[#14243A]/60 text-sm leading-8 mt-8 max-w-xl">
              Technology should do more than look impressive. It should solve
              problems, create opportunities and make business better. That's
              the thinking behind everything we do.
            </p>

            <div className="space-y-6 mt-10">
              {[
                "Business-focused digital thinking",
                "Creative and technology-led solutions",
                "A commitment to quality and detail",
                "Solutions designed around your goals",
              ].map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <span className="w-7 h-7 rounded-full border border-[#C5A46D] flex items-center justify-center text-[#A88753]">
                    <FiCheck size={14} />
                  </span>
                  <span className="text-sm text-[#14243A]/75">{item}</span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-8 mt-12 text-[10px] uppercase tracking-[0.2em] font-bold border-b border-[#C5A46D] pb-3 group"
            >
              Discover Our Approach
              <FiArrowUpRight className="text-[#A88753] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#EEECE6] py-28 md:py-32 px-6 md:px-12 xl:px-24">
        <div className="max-w-[1450px] mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-[#A88753] text-[10px] uppercase tracking-[0.35em] mb-6">
              How We Work
            </p>
            <h2 className="font-serif text-5xl md:text-7xl leading-none">
              From first idea
              <br />
              <span className="italic text-[#A88753]">to real impact.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-4 border-t border-[#14243A]/20">
            {process.map((step) => (
              <div
                key={step.number}
                className="py-10 pr-8 border-b xl:border-b-0 xl:border-r border-[#14243A]/20 xl:[&:last-child]:border-r-0"
              >
                <span className="font-serif text-4xl text-[#A88753]">
                  {step.number}
                </span>

                <h3 className="font-serif text-3xl mt-10 mb-5">{step.title}</h3>

                <p className="text-sm text-[#14243A]/60 leading-7 max-w-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-28 md:py-36 px-6 md:px-12 xl:px-24">
        <div className="max-w-[1450px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <p className="text-[#A88753] text-[10px] uppercase tracking-[0.35em] mb-6">
                Selected Work
              </p>
              <h2 className="font-serif text-5xl md:text-7xl leading-none">
                Ideas made
                <br />
                <span className="italic text-[#A88753]">visible.</span>
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-5 text-[10px] uppercase tracking-[0.2em] border-b border-[#C5A46D] pb-3 group"
            >
              Explore Our Projects
              <FiArrowUpRight className="text-[#A88753] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
            {projects.map((project) => (
              <Link to="/projects" key={project.number} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E5E2DA]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101E30]/70 via-transparent to-transparent opacity-70" />

                  <span className="absolute top-6 left-6 text-white text-[10px] tracking-[0.2em]">
                    {project.number}
                  </span>

                  <span className="absolute bottom-7 right-7 w-12 h-12 bg-[#C5A46D] text-[#101E30] flex items-center justify-center group-hover:bg-white transition-colors">
                    <FiArrowUpRight size={20} />
                  </span>
                </div>

                <p className="text-[#A88753] text-[9px] uppercase tracking-[0.25em] mt-7">
                  {project.category}
                </p>

                <h3 className="font-serif text-2xl mt-3 leading-snug group-hover:text-[#A88753] transition-colors">
                  {project.title}
                </h3>
              </Link>
            ))}
          </div>

          <p className="text-xs text-[#14243A]/40 mt-8">
            Project visuals are illustrative placeholders. Replace them with
            actual IntroWorld client work before publishing.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative bg-[#101E30] text-white py-28 md:py-36 px-6 md:px-12 xl:px-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07] hero-grid" />
        <div className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-20 -top-20 w-[380px] h-[380px] rounded-full border border-white/10" />

        <div className="relative z-10 max-w-[1450px] mx-auto">
          <p className="text-[#D2B47C] text-[10px] uppercase tracking-[0.35em] mb-8">
            Let's Create Something Meaningful
          </p>

          <h2 className="font-serif text-5xl sm:text-6xl md:text-8xl leading-[0.98] max-w-5xl">
            Your next big idea
            <br />
            deserves a
            <span className="italic text-[#D2B47C]"> digital future.</span>
          </h2>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mt-12">
            <p className="text-white/55 text-sm leading-8 max-w-md">
              Have a project in mind? Let's discuss how technology, creativity
              and the right digital strategy can help your business move
              forward.
            </p>

            <Link
              to="/contact"
              className="group inline-flex items-center justify-between gap-16 bg-[#C5A46D] text-[#101E30] px-8 py-6 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white transition-colors"
            >
              Start a Project
              <FiArrowUpRight
                size={20}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
