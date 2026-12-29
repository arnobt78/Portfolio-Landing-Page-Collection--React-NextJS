import useReducedMotion from "../hooks/useReducedMotion";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";

export default function ProjectDetails({ title, description, subDescription, image, tags, href, closeModal }) {
  const dialogRef = useRef(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={dialogRef} aria-labelledby="project-dialog-title" onCancel={(event) => { event.preventDefault(); closeModal(); }}
      className="m-auto max-h-[90vh] w-[min(42rem,calc(100%-2rem))] overflow-y-auto rounded-2xl bg-midnight text-white backdrop:bg-black/70">
      <motion.div className="relative border shadow-sm rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
        <button type="button" onClick={closeModal} aria-label="Close project details"
          className="absolute p-2 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-500">
          <img src="assets/close.svg" className="w-6 h-6" alt="" />
        </button>
        <img src={image} alt={title} className="w-full rounded-t-2xl" />
        <div className="p-5">
          <h2 id="project-dialog-title" className="mb-2 text-2xl font-bold text-white">{title}</h2>
          <p className="mb-3 font-normal text-neutral-400">{description}</p>
          {subDescription.map((text, index) => <p key={index} className="mb-3 font-normal text-neutral-400">{text}</p>)}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
            <div className="flex flex-wrap gap-3">
              {tags.map((tag) => <img key={tag.id} src={tag.path} alt={tag.name} className="rounded-lg size-10" />)}
            </div>
            {href ? <a href={href} className="inline-flex items-center gap-1 font-medium hover-animation">View Project <img src="assets/arrow-up.svg" className="size-4" alt="" /></a> : <span className="text-sm text-neutral-400">Demo project</span>}
          </div>
        </div>
      </motion.div>
    </dialog>
  );
}
