import { ScrollReveal, WaveText } from "./ui/ScrollReveal";
import { FaLocationArrow } from "react-icons/fa6";
import Image from "next/image";

import { contactEmail, socialMedia } from "@/data";
import MagicButton from "./MagicButton";

/**
 * Contact section: CTA heading, email button, copyright, and social icons from data.
 */
const Footer = () => {
  return (
    <footer className="w-full pt-20 pb-10" id="contact">
      {/* background grid */}
      <div className="w-full absolute left-0 -bottom-72 min-h-96">
        <Image
          src="/footer-grid.svg"
          alt="grid"
          fill
          className="w-full h-full opacity-50 "
        />
      </div>

      <div className="flex flex-col items-center">
        <ScrollReveal staggerItems>
        <h1 className="heading lg:max-w-[45vw]">
          <span data-reveal-item className="inline-block"><WaveText text="Ready to take" /></span>{" "}<span data-reveal-item className="inline-block text-purple"><WaveText text="your" /></span>{" "}<span data-reveal-item className="inline-block"><WaveText text="digital" /></span>{" "}<span data-reveal-item className="inline-block"><WaveText text="presence" /></span>{" "}<span data-reveal-item className="inline-block"><WaveText text="to the next" /></span>{" "}<span data-reveal-item className="inline-block"><WaveText text="level?" /></span>
        </h1>
      </ScrollReveal>
        <ScrollReveal delay={0.06}>
        <p data-reveal-item className="text-white-200 md:mt-10 my-5 text-center">
          <WaveText text="Reach out to me today and let's discuss how I can help you achieve your goals." />
        </p>
        </ScrollReveal>
        <a href={`mailto:${contactEmail}`}>
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
      </div>
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center">
        <ScrollReveal>
        <p data-reveal-item className="md:text-base text-sm md:font-normal font-light">
          <WaveText text="Copyright © 2026 John Doe" />
        </p>
        </ScrollReveal>

        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia.map((info) => (
            <div
              key={info.id}
              className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300"
            >
              <Image src={info.img} alt="icons" width={20} height={20} />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
