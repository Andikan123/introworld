import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheck,
  FiGlobe,
  FiMonitor,
  FiShare2,
  FiLayers,
  FiCamera,
  FiTrendingUp,
  FiInfo,
} from "react-icons/fi";

const websitePrices = [
  { name: "Landing Page", naira: "₦200,000", usd: "$350" },
  { name: "Personal Website", naira: "₦250,000", usd: "$350" },
  { name: "Business Website", naira: "₦350,000", usd: "$500" },
  { name: "Professional Website", naira: "₦550,000", usd: "$800" },
  { name: "Corporate Website", naira: "₦850,000", usd: "$1,500" },
  { name: "E-commerce Website", naira: "₦800,000+", usd: "$1,800+" },
  { name: "Custom Web Application", naira: "₦1,500,000+", usd: "$3,000+" },
];

const socialPrices = [
  {
    name: "Starter",
    naira: "₦120,000",
    usd: "$250",
    description:
      "Essential social media support for businesses getting started.",
  },
  {
    name: "Growth",
    naira: "₦220,000",
    usd: "$450",
    description: "Consistent content and engagement for growing brands.",
  },
  {
    name: "Premium",
    naira: "₦400,000",
    usd: "$900",
    description: "A more comprehensive social media management experience.",
  },
];

const additionalServices = [
  { name: "Logo Design", price: "₦40,000", icon: FiLayers },
  { name: "Complete Brand Identity", price: "₦120,000", icon: FiGlobe },
  { name: "Promotional Flyer Design", price: "₦10,000", icon: FiMonitor },
  { name: "Business Card Design", price: "₦15,000", icon: FiLayers },
  { name: "Short Promotional Video Edit", price: "₦20,000", icon: FiCamera },
  { name: "Product Photography Session", price: "₦50,000", icon: FiCamera },
  {
    name: "Meta Advertising Management",
    price: "₦75,000/month",
    icon: FiTrendingUp,
  },
  { name: "SEO Management", price: "₦75,000/month", icon: FiGlobe },
];

const signaturePackages = [
  {
    name: "Business Launch",
    label: "Start Strong",
    price: "₦450,000",
    billing: "One-time payment",
    description:
      "Everything you need to establish your business online and create a professional first impression.",
    features: [
      "Website of up to five pages",
      "Basic brand styling",
      "Social media profile setup",
      "WhatsApp integration",
      "Launch content",
    ],
    note: "Ongoing social media management is excluded.",
    featured: false,
  },
  {
    name: "Business Growth",
    label: "Grow Your Presence",
    price: "₦550,000",
    billing: "Website project",
    monthly: "+ ₦180,000/month",
    description:
      "A professional website combined with ongoing social media management to help your business grow.",
    features: [
      "Professional website",
      "Social media management",
      "Up to three social platforms",
      "Content planning",
      "Monthly performance reporting",
    ],
    note: "Website project fee is separate from the monthly retainer.",
    featured: true,
  },
  {
    name: "Complete Brand Presence",
    label: "The Full Experience",
    price: "₦1,200,000",
    billing: "Website and branding project",
    monthly: "+ ₦300,000/month",
    description:
      "A comprehensive digital presence combining premium web design, branding, content and marketing strategy.",
    features: [
      "Premium website",
      "Initial brand identity",
      "Social media management",
      "Agreed short-form content",
      "Marketing strategy",
    ],
    note: "Project fee is separate from the monthly retainer.",
    featured: false,
  },
];

const Projects = () => {
  return (
    <main className="bg-[#F7F6F2] text-[#14243A] overflow-hidden">
      {/* HERO */}
      <section className="relative bg-[#101E30] text-white px-6 md:px-12 lg:px-20 pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-40 -right-20 w-[500px] h-[500px] rounded-full border border-[#C5A46D]/40" />
          <div className="absolute -top-20 -right-0 w-[350px] h-[350px] rounded-full border border-[#C5A46D]/30" />
          <div className="absolute top-20 right-20 w-[200px] h-[200px] rounded-full border border-[#C5A46D]/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <span className="w-10 h-px bg-[#C5A46D]" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#C5A46D]">
              Investment / Pricing
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-6xl md:text-8xl lg:text-[105px] leading-[0.95] tracking-tight">
                Clarity in
                <br />
                <span className="text-[#C5A46D] italic">every investment.</span>
              </h1>
            </div>

            <div className="lg:col-span-4 pb-3">
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                Quality digital solutions should be accessible and
                straightforward. Explore our starting prices and find the right
                solution for your business.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 mt-8 text-[#D2B47C] text-xs uppercase tracking-[0.2em] border-b border-[#C5A46D] pb-3 hover:text-white transition"
              >
                Request a Quote
                <FiArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="mt-20 border-t border-white/15 pt-5 flex flex-wrap justify-between gap-4 text-xs uppercase tracking-[0.2em] text-gray-500">
            <span>Transparent Pricing</span>
            <span>NGN / USD</span>
            <span>Introductory Rates</span>
          </div>
        </div>
      </section>

      {/* PRICING NOTICE */}
      <section className="px-6 md:px-12 lg:px-20 py-8 bg-[#EEECE6]">
        <div className="max-w-7xl mx-auto flex items-start gap-4">
          <FiInfo className="text-[#A88753] text-xl mt-1 shrink-0" />
          <p className="text-sm text-[#14243A]/70 leading-7">
            All prices are proposed introductory starting prices, not fixed
            quotes. Final fees depend on project scope, functionality, content,
            integrations, delivery timeline and client responsibilities.
          </p>
        </div>
      </section>

      {/* WEBSITE PRICING */}
      <section className="px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[#A88753] text-xs uppercase tracking-[0.3em] mb-5">
                01 / Website Development
              </p>

              <h2 className="font-serif text-4xl md:text-6xl">
                Websites that
                <br />
                <span className="italic text-[#A88753]">work for you.</span>
              </h2>
            </div>

            <p className="text-[#14243A]/55 text-sm leading-7 max-w-md">
              From simple landing pages to complex digital platforms, we build
              websites that help businesses establish their online presence.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#14243A]/10">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-[#101E30] text-white">
                <tr>
                  <th className="px-6 py-6 text-[10px] uppercase tracking-[0.2em] font-normal">
                    Website Service
                  </th>
                  <th className="px-6 py-6 text-[10px] uppercase tracking-[0.2em] font-normal">
                    Nigeria (₦)
                  </th>
                  <th className="px-6 py-6 text-[10px] uppercase tracking-[0.2em] font-normal">
                    International (USD)
                  </th>
                </tr>
              </thead>

              <tbody>
                {websitePrices.map((item, index) => (
                  <tr
                    key={item.name}
                    className={`border-b border-[#14243A]/10 hover:bg-[#EEECE6] transition ${
                      index % 2 === 0 ? "bg-white" : "bg-[#F7F6F2]"
                    }`}
                  >
                    <td className="px-6 py-6 font-medium text-sm">
                      {item.name}
                    </td>

                    <td className="px-6 py-6 text-sm text-[#A88753] font-semibold">
                      {item.naira}
                    </td>

                    <td className="px-6 py-6 text-sm font-semibold">
                      {item.usd}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#14243A]/45 mt-5">
            E-commerce websites and custom applications are quoted according to
            their functionality and technical requirements.
          </p>
        </div>
      </section>

      {/* SOCIAL MEDIA PRICING */}
      <section className="bg-[#101E30] text-white px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <FiShare2 className="text-[#C5A46D] text-xl" />
            <p className="text-[#C5A46D] text-xs uppercase tracking-[0.3em]">
              02 / Social Media Management
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-6 mb-14">
            <h2 className="font-serif text-4xl md:text-6xl max-w-xl">
              Stay visible.
              <br />
              <span className="italic text-[#C5A46D]">Stay connected.</span>
            </h2>

            <p className="text-white/50 text-sm leading-7 max-w-md self-end">
              Build stronger relationships with your audience through consistent
              content, strategic planning and social media management.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {socialPrices.map((item, index) => (
              <div
                key={item.name}
                className={`relative p-8 md:p-9 border transition duration-300 hover:-translate-y-2 ${
                  index === 1
                    ? "bg-[#C5A46D] text-[#101E30] border-[#C5A46D]"
                    : "bg-[#172A40] text-white border-white/15"
                }`}
              >
                {index === 1 && (
                  <span className="absolute top-0 right-0 bg-[#101E30] text-[#D2B47C] px-4 py-2 text-[9px] uppercase tracking-[0.2em]">
                    Popular Choice
                  </span>
                )}

                <p
                  className={`text-xs uppercase tracking-[0.25em] ${
                    index === 1 ? "text-[#101E30]/60" : "text-[#C5A46D]"
                  }`}
                >
                  {item.name}
                </p>

                <div className="mt-8">
                  <h3 className="font-serif text-5xl">{item.naira}</h3>

                  <p
                    className={`text-sm mt-3 ${
                      index === 1 ? "text-[#101E30]/65" : "text-white/45"
                    }`}
                  >
                    {item.usd} / month
                  </p>
                </div>

                <div
                  className={`h-px my-8 ${
                    index === 1 ? "bg-[#101E30]/20" : "bg-white/15"
                  }`}
                />

                <p
                  className={`text-sm leading-7 min-h-[72px] ${
                    index === 1 ? "text-[#101E30]/75" : "text-white/60"
                  }`}
                >
                  {item.description}
                </p>

                <Link
                  to="/contact"
                  className={`mt-10 flex items-center justify-between border-t pt-5 text-xs uppercase tracking-[0.15em] ${
                    index === 1 ? "border-[#101E30]/25" : "border-white/20"
                  }`}
                >
                  Get Started
                  <FiArrowUpRight size={19} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADDITIONAL SERVICES */}
      <section className="px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#A88753] text-xs uppercase tracking-[0.3em] mb-5">
            03 / Additional Services
          </p>

          <div className="flex flex-col md:flex-row justify-between gap-8 mb-14">
            <h2 className="font-serif text-4xl md:text-6xl max-w-xl">
              The details that
              <span className="italic text-[#A88753]"> make a difference.</span>
            </h2>

            <p className="text-[#14243A]/55 text-sm leading-7 max-w-md self-end">
              Complement your digital presence with professional creative,
              branding, content and marketing services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-16">
            {additionalServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.name}
                  className="flex items-center justify-between gap-5 py-7 border-b border-[#14243A]/15 group"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 shrink-0 bg-[#EEECE6] flex items-center justify-center group-hover:bg-[#101E30] transition">
                      <Icon className="text-[#A88753] text-xl group-hover:text-[#D2B47C]" />
                    </div>

                    <div>
                      <p className="text-sm font-medium">{service.name}</p>

                      <p className="text-[10px] uppercase tracking-widest text-[#14243A]/40 mt-2">
                        {String(index + 1).padStart(2, "0")} / Service
                      </p>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-[#A88753] text-right shrink-0">
                    {service.price}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIGNATURE PACKAGES */}
      <section className="bg-[#EEECE6] px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[#A88753] text-xs uppercase tracking-[0.3em] mb-5">
              04 / Signature Packages
            </p>

            <h2 className="font-serif text-4xl md:text-6xl">
              More than individual
              <br />
              <span className="italic text-[#A88753]">services.</span>
            </h2>

            <p className="text-[#14243A]/55 text-sm leading-7 mt-6">
              Carefully structured solutions for businesses at different stages
              of their digital journey.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-5 items-stretch">
            {signaturePackages.map((item) => (
              <div
                key={item.name}
                className={`relative flex flex-col p-8 md:p-9 ${
                  item.featured
                    ? "bg-[#101E30] text-white shadow-xl lg:-translate-y-4"
                    : "bg-white text-[#14243A]"
                }`}
              >
                {item.featured && (
                  <span className="absolute top-0 right-0 bg-[#C5A46D] text-[#101E30] px-4 py-2 text-[9px] uppercase tracking-[0.2em]">
                    Recommended
                  </span>
                )}

                <p
                  className={`text-[10px] uppercase tracking-[0.25em] ${
                    item.featured ? "text-[#D2B47C]" : "text-[#A88753]"
                  }`}
                >
                  {item.label}
                </p>

                <h3 className="font-serif text-3xl mt-5">{item.name}</h3>

                <p
                  className={`text-sm leading-7 mt-5 min-h-[84px] ${
                    item.featured ? "text-white/55" : "text-[#14243A]/55"
                  }`}
                >
                  {item.description}
                </p>

                <div
                  className={`border-t my-7 ${
                    item.featured ? "border-white/15" : "border-[#14243A]/10"
                  }`}
                />

                <div>
                  <p
                    className={`text-[9px] uppercase tracking-[0.2em] mb-3 ${
                      item.featured ? "text-white/40" : "text-[#14243A]/45"
                    }`}
                  >
                    {item.billing}
                  </p>

                  <h4 className="font-serif text-4xl text-[#C5A46D]">
                    {item.price}
                  </h4>

                  {item.monthly && (
                    <p
                      className={`text-sm mt-3 ${
                        item.featured ? "text-white/70" : "text-[#14243A]/60"
                      }`}
                    >
                      {item.monthly}
                    </p>
                  )}
                </div>

                <div
                  className={`border-t my-7 ${
                    item.featured ? "border-white/15" : "border-[#14243A]/10"
                  }`}
                />

                <p className="text-[10px] uppercase tracking-[0.2em] mb-6">
                  What's Included
                </p>

                <ul className="space-y-4 flex-1">
                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <FiCheck className="text-[#C5A46D] mt-1 shrink-0" />
                      <span
                        className={
                          item.featured ? "text-white/75" : "text-[#14243A]/70"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <p
                  className={`text-xs leading-6 mt-8 ${
                    item.featured ? "text-white/40" : "text-[#14243A]/45"
                  }`}
                >
                  {item.note}
                </p>

                <Link
                  to="/contact"
                  className={`mt-8 flex items-center justify-between px-5 py-5 text-xs uppercase tracking-[0.15em] transition ${
                    item.featured
                      ? "bg-[#C5A46D] text-[#101E30] hover:bg-white"
                      : "bg-[#101E30] text-white hover:bg-[#C5A46D] hover:text-[#101E30]"
                  }`}
                >
                  Choose This Package
                  <FiArrowUpRight size={19} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING CONDITIONS */}
      <section className="bg-[#101E30] text-white px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <p className="text-[#C5A46D] text-xs uppercase tracking-[0.3em] mb-5">
              Important Information
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              Before we
              <br />
              <span className="italic text-[#C5A46D]">begin.</span>
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6">
            <p className="text-white/60 text-sm leading-8">
              Our prices are introductory starting rates. Every project is
              different, and the final quotation will reflect the agreed scope,
              functionality, content requirements, integrations, delivery
              timeline and client responsibilities.
            </p>

            <div className="border-t border-white/15 pt-6">
              <h3 className="font-serif text-xl text-[#D2B47C] mb-5">
                Items not included unless expressly listed
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Paid advertising budgets",
                  "Influencer fees",
                  "Premium stock assets",
                  "Domain registration",
                  "Website hosting",
                  "Paid plugins",
                  "Software subscriptions",
                  "Travel expenses",
                  "Extensive on-location production",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/55"
                  >
                    <span className="w-1.5 h-1.5 bg-[#C5A46D] rounded-full shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/15 pt-6">
              <p className="text-white/45 text-xs leading-7">
                Advertising management fees do not include the advertising
                budget. Additional technical requirements, integrations and
                production work may require separate quotations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F7F6F2] px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <p className="text-[#A88753] text-xs uppercase tracking-[0.3em] mb-6">
              Let's Build Something
            </p>

            <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">
              Your next move
              <br />
              <span className="italic text-[#A88753]">starts here.</span>
            </h2>

            <p className="text-[#14243A]/55 text-sm leading-7 max-w-md mt-7">
              Have a project in mind or need a customised quotation? Let's
              discuss your goals and find the right solution.
            </p>
          </div>

          <Link
            to="/contact"
            className="group flex items-center justify-between gap-12 bg-[#101E30] text-white px-8 py-6 text-xs uppercase tracking-[0.2em] hover:bg-[#C5A46D] hover:text-[#101E30] transition"
          >
            Talk to Our Team
            <FiArrowUpRight
              size={20}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
            />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Projects;
