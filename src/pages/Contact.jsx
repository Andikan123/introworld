import React, { useState } from "react";
import {
  FiArrowUpRight,
  FiMail,
  FiPhone,
  FiMapPin,
  FiInstagram,
  FiLinkedin,
  FiCheckCircle,
} from "react-icons/fi";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submission:", formData);
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F6F2] text-[#14243A] min-h-screen">
      {/* CONTACT CONTENT */}
      <section className="px-6 md:px-12 lg:px-20 py-32">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16">
          {/* LEFT INFORMATION */}
          <div className="lg:col-span-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A88755]">
              Contact Information
            </span>

            <h1 className="font-serif text-5xl md:text-6xl mt-6 leading-tight">
              We'd like to hear from you.
            </h1>

            <p className="text-gray-500 leading-relaxed mt-6 max-w-sm">
              Every great collaboration starts somewhere. Send us a message and
              let's explore how we can help move your business forward.
            </p>

            <div className="mt-12 space-y-8">
              <div className="flex gap-5 items-start">
                <div className="w-11 h-11 border border-[#14243A]/15 flex items-center justify-center shrink-0">
                  <FiMail className="text-[#B99A69]" size={19} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400">
                    Email
                  </p>
                  <a
                    href="mailto:hello@introworld.com"
                    className="mt-2 inline-block hover:text-[#B99A69] transition"
                  >
                    hello@introworld.com
                  </a>
                </div>
              </div>

              <div className="flex gap-5 items-start">
                <div className="w-11 h-11 border border-[#14243A]/15 flex items-center justify-center shrink-0">
                  <FiPhone className="text-[#B99A69]" size={19} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400">
                    Phone
                  </p>
                  <p className="mt-2 text-gray-500">Available upon request</p>
                </div>
              </div>

              <div className="flex gap-5 items-start">
                <div className="w-11 h-11 border border-[#14243A]/15 flex items-center justify-center shrink-0">
                  <FiMapPin className="text-[#B99A69]" size={19} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400">
                    Location
                  </p>
                  <p className="mt-2 text-gray-500">
                    Working with clients everywhere.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-14 pt-8 border-t border-[#14243A]/15">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-5">
                Follow IntroWorld
              </p>

              <div className="flex gap-3">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-11 h-11 border border-[#14243A]/15 flex items-center justify-center hover:bg-[#14243A] hover:text-white transition"
                >
                  <FiInstagram />
                </a>

                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="w-11 h-11 border border-[#14243A]/15 flex items-center justify-center hover:bg-[#14243A] hover:text-white transition"
                >
                  <FiLinkedin />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="lg:col-span-8 bg-white p-7 md:p-12 shadow-[0_15px_60px_rgba(20,36,58,0.04)]">
            {submitted ? (
              <div className="min-h-[450px] flex flex-col items-center justify-center text-center">
                <FiCheckCircle className="text-[#B99A69]" size={55} />

                <h2 className="font-serif text-4xl mt-7">Thank you.</h2>

                <p className="text-gray-500 mt-4 max-w-sm leading-relaxed">
                  Your message has been captured in this demo. The form still
                  needs an email or backend integration before it can deliver
                  messages to IntroWorld.
                </p>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      company: "",
                      service: "",
                      budget: "",
                      message: "",
                    });
                  }}
                  className="mt-8 text-sm border-b border-[#C5A46D] pb-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="mb-10">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#A88755]">
                    Project Enquiry
                  </span>

                  <h2 className="font-serif text-4xl md:text-5xl mt-5">
                    Tell us what you have in mind.
                  </h2>

                  <p className="text-gray-500 text-sm mt-4">
                    Fill in a few details and we'll take it from there.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-7">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-3">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Full name"
                        className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#C5A46D] transition placeholder:text-gray-300 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-3">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#C5A46D] transition placeholder:text-gray-300 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-7">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-3">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Company name"
                        className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#C5A46D] transition placeholder:text-gray-300 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-3">
                        Service Required
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#C5A46D] text-sm text-gray-500"
                      >
                        <option value="">Select a service</option>
                        <option>Website Design & Development</option>
                        <option>Digital Marketing</option>
                        <option>Branding & Creative Design</option>
                        <option>Technology Solutions</option>
                        <option>E-commerce Solutions</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-3">
                      Estimated Budget
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#C5A46D] text-sm text-gray-500"
                    >
                      <option value="">Select a budget range</option>
                      <option>Under $500</option>
                      <option>$500 – $1,000</option>
                      <option>$1,000 – $5,000</option>
                      <option>$5,000 – $10,000</option>
                      <option>$10,000+</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-3">
                      Tell us about your project *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      placeholder="A little about your idea, goals or what you need..."
                      className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#C5A46D] transition placeholder:text-gray-300 text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center gap-5 bg-[#14243A] text-white px-9 py-5 text-sm hover:bg-[#C5A46D] transition duration-300"
                  >
                    Send Enquiry
                    <FiArrowUpRight size={19} />
                  </button>

                  <p className="text-xs text-gray-400">
                    By submitting this form, you agree to be contacted regarding
                    your enquiry.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
