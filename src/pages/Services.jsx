import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { services } from "../data/services";

const Services = () => {
  return (
    <main className="bg-[#F7F6F2] text-[#14243A] overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[480px] bg-[#101E30] text-white flex items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=90"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101E30] via-[#101E30]/85 to-[#101E30]/40" />

        <div className="relative z-10 max-w-[1500px] w-full mx-auto px-6 md:px-12 xl:px-24 pt-40 pb-16">
          <div className="flex items-center gap-4 mb-7">
            <span className="w-12 h-px bg-[#C5A46D]" />

            <p className="text-[#D2B47C] text-[10px] uppercase tracking-[0.35em]">
              What We Do
            </p>
          </div>

          <h1 className="font-serif text-[clamp(3.5rem,8vw,7rem)] leading-[0.95] max-w-5xl">
            Digital solutions.
            <br />
            <span className="italic text-[#D2B47C]">
              Endless possibilities.
            </span>
          </h1>

          <p className="text-white/60 text-sm md:text-base leading-7 max-w-xl mt-8">
            From websites and branding to digital marketing and technology, we
            help businesses transform ideas into meaningful digital experiences
            and opportunities.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#101E30] text-white pb-24 md:pb-32 px-6 md:px-12 xl:px-24">
        <div className="max-w-[1450px] mx-auto">
          {/* SECTION INTRO */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <span className="w-10 h-px bg-[#D2B47C]" />

                <p className="text-[#D2B47C] text-[10px] uppercase tracking-[0.35em]">
                  Our Services
                </p>
              </div>

              <h2 className="font-serif text-3xl md:text-5xl">
                Six divisions.{" "}
                <span className="italic text-[#D2B47C]">
                  One digital partner.
                </span>
              </h2>
            </div>

            <p className="text-white/45 text-sm leading-7 max-w-md">
              Explore our range of creative, technological and digital solutions
              designed to help your brand grow and connect with the world.
            </p>
          </div>

          {/* SERVICE CARDS */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  to={`/services/${service.id}`}
                  key={service.id}
                  className="group relative min-h-[440px] overflow-hidden flex flex-col justify-between p-8 md:p-10 bg-[#192D45]"
                >
                  {/* BACKGROUND IMAGE */}
                  <img
                    src={service.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* DARK OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101E30] via-[#101E30]/80 to-[#101E30]/35 transition-opacity duration-500 group-hover:opacity-90" />

                  {/* GOLD HOVER OVERLAY */}
                  <div className="absolute inset-0 bg-[#C5A46D]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* CARD NUMBER AND ICON */}
                  <div className="relative z-10 flex justify-between items-center">
                    <span className="text-[#D2B47C] text-xs tracking-widest">
                      {service.number}
                    </span>

                    <div className="w-12 h-12 border border-white/30 flex items-center justify-center">
                      <Icon className="text-[#D2B47C] text-2xl" />
                    </div>
                  </div>

                  {/* CARD CONTENT */}
                  <div className="relative z-10 mt-20">
                    <p className="text-[#D2B47C] text-[9px] uppercase tracking-[0.25em] mb-3">
                      {service.category}
                    </p>

                    <h3 className="font-serif text-3xl md:text-4xl leading-tight group-hover:text-[#D2B47C] transition-colors duration-300">
                      {service.title}
                    </h3>

                    <p className="text-white/65 text-sm leading-7 mt-4 max-w-sm">
                      {service.subtitle}
                    </p>

                    {/* SERVICE PREVIEW TAGS */}
                    {/* SERVICE PREVIEW TAGS */}
                    <div className="flex flex-wrap gap-2 mt-5">
                      {(service.deliverables || []).slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="text-[9px] text-white/65 border border-white/20 px-2 py-1"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* EXPLORE SERVICE */}
                    <div className="mt-8 flex items-center justify-between border-t border-white/25 pt-6">
                      <span className="text-[9px] uppercase tracking-[0.25em] text-white/70">
                        Explore Service
                      </span>

                      <span className="w-11 h-11 border border-white/40 flex items-center justify-center group-hover:bg-[#C5A46D] group-hover:text-[#101E30] group-hover:border-[#C5A46D] transition-all duration-300">
                        <FiArrowUpRight size={19} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#EEECE6] py-20 md:py-28 px-6 md:px-12 xl:px-24">
        <div className="max-w-[1450px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <p className="text-[#A88753] text-[10px] uppercase tracking-[0.35em] mb-6">
              Have a Project in Mind?
            </p>

            <h2 className="font-serif text-5xl md:text-7xl leading-none">
              Let's make
              <br />
              <span className="italic text-[#A88753]">it happen.</span>
            </h2>

            <p className="text-[#14243A]/60 text-sm leading-7 max-w-md mt-7">
              Whether you're building a new brand or taking an existing business
              further, we're ready to explore what's possible.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex items-center justify-between gap-14 bg-[#101E30] text-white px-8 py-6 text-[10px] uppercase tracking-[0.2em] hover:bg-[#C5A46D] hover:text-[#101E30] transition-colors"
          >
            Start a Conversation
            <FiArrowUpRight
              size={20}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Services;
