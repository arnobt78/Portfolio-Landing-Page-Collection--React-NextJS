import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";

// Fixed top nav: logo, desktop nav links (hash-based), mobile hamburger menu. Background appears after scroll.
const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!toggle) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setToggle(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggle]);

  // Show solid background once user has scrolled past 100px for better contrast over content.
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      data-intro-group
      aria-label="Primary navigation"
      className={`${
        styles.paddingX
      } w-full flex items-center py-5 fixed top-0 z-20 ${
        scrolled ? "bg-primary" : "bg-transparent"
      }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo links to top; click resets active state and scrolls to top. */}
        <Link
          data-intro-item
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="logo" className="w-9 h-9 object-contain" />
          <p className="text-white text-[18px] font-bold cursor-pointer flex ">
            John Doe &nbsp;
            <span className="sm:block hidden"> | Portfolio</span>
          </p>
        </Link>

        {/* Desktop: hash links (#about, #work, #contact) for in-page scroll. */}
        <ul className="list-none hidden sm:flex flex-row gap-10">
          {navLinks.map((nav) => (
            <li
              data-intro-item
              key={nav.id}
              className={`${
                active === nav.title ? "text-white" : "text-secondary"
              } hover:text-white text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>

        {/* Mobile: hamburger toggles dropdown with same nav links. */}
        <div className="sm:hidden flex flex-1 justify-end items-center">
          <button
            ref={menuButton}
            data-intro-item
            type="button"
            aria-label={toggle ? "Close navigation" : "Open navigation"}
            aria-expanded={toggle}
            aria-controls="mobile-navigation"
            className="rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#915EFF]"
            onClick={() => setToggle(!toggle)}
          >
            <img src={toggle ? close : menu} alt="" className="w-[28px] h-[28px] object-contain" />
          </button>

          <div
            id="mobile-navigation"
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className="list-none flex justify-end items-start flex-1 flex-col gap-4">
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-poppins font-medium cursor-pointer text-[16px] ${
                    active === nav.title ? "text-white" : "text-secondary"
                  }`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(nav.title);
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
