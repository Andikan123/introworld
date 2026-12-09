import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

const projects = [
  {
    id: "nordic-living",
    name: "Nordic Living",
    category: "Web Design",
    year: "2026",
    description:
      "A refined digital storefront for a contemporary lifestyle brand.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1400",
    size: "large",
  },
  {
    id: "form-studio",
    name: "Form Studio",
    category: "Branding",
    year: "2026",
    description: "A visual identity built around simplicity and expression.",
    image:
      "https://images.unsplash.com/photo-1605106702734-205df224ecce?q=85&w=1000",
    size: "small",
  },
  {
    id: "urban-space",
    name: "Urban Space",
    category: "Web Design",
    year: "2025",
    description: "A modern online presence for an architecture studio.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1200",
    size: "small",
  },
  {
    id: "the-modern-table",
    name: "The Modern Table",
    category: "Digital Marketing",
    year: "2025",
    description:
      "A digital campaign designed to bring a food brand closer to its audience.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=85&w=1400",
    size: "large",
  },
  {
    id: "atelier",
    name: "Atelier",
    category: "Branding",
    year: "2025",
    description: "A considered identity for a creative fashion label.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=85&w=1000",
    size: "small",
  },
  {
    id: "digital-horizon",
    name: "Digital Horizon",
    category: "Technology",
    year: "2025",
    description: "A technology-led experience built for a growing business.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=85&w=1400",
    size: "large",
  },
];

const categories = [
  "All",
  "Web Design",
  "Branding",
  "Digital Marketing",
  "Technology",
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="bg-[#111820] text-white min-h-screen">
      {/* HERO */}
      <section className="px-6 md:px-12 lg:px-20 pt-36 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <span className="w-10 h-[1px] bg-[#C5A46D]" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#C5A46D]">
              Selected Work / 2025—2026
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9">
              <h1 className="font-serif text-6xl md:text-8xl lg:text-[110px] leading-[0.95] tracking-tight">
                Ideas made
                <br />
                <span className="text-[#C5A46D] italic">visible.</span>
              </h1>
            </div>

            <div className="lg:col-span-3 pb-3">
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                A selection of digital experiences, creative work and ideas
                brought to life through design and technology.
              </p>
            </div>
          </div>

          <div className="mt-20 border-t border-white/15 pt-5 flex justify-between text-xs uppercase tracking-[0.2em] text-gray-500">
            <span>Portfolio</span>
            <span>
              {filteredProjects.length.toString().padStart(2, "0")} Projects
            </span>
          </div>
        </div>
      </section>

      {/* FILTERS */}
      <section className="px-6 md:px-12 lg:px-20 pb-12">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-3 text-xs tracking-wide border transition duration-300 ${
                activeCategory === category
                  ? "bg-[#C5A46D] border-[#C5A46D] text-[#111820]"
                  : "border-white/20 text-gray-400 hover:border-[#C5A46D] hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* PROJECT GRID */}
      <section className="px-6 md:px-12 lg:px-20 pb-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-x-8 gap-y-16">
          {filteredProjects.map((project, index) => (
            <Link
              to={`/projects/${project.id}`}
              key={project.id}
              className={`group block ${index % 2 === 1 ? "md:mt-28" : ""}`}
            >
              <div className="relative overflow-hidden bg-[#202A33] aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500" />

                <div className="absolute bottom-5 right-5 w-12 h-12 rounded-full bg-[#C5A46D] text-[#111820] flex items-center justify-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300">
                  <FiArrowUpRight size={22} />
                </div>
              </div>

              <div className="flex items-start justify-between gap-5 pt-6">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A46D]">
                    {project.category}
                  </span>

                  <h2 className="font-serif text-3xl md:text-4xl mt-3 group-hover:text-[#C5A46D] transition">
                    {project.name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-3 max-w-md leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <span className="text-xs text-gray-600 pt-1">
                  {project.year}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="text-center text-gray-400 py-20">
            No projects found in this category.
          </p>
        )}
      </section>

      {/* BOTTOM STATEMENT */}
      <section className="border-t border-white/10 px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
          <h2 className="font-serif text-4xl md:text-6xl max-w-2xl leading-tight">
            Every great project starts with a
            <span className="text-[#C5A46D] italic"> conversation.</span>
          </h2>

          <Link
            to="/contact"
            className="flex items-center gap-4 text-sm border-b border-[#C5A46D] pb-3 w-fit hover:text-[#C5A46D] transition"
          >
            Start a project <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Projects;
