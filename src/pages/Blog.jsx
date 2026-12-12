import React, { useState } from "react";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiMail,
  FiPhone,
  FiMapPin,
  FiLinkedin,
  FiInstagram,
  FiFacebook,
  FiYoutube,
  FiGlobe,
} from "react-icons/fi";

const contactItems = [
  {
    icon: FiMail,
    label: "GENERAL ENQUIRIES",
    value: "hello@introglobal.com",
    href: "mailto:hello@introglobal.com",
  },
  {
    icon: FiPhone,
    label: "PHONE",
    value: "+234 XXX XXX XXXX",
    href: "tel:+234XXXXXXXXXX",
  },
  {
    icon: FiMapPin,
    label: "LOCATION",
    value: "Nigeria",
    href: null,
  },
];

const socials = [
  { name: "LinkedIn", icon: FiLinkedin, href: "https://linkedin.com/" },
  { name: "Instagram", icon: FiInstagram, href: "https://instagram.com/" },
  { name: "Facebook", icon: FiFacebook, href: "https://facebook.com/" },
  { name: "YouTube", icon: FiYoutube, href: "https://youtube.com/" },
];

const services = [
  "Website Development",
  "Social Media Management",
  "Digital Marketing & Advertising",
  "Branding & Graphic Design",
  "Content Creation & Production",
  "Digital Business Solutions",
  "Multiple Services",
  "Other Enquiry",
];

const Blog = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`INTROGLOBAL Enquiry - ${form.service}`);

    const body = encodeURIComponent(`
Name: ${form.name}
Email: ${form.email}
Company: ${form.company}
Service: ${form.service}
Budget: ${form.budget}

Project details:
${form.message}
    `);

    window.location.href = `mailto:hello@introglobal.com?subject=${subject}&body=${body}`;

    setStatus("Your email application has been requested.");
  };

  const inputStyle =
    "w-full bg-transparent border-b border-[#D9DEE5] py-4 text-sm text-[#101E30] outline-none transition-colors focus:border-[#B18D52] placeholder:text-gray-400";

  return (
    <main className="bg-white text-[#101E30]">
      {/* TOP INTRODUCTION */}
      <section className="bg-[#07182B] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="pt-8 pb-5 border-b border-white/15 flex justify-between items-center">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C5A46D]">
              INTROGLOBAL / Contact
            </p>

            <p className="hidden md:block text-xs text-white/50 tracking-wider">
              DIGITAL TECHNOLOGIES & MEDIA
            </p>
          </div>

          <div className="grid lg:grid-cols-[1fr_auto] items-end gap-10 py-20 lg:py-28">
            <div className="max-w-4xl">
              <p className="text-[#C5A46D] text-xs font-semibold tracking-[0.25em] uppercase mb-7">
                Let's start a conversation
              </p>

              <h1 className="text-5xl sm:text-6xl lg:text-[88px] leading-[1.02] font-semibold tracking-[-0.055em]">
                Ideas begin
                <br />
                with a <span className="text-[#C5A46D]">conversation.</span>
              </h1>
            </div>

            <div className="max-w-xs lg:pb-2">
              <p className="text-white/65 text-sm md:text-base leading-7">
                Connect with INTROGLOBAL to discuss your business objectives,
                digital requirements and opportunities for growth.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/15">
            {[
              "Business Enquiries",
              "Project Consultation",
              "Partnerships",
              "General Information",
            ].map((item, index) => (
              <div
                key={item}
                className={`py-5 text-xs md:text-sm text-white/65 ${
                  index !== 3 ? "md:border-r border-white/15" : ""
                }`}
              >
                <span className="text-[#C5A46D] mr-3">0{index + 1}</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTACT AREA */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-16 lg:gap-28">
          {/* LEFT INFORMATION PANEL */}
          <div>
            <p className="text-[#A88750] text-xs tracking-[0.22em] font-bold uppercase mb-5">
              Connect with us
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight max-w-sm">
              We're ready to understand your vision.
            </h2>

            <p className="text-gray-500 text-sm leading-7 mt-6 max-w-md">
              Every successful project starts with understanding the challenge.
              Share your objectives with us and let's explore how INTROGLOBAL
              can help.
            </p>

            <div className="mt-14 border-t border-gray-200">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="py-7 border-b border-gray-200 flex items-start gap-5"
                  >
                    <div className="text-[#A88750] mt-1">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>

                    <div>
                      <p className="text-[10px] tracking-[0.18em] font-bold text-gray-400 mb-3">
                        {item.label}
                      </p>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm md:text-base font-medium hover:text-[#A88750] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm md:text-base font-medium">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12">
              <p className="text-[10px] tracking-[0.2em] font-bold text-gray-400 mb-5">
                FOLLOW OUR UPDATES
              </p>

              <div className="flex items-center gap-6">
                {socials.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className="text-[#101E30] hover:text-[#B18D52] transition-colors"
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT ENQUIRY AREA */}
          <div>
            <div className="flex items-center justify-between border-b border-gray-200 pb-6">
              <div>
                <p className="text-[#A88750] text-xs font-bold tracking-[0.2em] uppercase mb-3">
                  Project enquiry
                </p>

                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                  Tell us what you have in mind.
                </h2>
              </div>

              <span className="hidden sm:block text-xs text-gray-400">
                01 / 01
              </span>
            </div>

            <form onSubmit={handleSubmit} className="pt-8 space-y-8">
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <label className="text-xs font-semibold">Full name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold">
                    Email address *
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold">
                  Company / Organisation
                </label>
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Your organisation"
                  className={inputStyle}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <label className="text-xs font-semibold">
                    Area of interest *
                  </label>

                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold">
                    Estimated budget
                  </label>

                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">Select budget</option>
                    <option>Below ₦200,000</option>
                    <option>₦200,000 – ₦500,000</option>
                    <option>₦500,000 – ₦1,000,000</option>
                    <option>₦1,000,000 – ₦3,000,000</option>
                    <option>Above ₦3,000,000</option>
                    <option>Not yet determined</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold">
                  Project overview *
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Describe your requirements, objectives or questions..."
                  className={`${inputStyle} resize-none`}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
                <p className="text-xs text-gray-400 max-w-xs leading-5">
                  Your information will be used to respond to your enquiry.
                </p>

                <button
                  type="submit"
                  className="bg-[#07182B] text-white px-8 py-4 flex items-center justify-center gap-8 text-sm font-semibold hover:bg-[#153B63] transition-colors group"
                >
                  Send enquiry
                  <FiArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </button>
              </div>

              {status && <p className="text-xs text-green-700">{status}</p>}
            </form>
          </div>
        </div>
      </section>

      {/* CORPORATE FOOTER STRIP */}
      <section className="bg-[#F3F5F7] border-t border-gray-200">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-12">
          <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A88750] mb-3">
                INTROGLOBAL
              </p>

              <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
                Introducing your brand to a world of opportunities.
              </h3>
            </div>

            <a
              href="mailto:hello@introglobal.com"
              className="inline-flex items-center gap-3 text-sm font-semibold hover:text-[#A88750] transition-colors"
            >
              Contact our team
              <FiArrowUpRight size={18} />
            </a>
          </div>

          <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between gap-4 text-xs text-gray-400">
            <span>
              © {new Date().getFullYear()} INTROGLOBAL. All rights reserved.
            </span>
            <span>Digital Technologies & Media</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Blog;
