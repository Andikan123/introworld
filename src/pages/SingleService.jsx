import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { FiArrowUpRight, FiCheck, FiChevronRight } from "react-icons/fi";
import { services } from "../data/services";

const SingleService = () => {
  const { id } = useParams();

  const service = services.find((item) => item.id === id);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = service.icon;

  const relatedServices = services
    .filter((item) => item.id !== service.id)
    .slice(0, 3);

  return (
    <div className="bg-[#F7F6F2] text-[#14243A]">
      {/* HERO */}
      <section className="px-6 md:px-12 lg:px-20 pt-32 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-10">
            <Link to="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <FiChevronRight />
            <Link to="/services" className="hover:text-[#C5A46D]">
              Services
            </Link>
            <FiChevronRight />
            <span className="text-[#14243A]">{service.title}</span>
          </div>

          <div className="max-w-4xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[#B18D55] font-semibold">
              {service.number} / What We Do
            </span>

            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.05] mt-6 mb-8">
              {service.title}
              <span className="text-[#C5A46D]">.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-500 leading-relaxed max-w-2xl">
              {service.subtitle}
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-4 mt-10 bg-[#14243A] text-white px-7 py-4 text-sm hover:bg-[#C5A46D] transition duration-300"
            >
              Discuss a project
              <FiArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURE IMAGE */}
      <section className="px-6 md:px-12 lg:px-20 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-[350px] md:h-[550px] overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-[#101E30]/20" />

            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 text-white">
              <Icon size={34} strokeWidth={1.2} />
              <p className="mt-4 text-sm uppercase tracking-[0.25em]">
                IntroWorld / Digital Solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="px-6 md:px-12 lg:px-20 pb-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-24">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#B18D55]">
              The Service
            </span>

            <h2 className="font-serif text-4xl md:text-5xl mt-5 leading-tight">
              Turning ideas into meaningful digital experiences.
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-gray-500 text-lg leading-relaxed">
              {service.description}
            </p>

            <div className="mt-8 border-t border-gray-300 pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B18D55] mb-5">
                What you can expect
              </p>

              <div className="space-y-4">
                {service.benefits.slice(0, 3).map((benefit, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <FiCheck className="text-[#B18D55]" size={18} />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="bg-[#EEECE6] px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#B18D55]">
                Explore More
              </span>
              <h2 className="font-serif text-4xl md:text-5xl mt-4">
                Related services.
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm border-b border-[#C5A46D] pb-2 hover:text-[#B18D55] transition"
            >
              View all services <FiArrowUpRight />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {relatedServices.map((item) => (
              <Link
                to={`/services/${item.id}`}
                key={item.id}
                className="group bg-[#F7F6F2] p-8 min-h-[220px] flex flex-col justify-between hover:bg-[#14243A] hover:text-white transition duration-500"
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs tracking-widest text-[#B18D55]">
                    {item.number}
                  </span>
                  <FiArrowUpRight className="text-xl group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
                </div>

                <div>
                  <h3 className="font-serif text-2xl mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-500 group-hover:text-gray-300">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#14243A] text-white px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A46D]">
              Let's Work Together
            </span>

            <h2 className="font-serif text-4xl md:text-6xl mt-5 max-w-2xl leading-tight">
              Have a project in mind?
              <span className="text-[#C5A46D]"> Let's talk.</span>
            </h2>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-4 border border-[#C5A46D] px-8 py-5 hover:bg-[#C5A46D] hover:text-[#14243A] transition duration-300 whitespace-nowrap"
          >
            Start a conversation
            <FiArrowUpRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SingleService;
