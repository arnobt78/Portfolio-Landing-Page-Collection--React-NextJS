"use client";

import { Ref, forwardRef } from "react";
import Image, { ImageProps } from "next/image";
import { motion, useMotionValue } from "framer-motion";
import { useLiveReducedMotion } from "../hooks/useLiveReducedMotion";

import { cn } from "../lib/utils";

const MotionImage = motion.create(
  forwardRef(function MotionImage(
    props: ImageProps,
    ref: Ref<HTMLImageElement>,
  ) {
    const { alt, ...rest } = props;
    return <Image ref={ref} alt={alt} {...rest} />;
  }),
);
type Direction = "left" | "right";

export const Photo = ({
  src,
  alt,
  className,
  direction,
  width,
  height,
  ...props
}: {
  src: string;
  alt: string;
  className?: string;
  direction?: Direction;
  width: number;
  height: number;
}) => {
  // Keep each photo's tilt stable across server rendering and hydration.
  const rotation = (1 + Array.from(src).reduce((sum, char) => sum + char.charCodeAt(0), 0) % 4)
    * (direction === "left" ? -1 : 1);
  const x = useMotionValue(200);
  const y = useMotionValue(200);
  const reducedMotion = useLiveReducedMotion();

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  }

  const resetMouse = () => {
    x.set(200);
    y.set(200);
  };

  return (
    <motion.div
      drag={!reducedMotion}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      whileTap={reducedMotion ? undefined : { scale: 1.2, zIndex: 9999 }}
      whileHover={reducedMotion ? undefined : {
        scale: 1.1,
        rotateZ: 2 * (direction === "left" ? -1 : 1),
        zIndex: 9999,
      }}
      whileDrag={reducedMotion ? undefined : {
        scale: 1.1,
        zIndex: 9999,
      }}
      initial={false}
      animate={{ rotate: rotation }}
      transition={reducedMotion ? { duration: 0 } : undefined}
      style={{
        width,
        height,
        perspective: 400,
        transform: `rotate(0deg) rotateX(0deg) rotateY(0deg)`,
        zIndex: 1,
        WebkitTouchCallout: "none",
        WebkitUserSelect: "none",
        userSelect: "none",
        touchAction: "pan-y",
      }}
      className={cn(
        className,
        "showcase-glow draggable-photo relative mx-auto shrink-0 cursor-grab rounded-lg active:cursor-grabbing",
      )}
      onMouseMove={handleMouse}
      onMouseLeave={resetMouse}
      draggable={false}
      tabIndex={0}
    >
      <div className="relative h-full w-full overflow-hidden rounded-lg shadow-sm shadow-slate-900/30">
        <MotionImage
          className={cn("rounded-lg object-cover")}
          fill
          src={src}
          alt={alt}
          {...props}
          draggable={false}
        />
      </div>
    </motion.div>
  );
};
