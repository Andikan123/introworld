import React from "react";
import { NavLink } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const NavLinks = ({ mobile = false, onNavigate }) => {
  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Our Team", path: "/team" },
    { name: "Insights", path: "/blog" },
  ];

  return (
    <div
      className={mobile ? "flex flex-col" : "flex items-center gap-8 xl:gap-10"}
    >
      {links.map((link, index) => (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.path === "/"}
          onClick={onNavigate}
          style={{ transitionDelay: mobile ? `${index * 60}ms` : "0ms" }}
          className={({ isActive }) =>
            `group relative text-[11px] font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
              mobile ? "py-5 border-b border-white/10 text-sm" : "py-3"
            } ${
              isActive
                ? "text-[#C5A46D]"
                : mobile
                  ? "text-white/75 hover:text-[#C5A46D]"
                  : "text-white/80 hover:text-[#C5A46D]"
            }`
          }
        >
          <span className="flex items-center justify-between gap-5">
            {link.name}

            {mobile && <FiArrowUpRight className="text-[#C5A46D] text-lg" />}
          </span>

          {!mobile && (
            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#C5A46D] transition-all duration-300 group-hover:w-full" />
          )}
        </NavLink>
      ))}
    </div>
  );
};

export default NavLinks;
