"use client";

import { ScrollReveal, WaveText } from "./ui/ScrollReveal";
import React from "react";
import Image from "next/image";

import { companies, testimonials } from "@/data";
import { InfiniteMovingCards } from "./ui/InfiniteCards";

/**
 * Testimonials section: horizontally scrolling quote cards plus a row of company logos.
 */
const Clients = () => {
  return (
    <section id="testimonials" className="py-20">
      <ScrollReveal staggerItems>
        <h1 className="heading">
        <span data-reveal-item className="inline-block"><WaveText text="Kind words from" /></span>{" "}<span data-reveal-item className="inline-block text-purple"><WaveText text="satisfied clients" /></span>
      </h1>
      </ScrollReveal>

      <div className="flex flex-col items-center max-lg:mt-10">
        <div
          // remove bg-white dark:bg-black dark:bg-grid-white/[0.05], h-[40rem] to 30rem , md:h-[30rem] are for the responsive design
          className="h-[50vh] md:h-[30rem] rounded-md flex flex-col antialiased  items-center justify-center relative overflow-hidden"
        >
          <ScrollReveal staggerItems>
            <InfiniteMovingCards
              items={testimonials}
              direction="right"
              speed="slow"
            />
          </ScrollReveal>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-16 max-lg:mt-10">
          {companies.map((company) => (
            <React.Fragment key={company.id}>
              <ScrollReveal delay={(company.id % 5) * 0.05}>
              <div data-reveal-item className="flex md:max-w-60 max-w-32 gap-2">
                <Image
                  src={company.img}
                  alt={company.name}
                  width={40}
                  height={40}
                  className="md:w-10 w-5"
                />
                <Image
                  src={company.nameImg}
                  alt={company.name}
                  width={company.id === 4 || company.id === 5 ? 100 : 150}
                  height={40}
                  className="md:w-24 w-20"
                />
              </div>
              </ScrollReveal>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
