"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Replay on navigation without remounting a focused persistent control.
export default function useRouteEntrance() {
  const ref = useRef(null);
  const pathname = usePathname();
  useEffect(() => {
    const node = ref.current;
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!node?.animate || preference?.matches || node === document.activeElement) return;
    const animation = node.animate([{ opacity: 0, transform: "translateY(14px) scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(.22,1,.36,1)" });
    const cancel = () => animation.cancel();
    node.addEventListener("focus", cancel);
    preference?.addEventListener?.("change", cancel);
    return () => { cancel(); node.removeEventListener("focus", cancel); preference?.removeEventListener?.("change", cancel); };
  }, [pathname]);
  return ref;
}
