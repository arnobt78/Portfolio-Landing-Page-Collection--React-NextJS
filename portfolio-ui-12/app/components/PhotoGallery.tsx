"use client";

import { motion, type Variants } from "framer-motion";
import { Photo } from "./Photo";

type Direction = "left" | "right";
type PhotoPosition = { x: string; y: string; order: number };

export const PhotoGallery = ({
  animationDelay = 0.5,
}: {
  animationDelay?: number;
}) => {
  // Animation variants for the container
  const containerVariants: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1, // Reduced from 0.3 to 0.1 since we already have the fade-in delay
      },
    },
  };

  // Animation variants for each photo
  const photoVariants: Variants = {
    hidden: () => ({
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      // Keep the same z-index throughout animation
    }),
    visible: (custom: PhotoPosition) => ({
      x: custom.x,
      y: custom.y,
      rotate: 0, // No rotation
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 12,
        mass: 1,
        delay: custom.order * 0.15, // Explicit delay based on order
      },
    }),
  };

  // Photo positions - horizontal layout with random y offsets
  const photos = [
    {
      id: 1,
      order: 0,
      x: "-320px",
      y: "15px",
      zIndex: 50, // Highest z-index (on top)
      direction: "left" as Direction,
      src: "/showcase/hero-1.webp",
    },
    {
      id: 2,
      order: 1,
      x: "-160px",
      y: "32px",
      zIndex: 40,
      direction: "left" as Direction,
      src: "/showcase/hero-2.webp",
    },
    {
      id: 3,
      order: 2,
      x: "0px",
      y: "8px",
      zIndex: 30,
      direction: "right" as Direction,
      src: "/showcase/hero-3.webp",
    },
    {
      id: 4,
      order: 3,
      x: "160px",
      y: "22px",
      zIndex: 20,
      direction: "right" as Direction,
      src: "/showcase/hero-4.webp",
    },
    {
      id: 5,
      order: 4,
      x: "320px",
      y: "44px",
      zIndex: 10, // Lowest z-index (at bottom)
      direction: "left" as Direction,
      src: "/showcase/hero-5.webp",
    },
  ];

  return (
    <div className="relative mb-8 hidden h-[350px] w-full items-center justify-center lg:flex">
      <motion.div
        className="relative mx-auto flex w-full max-w-6xl justify-center"
        initial={false}
      >
        <motion.div
          className="relative flex w-full justify-center"
          variants={containerVariants}
          initial={false}
          animate="visible"
        >
          <div className="relative h-[220px] w-[220px]">
            {/* Render photos in reverse order so that higher z-index photos are rendered later in the DOM */}
            {[...photos].reverse().map((photo) => (
              <motion.div
                key={photo.id}
                className="hero-gallery-photo absolute left-0 top-0"
                style={{ zIndex: photo.zIndex, animationDelay: `${animationDelay + photo.order * 0.08}s`, "--hero-x": photo.x, "--hero-y": photo.y } as React.CSSProperties}
                variants={photoVariants}
                custom={{
                  x: photo.x,
                  y: photo.y,
                  order: photo.order,
                }}
              >
                <Photo
                  width={220}
                  height={220}
                  src={photo.src}
                  alt="Illustration of a creative workspace"
                  direction={photo.direction}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
