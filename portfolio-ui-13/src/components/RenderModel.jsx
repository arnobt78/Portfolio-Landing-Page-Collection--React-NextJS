"use client";
import { Canvas } from "@react-three/fiber";
import clsx from "clsx";
import dynamic from "next/dynamic";
import React, { Suspense, useEffect, useState } from "react";

// Keep browser-only model imports inside a client component for Next.js App Router.
const models = {
  wizard: dynamic(() => import("@/components/models/Wizard"), { ssr: false }),
  hat: dynamic(() => import("@/components/models/HatModel"), { ssr: false }),
  staff: dynamic(() => import("@/components/models/Staff"), { ssr: false }),
};

// Decorative graphics must not take the portfolio content down if WebGL or an asset fails.
class ModelErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}

// Wrapper for Three.js Canvas: supplies local scene lighting and renders the selected model.
const RenderModel = ({ model, className }) => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const Model = models[model];

  useEffect(() => {
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!preference) return;
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener?.("change", update);
    return () => preference.removeEventListener?.("change", update);
  }, []);

  if (!Model) return null;

  return (
    <ModelErrorBoundary key={model}>
      <Canvas
        className={clsx("w-screen h-screen -z-10 relative", className)}
        shadows={false}
        dpr={[1, 2]}
        frameloop={reducedMotion ? "demand" : "always"}
        fallback={null}
        aria-hidden="true"
      >
        <Suspense fallback={null}><Model /></Suspense>
        {/* Local lights avoid an external HDR request and keep the models illuminated offline. */}
        <ambientLight intensity={1.4} />
        <directionalLight position={[4, 8, 5]} intensity={2} />
        <directionalLight position={[-4, 2, -3]} intensity={0.6} />
      </Canvas>
    </ModelErrorBoundary>
  );
};

export default RenderModel;
