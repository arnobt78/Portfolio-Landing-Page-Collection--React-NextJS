"use client";
import { motion } from "framer-motion";
import { Home } from "lucide-react";
import Link from "next/link";
import useRouteEntrance from "./hooks/useRouteEntrance";

// Motion-wrapped Link for entrance animation
const NavLink = motion.create(Link);
// Fixed home button used on About, Projects, Contact; links back to /
const HomeBtn = () => {
  const ref = useRouteEntrance();
  return (
    <NavLink
      ref={ref}
      initial={false}
      animate={{ scale: 1 }}
      transition={{ delay: 1 }}
      href={"/"}
      target={"_self"}
      className="text-foreground  rounded-full flex items-center justify-center
        custom-bg fixed top-4 left-4 w-fit self-start z-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
        "
      aria-label={"home"}
      name={"home"}
      prefetch={false}
    >
      <span className="relative  w-14 h-14 p-4  hover:text-accent">
        <Home className="w-full h-auto" strokeWidth={1.5} />

        {/* Invisible overlay so the tooltip shows on hover over the whole button */}
        <span className="peer bg-transparent absolute top-0 left-0 w-full h-full" />

        <span className="absolute hidden peer-hover:block px-2 py-1 left-full mx-2 top-1/2 -translate-y-1/2 bg-background text-foreground text-sm rounded-md shadow-lg whitespace-nowrap">
          Home
        </span>
      </span>
      <span className="sr-only">Go to Home Page</span>
    </NavLink>
  );
};

export default HomeBtn;
