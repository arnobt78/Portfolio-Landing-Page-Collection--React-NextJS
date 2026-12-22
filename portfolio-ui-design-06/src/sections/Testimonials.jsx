import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "John Doe is one of the most talented engineers I've worked with. His attention to detail and ability to translate complex requirements into elegant solutions is remarkable.",
    author: "Sarah Chen",
    role: "CTO, Tech Innovators Inc.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Working with John Doe was a game-changer for our project. He delivered ahead of schedule with code quality that set a new standard for our team.",
    author: "Michael Rodriguez",
    role: "Product Manager, Digital Solutions",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
  {
    quote:
      "John Doe's expertise in React and TypeScript helped us rebuild our entire frontend in record time. His architectural decisions continue to pay dividends.",
    author: "Emily Watson",
    role: "Engineering Lead, StartUp Labs",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Not only is John Doe technically brilliant, but he's also a fantastic communicator and team player. He elevated everyone around him.",
    author: "David Kim",
    role: "CEO, Innovation Hub",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
];

/** Carousel: activeIdx state, next/previous wrap with modulo so it cycles. Dots and arrows update activeIdx. */
export const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (!window.matchMedia) return true;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    return typeof preference.addEventListener !== "function" || preference.matches;
  });
  const [announcement, setAnnouncement] = useState("");
  const sectionRef = useRef(null);
  const activeTouches = useRef(new Set());

  useEffect(() => {
    // Track card touches until they end, including when a finger moves off the card.
    const endTouches = (event) => {
      for (const touch of Array.from(event.changedTouches)) activeTouches.current.delete(touch.identifier);
      if (activeTouches.current.size === 0) setTouching(false);
    };
    document.addEventListener("touchend", endTouches);
    document.addEventListener("touchcancel", endTouches);
    return () => {
      document.removeEventListener("touchend", endTouches);
      document.removeEventListener("touchcancel", endTouches);
    };
  }, []);

  useEffect(() => {
    if (typeof window.IntersectionObserver !== "function") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    if (!window.matchMedia) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof preference.addEventListener !== "function") return;
    const onChange = (event) => setReducedMotion(event.matches);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || hovered || focused || touching || !inView || !pageVisible) return;
    const timer = window.setTimeout(() => setActiveIdx((index) => (index + 1) % testimonials.length), 4000);
    return () => window.clearTimeout(timer);
  }, [activeIdx, reducedMotion, hovered, focused, touching, inView, pageVisible]);

  const selectTestimonial = (index) => {
    const nextIndex = (index + testimonials.length) % testimonials.length;
    setActiveIdx(nextIndex);
    setAnnouncement(`Testimonial ${nextIndex + 1} of ${testimonials.length}: ${testimonials[nextIndex].author}`);
  };

  const next = () => {
    selectTestimonial(activeIdx + 1);
  };

  const previous = () => {
    selectTestimonial(activeIdx - 1);
  };
  return (
    <section ref={sectionRef} id="testimonials" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2
       w-[800px] h-[800px] bg-primary/5
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />
      <div
        className="container mx-auto
      px-6 relative z-10"
      >
        {/* Section Header */}
        <div
          className="text-center max-w-3xl
        mx-auto mb-16"
        >
          <span
            className="text-secondary-foreground
          text-sm font-medium tracking-wider
          uppercase reveal-on-scroll"
          >
            What People Say
          </span>
          <h2
            className="text-4xl md:text-5xl
          font-bold mt-4 mb-6 reveal-on-scroll
          animation-delay-100 text-secondary-foreground"
          >
            Kind words from{" "}
            <span
              className="font-serif italic
            font-normal text-white"
            >
              amazing people.
            </span>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div
          className="max-w-4xl mx-auto"
          onFocusCapture={(event) => setFocused(event.target.matches(":focus-visible"))}
          onPointerDownCapture={() => setFocused(false)}
          onKeyDownCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}
        >
          <div className="relative">
            {/* Main Testimonial */}
            <div
              className="glass p-8 rounded-3xl md:p-12 glow-border reveal-on-scroll animation-delay-200"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(true);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") setHovered(false);
              }}
              onTouchStart={(event) => {
                for (const touch of Array.from(event.changedTouches)) activeTouches.current.add(touch.identifier);
                setTouching(true);
              }}
            >
              <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <Quote className="w-6 h-6 text-primary-foreground" />
              </div>

              {/* Overlapping grid items reserve room for the longest quote at the current width. */}
              <div className="grid" aria-live="off">
                {testimonials.map((testimonial, idx) => (
                  <div
                    key={testimonial.author}
                    aria-hidden={idx !== activeIdx}
                    className={`col-start-1 row-start-1 ${idx === activeIdx ? "testimonial-swap" : "invisible pointer-events-none"}`}
                  >
                    <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
                      "{testimonial.quote}"
                    </blockquote>

                    <div className="flex items-center gap-4">
                      {idx === activeIdx ? (
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.author}
                          className="w-14 h-14 shrink-0 rounded-full object-cover ring-2 ring-primary/20"
                        />
                      ) : (
                        <span className="w-14 h-14 shrink-0" />
                      )}
                      <div>
                        <div className="font-semibold">{testimonial.author}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                type="button"
                aria-label="Previous testimonial"
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                onClick={previous}
              >
                <ChevronLeft />
              </button>

              <div className="relative flex">
                {/* Fixed-width controls let the active indicator move without shifting the arrows. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1/2 h-2 w-8 rounded-full bg-primary transition-transform duration-300 ease-in-out"
                  style={{ transform: `translate(${activeIdx * 100}%, -50%)` }}
                />
                {testimonials.map((_, idx) => (
                  <button
                    key={testimonials[idx].author}
                    type="button"
                    aria-label={`Show testimonial ${idx + 1}`}
                    aria-pressed={idx === activeIdx}
                    onClick={() => selectTestimonial(idx)}
                    className="relative w-8 h-6 flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span aria-hidden="true" className={`h-2 w-2 rounded-full bg-muted-foreground/30 ${idx === activeIdx ? "opacity-0" : ""}`} />
                  </button>
                ))}
              </div>

              <button
                type="button"
                aria-label="Next testimonial"
                onClick={next}
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              >
                <ChevronRight />
              </button>
            </div>
            <p className="sr-only" role="status">{announcement}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
