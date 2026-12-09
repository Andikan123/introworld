import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiInstagram,
  FiLinkedin,
  FiArrowRight,
} from "react-icons/fi";

const team = [
  {
    name: "Alex Morgan",
    role: "Founder & Creative Director",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=85&w=900",
    number: "01",
  },
  {
    name: "Sophia Bennett",
    role: "Digital Strategist",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=85&w=900",
    number: "02",
  },
  {
    name: "Daniel Carter",
    role: "Lead Developer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=85&w=900",
    number: "03",
  },
  {
    name: "Olivia James",
    role: "Brand & Visual Designer",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=85&w=900",
    number: "04",
  },
];

const Team = () => {
  return (
    <div className="bg-[#F7F6F2] text-[#14243A] overflow-hidden">
      {/* HERO */}
      <section className="px-6 md:px-12 lg:px-20 pt-36 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <span className="w-10 h-px bg-[#C5A46D]" />
            <span className="uppercase tracking-[0.3em] text-xs text-[#A88755]">
              The People Behind IntroWorld
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-6xl md:text-8xl lg:text-[105px] leading-[0.95] tracking-tight">
                Good work.
                <br />
                <span className="italic text-[#B99A69]">Great people.</span>
              </h1>
            </div>

            <div className="lg:col-span-4 pb-3">
              <p className="text-gray-500 leading-relaxed text-base max-w-sm">
                Behind every idea is a person. Meet the people bringing
                creativity, strategy and technology together at IntroWorld.
              </p>
            </div>
          </div>

          <div className="mt-20 flex justify-between border-t border-[#14243A]/15 pt-5">
            <span className="uppercase tracking-[0.2em] text-[10px] text-gray-500">
              Meet the team
            </span>
            <span className="uppercase tracking-[0.2em] text-[10px] text-gray-500">
              01 — 04
            </span>
          </div>
        </div>
      </section>

      {/* TEAM PORTRAITS */}
      <section className="px-6 md:px-12 lg:px-20 pb-32">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
          {team.map((person, index) => (
            <div
              key={person.number}
              className={`group ${index % 2 === 1 ? "lg:mt-20" : ""}`}
            >
              <div className="relative overflow-hidden bg-[#E8E5DE] aspect-[3/4]">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />

                <div className="absolute inset-0 bg-[#14243A]/0 group-hover:bg-[#14243A]/10 transition duration-500" />

                <span className="absolute top-5 left-5 text-xs tracking-widest text-white">
                  {person.number}
                </span>

                <div className="absolute bottom-5 right-5 flex gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300">
                  <a
                    href="#"
                    aria-label={`${person.name} LinkedIn`}
                    className="w-10 h-10 rounded-full bg-white text-[#14243A] flex items-center justify-center hover:bg-[#C5A46D] transition"
                  >
                    <FiLinkedin />
                  </a>
                  <a
                    href="#"
                    aria-label={`${person.name} Instagram`}
                    className="w-10 h-10 rounded-full bg-white text-[#14243A] flex items-center justify-center hover:bg-[#C5A46D] transition"
                  >
                    <FiInstagram />
                  </a>
                </div>
              </div>

              <div className="pt-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-serif text-2xl md:text-3xl">
                    {person.name}
                  </h2>
                  <FiArrowUpRight className="text-[#B99A69] shrink-0" />
                </div>

                <p className="text-xs uppercase tracking-[0.16em] text-gray-500 mt-3">
                  {person.role}
                </p>

                <div className="h-px bg-[#14243A]/15 mt-5 group-hover:bg-[#C5A46D] transition" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CULTURE SECTION */}
      <section className="bg-[#EAE8E1]">
        <div className="grid lg:grid-cols-2 min-h-[550px]">
          <div className="px-6 md:px-12 lg:px-20 py-20 lg:py-28 flex flex-col justify-center">
            <span className="uppercase tracking-[0.3em] text-xs text-[#A88755]">
              Our Philosophy
            </span>

            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] mt-7 max-w-xl">
              Different minds.
              <br />
              <span className="italic text-[#B99A69]">One direction.</span>
            </h2>

            <p className="text-gray-500 leading-relaxed max-w-md mt-8">
              We believe meaningful digital work happens when creative thinking
              meets technical understanding. Our approach brings different
              perspectives together to solve real business challenges.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-4 text-sm mt-10 border-b border-[#C5A46D] pb-3 w-fit hover:text-[#A88755] transition"
            >
              Discover IntroWorld
              <FiArrowRight />
            </Link>
          </div>

          <div className="relative min-h-[400px] lg:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=85&w=1600"
              alt="Creative professionals collaborating around a table"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#14243A]/10" />
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="px-6 md:px-12 lg:px-20 py-28">
        <div className="max-w-7xl mx-auto text-center">
          <span className="uppercase tracking-[0.3em] text-xs text-[#A88755]">
            Be Part of the Journey
          </span>

          <h2 className="font-serif text-5xl md:text-7xl leading-tight max-w-4xl mx-auto mt-7">
            Great things happen when the right people
            <span className="italic text-[#B99A69]"> come together.</span>
          </h2>

          <p className="text-gray-500 mt-7 max-w-lg mx-auto leading-relaxed">
            Interested in working with us or becoming part of the team? We'd
            love to hear from you.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-4 bg-[#14243A] text-white px-8 py-4 text-sm hover:bg-[#C5A46D] transition"
            >
              Work with us <FiArrowUpRight />
            </Link>

            <Link
              to="/careers"
              className="inline-flex items-center justify-center gap-4 border border-[#14243A]/20 px-8 py-4 text-sm hover:border-[#C5A46D] transition"
            >
              Explore careers <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
