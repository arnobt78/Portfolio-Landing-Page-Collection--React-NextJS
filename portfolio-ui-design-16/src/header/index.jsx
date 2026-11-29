import { useEffect, useRef, useState } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { Link, useLocation } from "react-router-dom";
import { logotext ,socialprofils } from "../content_option";
import Themetoggle from "../components/themetoggle";

/** Fixed header: logo (from content_option), theme toggle, hamburger menu, and slide-out nav with links + footer socials. */
const Headermain = () => {
  const location = useLocation();
  const [menu, setMenu] = useState({ open: false, locationKey: location.key });
  const menuButtonRef = useRef(null);
  const isOpen = menu.open && menu.locationKey === location.key;

  const handleToggle = () => {
    setMenu({ open: !isOpen, locationKey: location.key });
  };
  const closeMenu = () => setMenu({ open: false, locationKey: location.key });

  // Keep the scroll lock and Escape listener tied to the actual menu state.
  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add("ovhidden");
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenu({ open: false, locationKey: location.key });
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.classList.remove("ovhidden");
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, location.key]);

  return (
    <>
      <header className="fixed-top site__header">
        <div className="d-flex align-items-center justify-content-between">
          <Link  className="navbar-brand nav_ac" to="/" onClick={closeMenu}>
            {logotext}
          </Link>
          <div className="d-flex align-items-center">
          <Themetoggle />
          <button ref={menuButtonRef} type="button" className="menu__button  nav_ac" onClick={handleToggle} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="site-navigation">
            {isOpen ? <VscClose /> : <VscGrabber />}
          </button>
          
          </div>
        </div>

        {/* Slide-out menu: visibility controlled by isActive; links close menu on click. */}
        <nav id="site-navigation" aria-label="Main navigation" aria-hidden={!isOpen} className={`site__navigation ${isOpen ? "menu__opend" : ""}`}>
          <div className="bg__menu h-100">
            <div className="menu__wrapper">
              <div className="menu__container p-3">
                <ul className="the_menu">
                  <li className="menu_item ">
                  <Link  onClick={closeMenu} to="/" className="my-3">Home</Link>
                  </li>
                  <li className="menu_item">
                    <Link  onClick={closeMenu} to="/portfolio" className="my-3"> Portfolio</Link>
                  </li>
                  <li className="menu_item">
                  <Link onClick={closeMenu} to="/about" className="my-3">About</Link>
                  </li>
                  <li className="menu_item">
                  <Link onClick={closeMenu} to="/contact" className="my-3"> Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="menu_footer d-flex flex-column flex-md-row justify-content-between align-items-md-center position-absolute w-100 p-3">
            <div className="d-flex">
            <a href={socialprofils.facebook}>Facebook</a>
            <a href={socialprofils.github}>Github</a>
            <a href={socialprofils.twitter}>Twitter</a>
            </div>
            <p className="copyright m-0">copyright __ {logotext}</p>
          </div>
        </nav>
      </header>
      <div className="br-top"></div>
      <div className="br-bottom"></div>
      <div className="br-left"></div>
      <div className="br-right"></div>
      
    </>
  );
};

export default Headermain;
