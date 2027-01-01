"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

// A failed opt-in provider image returns to the clearly labeled local demo.
export default function StatsImage({ src, alt, fallback }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="w-full"><p role="status" className="mb-3 text-sm text-accent">Live data unavailable — showing demo data.</p>{fallback}</div>;
  return <img className="w-full h-auto" src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}
