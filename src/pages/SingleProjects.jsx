import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

const projectData = [
  {
    id: "nordic-living",
    name: "Nordic Living",
    category: "Web Design",
    year: "2026",
    description:
      "A refined digital storefront for a contemporary lifestyle brand.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1800",
    overview:
      "Creating a digital experience that reflects the character of a modern lifestyle brand. The direction focuses on clarity, atmosphere and a seamless browsing experience.",
    services: ["Website Design", "Development", "User Experience"],
    challenge:
      "The goal was to create an online presence that feels as considered and distinctive as the brand itself.",
    outcome:
      "A clean visual direction and a considered digital experience designed to make the brand easier to discover.",
  },
  {
    id: "form-studio",
    name: "Form Studio",
    category: "Branding",
    year: "2026",
    description: "A visual identity built around simplicity and expression.",
    image:
      "https://images.unsplash.com/photo-1605106702734-205df224ecce?q=85&w=1800",
    overview:
      "A branding concept built to give a creative studio a clear and memorable visual identity.",
    services: ["Brand Strategy", "Visual Identity", "Creative Direction"],
    challenge:
      "Establishing a distinctive visual language without making the identity unnecessarily complicated.",
    outcome:
      "A cohesive identity concept with a simple, recognisable visual direction.",
  },
  {
    id: "urban-space",
    name: "Urban Space",
    category: "Web Design",
    year: "2025",
    description: "A modern online presence for an architecture studio.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1800",
    overview:
      "A visual-first website concept for an architecture practice, giving its work the space and attention it deserves.",
    services: ["Website Design", "Development", "Art Direction"],
    challenge:
      "Presenting visual work in a way that feels organised, immersive and easy to explore.",
    outcome:
      "A minimal portfolio direction that places the work at the centre of the experience.",
  },
  {
    id: "the-modern-table",
    name: "The Modern Table",
    category: "Digital Marketing",
    year: "2025",
    description:
      "A digital campaign designed to bring a food brand closer to its audience.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=85&w=1800",
    overview:
      "A campaign concept designed to communicate a food brand's personality through digital storytelling.",
    services: ["Campaign Concept", "Content Direction", "Digital Marketing"],
    challenge:
      "Creating a consistent digital message that captures attention and communicates the brand clearly.",
    outcome:
      "A campaign direction centred on visual storytelling and a consistent brand voice.",
  },
  {
    id: "atelier",
    name: "Atelier",
    category: "Branding",
    year: "2025",
    description: "A considered identity for a creative fashion label.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=85&w=1800",
    overview:
      "A fashion identity concept built around a confident visual language and a refined aesthetic.",
    services: ["Brand Identity", "Creative Direction", "Visual Design"],
    challenge:
      "Developing an identity that communicates the label's character while remaining flexible across platforms.",
    outcome:
      "A unified creative direction with a recognisable and adaptable visual style.",
  },
  {
    id: "digital-horizon",
    name: "Digital Horizon",
    category: "Technology",
    year: "2025",
    description: "A technology-led experience built for a growing business.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=85&w=1800",
    overview:
      "A digital experience concept focused on presenting a growing business and its technology capabilities.",
    services: ["Technology Strategy", "Digital Experience", "Development"],
    challenge:
      "Making a range of technology solutions easier to understand and navigate.",
    outcome:
      "A clear digital direction designed around usability and communication.",
  },
];

const SingleProjects = () => {
  const { id } = useParams();

  const project = projectData.find((item) => item.id === id);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const currentIndex = projectData.findIndex((item) => item.id === id);
  const nextProject = projectData[(currentIndex + 1) % projectData.length];

  return (
    <div className="bg-[#111820] text-white min-h-screen">
      {/* PROJECT HEADER */}
      <section className="px-6 md:px-12 lg:px-20 pt-36 pb-14">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/projects"
            className="inline-flex items-center gap-3 text-sm text-gray-400 hover:text-[#C5A46D] transition mb-16"
          >
            <FiArrowLeft />
            Back to selected work
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A46D]">
                {project.category} / {project.year}
              </span>

              <h1 className="font-serif text-6xl md:text-8xl mt-6 leading-none">
                {project.name}
                <span className="text-[#C5A46D]">.</span>
              </h1>
            </div>

            <p className="text-gray-400 max-w-sm leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* COVER IMAGE */}
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto h-[350px] md:h-[600px] overflow-hidden">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* PROJECT INTRO */}
      <section className="px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A46D]">
              Project Overview
            </span>
            <h2 className="font-serif text-4xl mt-5 leading-tight">
              Thoughtful work.
              <br />
              Meaningful impact.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-gray-300 text-lg leading-relaxed">
              {project.overview}
            </p>

            <div className="mt-12">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#C5A46D] mb-5">
                Our Contribution
              </h3>

              <div className="flex flex-wrap gap-3">
                {project.services.map((service) => (
                  <span
                    key={service}
                    className="border border-white/15 px-4 py-3 text-sm text-gray-300"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 border-l border-white/15 pl-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D] mb-3">
              Project
            </p>
            <p className="text-sm text-gray-300">{project.name}</p>

            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D] mt-8 mb-3">
              Year
            </p>
            <p className="text-sm text-gray-300">{project.year}</p>

            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D] mt-8 mb-3">
              Category
            </p>
            <p className="text-sm text-gray-300">{project.category}</p>
          </div>
        </div>
      </section>

      {/* CHALLENGE AND OUTCOME */}
      <section className="bg-[#1A242E] px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A46D]">
              01 / The Challenge
            </span>
            <p className="font-serif text-3xl md:text-4xl mt-6 leading-snug">
              {project.challenge}
            </p>
          </div>

          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A46D]">
              02 / The Direction
            </span>
            <p className="font-serif text-3xl md:text-4xl mt-6 leading-snug">
              {project.outcome}
            </p>
          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="px-6 md:px-12 lg:px-20 py-28">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C5A46D]">
            Continue Exploring
          </span>

          <Link
            to={`/projects/${nextProject.id}`}
            className="group flex flex-col md:flex-row md:items-center justify-between gap-8 mt-8"
          >
            <div>
              <p className="text-sm text-gray-500 mb-3">Next Project</p>
              <h2 className="font-serif text-5xl md:text-7xl group-hover:text-[#C5A46D] transition">
                {nextProject.name}
              </h2>
            </div>

            <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-[#C5A46D] group-hover:text-[#111820] group-hover:border-[#C5A46D] transition">
              <FiArrowUpRight size={28} />
            </div>
          </Link>

          <Link
            to="/projects"
            className="inline-block text-sm text-gray-400 mt-16 border-b border-white/20 pb-2 hover:text-[#C5A46D] transition"
          >
            View all projects
          </Link>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[#C5A46D] text-[#111820] px-6 md:px-12 lg:px-20 py-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <h2 className="font-serif text-4xl md:text-6xl max-w-2xl">
            Have something in mind?
          </h2>

          <Link
            to="/contact"
            className="inline-flex items-center gap-4 border border-[#111820] px-7 py-4 hover:bg-[#111820] hover:text-white transition"
          >
            Let's talk <FiArrowUpRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SingleProjects;
