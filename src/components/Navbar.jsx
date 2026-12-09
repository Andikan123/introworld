import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiArrowUpRight, FiGlobe } from "react-icons/fi";

import NavLinks from "./NavLinks";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled ? "bg-[#101E30] shadow-xl shadow-black/10" : "bg-transparent"
        }`}
      >
        {/* TOP INFORMATION BAR */}
        <div
          className={`hidden lg:block border-b border-white/10 transition-all duration-500 ${
            scrolled ? "h-0 overflow-hidden opacity-0" : "h-10 opacity-100"
          }`}
        >
          <div className="max-w-[1600px] mx-auto px-8 xl:px-16 h-full flex items-center justify-between">
            <div className="flex items-center gap-6 text-[9px] text-white/55 uppercase tracking-[0.2em]">
              <span className="flex items-center gap-2">
                <FiGlobe className="text-[#C5A46D]" />
                Global Business Perspectives
              </span>
              <span className="w-1 h-1 rounded-full bg-[#C5A46D]" />
              Excellence Without Boundaries
            </div>

            <div className="text-[9px] text-white/55 uppercase tracking-[0.2em]">
              Building Connections. Creating Possibilities.
            </div>
          </div>
        </div>

        {/* MAIN NAVIGATION */}
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 xl:px-16">
          <div className="h-[88px] flex items-center justify-between">
            {/* BRAND */}
            <Link to="/" className="flex items-center gap-3 relative z-[110]">
              <div className="w-11 h-11 border border-[#C5A46D] flex items-center justify-center">
                <span className="font-serif text-3xl text-[#C5A46D]">I</span>
              </div>

              <div>
                <h1 className="font-serif text-[22px] md:text-[25px] tracking-[0.12em] text-white leading-none">
                  INTRO<span className="text-[#C5A46D]">WORLD</span>
                </h1>

                <p className="text-[8px] md:text-[9px] text-white/50 tracking-[0.3em] uppercase mt-2">
                  Global Business Solutions
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden xl:flex items-center">
              <NavLinks />
            </div>

            {/* DESKTOP CONTACT */}
            <div className="hidden xl:flex items-center">
              <Link
                to="/contact"
                className="group flex items-center gap-4 bg-[#C5A46D] text-[#14243A] px-6 py-4 text-[10px] uppercase tracking-[0.16em] font-bold hover:bg-white transition-all duration-300"
              >
                Let's Talk
                <FiArrowUpRight
                  size={17}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </Link>
            </div>

            {/* MOBILE / TABLET TOGGLE */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden relative z-[110] w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:border-[#C5A46D] hover:text-[#C5A46D] transition-all"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FiX size={23} /> : <FiMenu size={23} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE NAVIGATION OVERLAY */}
      <div
        className={`fixed inset-0 z-[90] bg-[#101E30] xl:hidden transition-all duration-500 ${
          menuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="h-full overflow-y-auto px-8 pt-32 pb-12 flex flex-col justify-between">
          <div>
            <div className="mb-8">
              <span className="text-[#C5A46D] text-[10px] uppercase tracking-[0.35em]">
                Navigation
              </span>

              <div className="w-12 h-[1px] bg-[#C5A46D] mt-4" />
            </div>

            <NavLinks mobile onNavigate={() => setMenuOpen(false)} />
          </div>

          <div className="mt-12">
            <Link
              to="/contact"
              className="flex items-center justify-between bg-[#C5A46D] text-[#14243A] px-7 py-6 uppercase tracking-[0.15em] text-xs font-bold"
            >
              Start a Conversation
              <FiArrowUpRight size={20} />
            </Link>

            <div className="mt-10 flex justify-between items-center">
              <span className="text-white/30 text-[9px] uppercase tracking-[0.25em]">
                IntroWorld © {new Date().getFullYear()}
              </span>

              <span className="text-[#C5A46D] text-[9px] uppercase tracking-[0.2em]">
                Excellence Beyond Boundaries
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
