"use client";
import { BtnList } from "@/app/data";
import React from "react";
import NavButton from "./NavButton";
import useScreenSize from "../hooks/useScreenSize";
import { motion } from "framer-motion";

// Staggered fade-in for nav items
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

// Main nav: circular ring on desktop (≥480px), two columns on small screens; positions use polar math
const Navigation = () => {
  const angleIncrement = 360 / BtnList.length;
  const size = useScreenSize();
  const isLarge = size >= 1024;
  const isMedium = size >= 768;

  return (
    <div className="w-full fixed h-screen flex items-center justify-center">
      {/* Keep links usable when the browser cannot run the interactive navigation. */}
      <noscript>
        <style>{'.interactive-navigation { display: none !important; }'}</style>
        <nav aria-label="Main navigation" className="flex flex-wrap justify-center gap-4 p-4">
          {BtnList.map((btn) => <a key={btn.label} href={btn.link} target={btn.newTab ? "_blank" : undefined} rel={btn.newTab ? "noopener noreferrer" : undefined} className="custom-bg rounded px-3 py-2">{btn.label}</a>)}
        </nav>
      </noscript>
      <nav aria-label="Main navigation" className="interactive-navigation w-full flex items-center justify-center">
        {(() => {
          // Circular layout: each button placed by angle; radius scales with breakpoint
          return size && size >= 480 ? (
            <motion.div
              variants={container}
              initial={false}
              animate="show"
              className="w-max flex items-center justify-center relative hover:pause focus-within:pause animate-spin-slow group"
            >
              {BtnList.map((btn, index) => {
                const angleRad = (index * angleIncrement * Math.PI) / 180;
                const radius = isLarge
                  ? "calc(20vw - 1rem)"
                  : isMedium
                  ? "calc(30vw - 1rem)"
                  : "calc(40vw - 1rem)";
                const x = `calc(${radius}*${Math.cos(angleRad)})`;
                const y = `calc(${radius}*${Math.sin(angleRad)})`;

                return <NavButton key={btn.label} index={index} size={size} x={x} y={y} {...btn} />;
              })}
            </motion.div>
          ) : (
            // Mobile: split BtnList into left and right columns
            <>
              <motion.div
                variants={container}
                initial={false}
                animate="show"
                className="w-full px-2.5 xs:p-0 xs:w-max flex flex-col space-y-4 item-start xs:items-center justify-center relative  group xs:hidden"
              >
                {BtnList.slice(0, BtnList.length / 2).map((btn, index) => {
                  return <NavButton key={btn.label} index={index} size={size} x={0} y={0} {...btn} />;
                })}
              </motion.div>

              <motion.div
                variants={container}
                initial={false}
                animate="show"
                className="w-full px-2.5 xs:p-0 xs:w-max flex flex-col space-y-4 items-end xs:items-center justify-center relative group xs:hidden"
              >
                {BtnList.slice(BtnList.length / 2, BtnList.length).map(
                  (btn, index) => {
                    return (
                      <NavButton
                        key={btn.label}
                        index={index + BtnList.length / 2}
                        size={size}
                        x={0}
                        y={0}
                        {...btn}
                        labelDirection="left"
                      />
                    );
                  }
                )}
              </motion.div>
            </>
          );
        })()}
      </nav>
    </div>
  );
};

export default Navigation;
