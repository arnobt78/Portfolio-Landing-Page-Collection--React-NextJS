import { useState } from "react";
import Image from "next/image";
import { IoCopyOutline } from "react-icons/io5";

// Also install this npm i --save-dev @types/react-lottie
import Lottie from "react-lottie";

import { cn } from "@/lib/utils";
import { contactEmail } from "@/data";

import { BackgroundGradientAnimation } from "./GradientBg";
import GridGlobe from "./GridGlobe";
import { ScrollReveal, WaveText } from "./ScrollReveal";
import animationData from "@/data/confetti.json";
import MagicButton from "../MagicButton";

/** Responsive bento layout container; children are BentoGridItems. */
export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        // change gap-4 to gap-8, change grid-cols-3 to grid-cols-5, remove md:auto-rows-[18rem], add responsive code
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto",
        className,
      )}
    >
      {children}
    </div>
  );
};

/**
 * Single bento cell: optional main + spare images, title, description.
 * id drives special cases: 2 = globe, 3 = tech stack lists, 6 = gradient bg + copy-email + Lottie confetti.
 */
export const BentoGridItem = ({
  className,
  id,
  title,
  description,
  //   remove unecessary things here
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  className?: string;
  id: number;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  const leftLists = ["ReactJS", "Express", "Typescript"];
  const rightLists = ["VueJS", "NuxtJS", "GraphQL"];

  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const defaultOptions = {
    loop: copied,
    autoplay: copied,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  /** Copy email to clipboard and trigger Lottie confetti (defaultOptions uses copied state). */
  const handleCopy = async () => {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  return (
    <div
      className={cn(
        "group/bento relative flex min-h-48 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#04071d] transition-shadow duration-200 hover:shadow-xl",
        id === 1 && "min-h-80",
        id === 2 && "min-h-72",
        className,
      )}
    >
      {img && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src={img}
            alt=""
            fill
            sizes="(max-width: 768px) 90vw, 700px"
            className={cn(
              "object-contain",
              id === 1 ? "object-center" : id === 5 ? "object-right-bottom opacity-50" : "object-cover opacity-50",
              id !== 1 && id !== 5 && imgClassName,
            )}
          />
          {(id === 1 || id === 5) && <div className="absolute inset-0 bg-gradient-to-t from-[#04071d] via-[#04071d]/40 to-transparent" />}
        </div>
      )}
      {spareImg && (
        <div className="pointer-events-none absolute bottom-0 right-0 h-24 w-32 opacity-50" aria-hidden="true">
          <Image src={spareImg} alt="" fill sizes="128px" className="object-contain object-right-bottom" />
        </div>
      )}
      {id === 6 && <BackgroundGradientAnimation />}

      <ScrollReveal staggerItems className={cn("relative z-10 flex h-full flex-1 flex-col p-5 lg:p-8", titleClassName, id === 6 && "max-w-none items-center text-center")}>
        <div data-reveal-item className="text-sm font-light text-[#C1C2D3] lg:text-base">{typeof description === "string" ? <WaveText text={description} /> : description}</div>
        <div data-reveal-item className="max-w-96 text-lg font-bold lg:text-3xl">{typeof title === "string" ? <WaveText text={title} /> : title}</div>
        {id === 2 && <GridGlobe />}
        {id === 3 && (
          <div className="mt-4 grid w-full grid-cols-2 gap-2 sm:max-w-sm" aria-label="Technology stack">
            {[...leftLists, ...rightLists].map((item) => (
              <span key={item} data-reveal-item className="rounded-lg bg-[#10132E] px-3 py-2 text-center text-xs sm:text-sm lg:text-base">
                <WaveText text={item} />
              </span>
            ))}
          </div>
        )}
        {id === 6 && (
          <div className="relative mt-2 w-full max-w-60 self-center">
            {/* Keep the celebration within the card and behind the usable copy button. */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0" aria-hidden="true">
              <Lottie options={defaultOptions} isStopped={!copied} height={160} width="100%" />
            </div>
            <MagicButton
              title={copied ? "Email is Copied!" : "Copy my email address"}
              icon={<IoCopyOutline />}
              position="left"
              handleClick={handleCopy}
              otherClasses="!bg-[#161A31] !px-3"
            />
            {copyError && <p role="alert" className="mt-2 text-sm text-white">Unable to copy the email. Please try again.</p>}
          </div>
        )}
      </ScrollReveal>
    </div>
  );
};
