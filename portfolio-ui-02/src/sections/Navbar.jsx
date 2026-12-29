/**
 * Navbar - fixed header with responsive mobile menu.
 * Uses Motion for smooth slide-in animation when toggling the hamburger menu.
 */
import { useState } from "react";
import { motion } from "motion/react";

/** Reusable nav links - shared between desktop and mobile views */
function Navigation({ onNavigate }) {
  return (
    <ul className="nav-ul">
      <li className="nav-li">
        <a className="nav-link" onClick={onNavigate} href="#home">
          Home
        </a>
      </li>
      <li className="nav-li">
        <a className="nav-link" onClick={onNavigate} href="#about">
          About
        </a>
      </li>
      <li className="nav-li">
        <a className="nav-link" onClick={onNavigate} href="#work">
          Work
        </a>
      </li>
      <li className="nav-li">
        <a className="nav-link" onClick={onNavigate} href="#contact">
          Contact
        </a>
      </li>
    </ul>
  );
}
const Navbar = () => {
  // isOpen: controls mobile menu visibility; toggled by hamburger/close icon
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="fixed inset-x-0 z-20 w-full backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 sm:py-0">
          <a
            href="/"
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
          >
            John Doe
          </a>
          <button
            type="button"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls={isOpen ? "mobile-navigation" : undefined}
            onClick={() => setIsOpen(!isOpen)}
            className="flex cursor-pointer text-neutral-400 hover:text-white rounded focus-visible:outline-2 focus-visible:outline-lavender sm:hidden"
          >
            <img
              src={isOpen ? "assets/close.svg" : "assets/menu.svg"}
              className="w-6 h-6"
              alt="toggle"
            />
          </button>
          <nav className="hidden sm:flex">
            <Navigation />
          </nav>
        </div>
      </div>
      {/* Mobile menu: animated slide-in; only visible on sm and below */}
      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxHeight: "100vh" }}
          transition={{ duration: 1 }}
        >
          <nav id="mobile-navigation" className="pb-5">
            <Navigation onNavigate={() => setIsOpen(false)} />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
