import { useEffect, useState } from "react";
import { WiMoonAltWaningCrescent4 } from "react-icons/wi";

/** Toggles light/dark theme. Persists choice in localStorage and sets data-theme on <html> for CSS. */
const Themetoggle = () => {
  const [theme, settheme] = useState(() => {
    try {
      return localStorage.getItem("theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const themetoggle = () => {
    settheme(theme === "dark" ? "light" : "dark");
  };
  /** Sync theme to DOM and localStorage whenever theme state changes. */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
  }, [theme]);
  return (
    <button type="button" className="nav_ac" onClick={themetoggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
      <WiMoonAltWaningCrescent4 aria-hidden="true" />
    </button>
  );
};

export default Themetoggle;
