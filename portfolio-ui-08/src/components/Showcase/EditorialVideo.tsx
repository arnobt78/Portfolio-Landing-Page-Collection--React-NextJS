"use client";
import { useEffect, useRef } from "react";
export default function EditorialVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (
        visible &&
        !media.matches &&
        !document.hidden &&
        !(navigator as Navigator & { connection?: { saveData?: boolean } })
          .connection?.saveData
      )
        video.play().catch(() => {});
      else if (!video.paused) video.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: "100px" },
    );
    observer.observe(video);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      if (!video.paused) video.pause();
    };
  }, []);
  return (
    <video
      ref={ref}
      poster="/images/editorial-collage.jpg"
      muted
      playsInline
      loop
      preload="none"
      aria-hidden="true"
    >
      <source src="/images/editorial-motion.mp4" type="video/mp4" />
    </video>
  );
}
