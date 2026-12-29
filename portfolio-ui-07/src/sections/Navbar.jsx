import { useState } from 'react';

import { navLinks } from '../constants/index.js';

/** Renders nav links from constants; optional onClick (e.g. close mobile menu on link click). */
const NavItems = ({ onClick = () => {} }) => (
  <ul className="nav-ul">
    {navLinks.map((item) => (
      <li key={item.id} data-reveal data-reveal-index={item.id} className="nav-li">
        <a href={item.href} className="nav-li_a" onClick={onClick}>
          {item.name}
        </a>
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((open) => !open);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90">
      {/* Desktop: horizontal nav; mobile: hamburger toggles sidebar with same NavItems + close on click */}
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center py-5 mx-auto c-space">
          <a data-reveal href="/" className="text-neutral-400 font-bold text-xl hover:text-white transition-colors">
            Portfolio
          </a>

          <button
            onClick={toggleMenu}
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="text-neutral-400 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:hidden flex"
            aria-label="Toggle menu">
            <img src={isOpen ? 'assets/close.svg' : 'assets/menu.svg'} alt="toggle" className="w-6 h-6" />
          </button>

          <nav className="sm:flex hidden">
            <NavItems />
          </nav>
        </div>
      </div>

      <div id="mobile-navigation" inert={!isOpen ? '' : undefined} className={`nav-sidebar ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <nav className="p-5">
          <NavItems onClick={closeMenu} />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
