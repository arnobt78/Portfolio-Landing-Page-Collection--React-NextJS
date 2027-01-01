"use client";
import ProjectLayout from "./ProjectLayout";
import ViewportReveal from "../ViewportReveal";

// Renders projects from data.js (or any array of { name, description, date, demoLink })
const ProjectList = ({ projects }) => {
  return (
    <div
      className="w-full max-w-auto  xl:max-w-4xl px-4 mx-auto lg:px-16 space-y-6 md:space-y-8 flex flex-col items-center"
    >
      {projects.map((project, index) => {
        return <ViewportReveal className="w-full" delay={(index % 4) * 70} key={project.name}><ProjectLayout {...project} /></ViewportReveal>;
      })}
    </div>
  );
};

export default ProjectList;
