import { Fragment } from "react";

/** Preserve readable text and natural spaces while enabling per-word reveals. */
export function WaveText({ text }: { text: string }) {
  return text.split(/(\s+)/).map((part, index) =>
    /^\s+$/.test(part) ? part : <Fragment key={index}><span data-wave-word="" className="inline-block">{part}</span></Fragment>,
  );
}
