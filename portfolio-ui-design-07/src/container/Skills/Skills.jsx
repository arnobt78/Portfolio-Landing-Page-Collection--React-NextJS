import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Tooltip } from "react-tooltip";
import { useMotionPreference } from "../../hooks/useMotionPreference";
import Reveal from "../../components/Reveal";
import { images } from "../../constants";

import { AppWrap, MotionWrap } from "../../wrapper";
import { urlFor, client } from "../../client";
import "./Skills.scss";

// Skills + experience timeline: skills grid (icon, name) and year-based experience list with tooltips (react-tooltip).
const Skills = () => {
  const [experiences, setExperiences] = useState([]);
  const [skills, setSkills] = useState([]);
  const reduced = useMotionPreference();

  useEffect(() => {
    const query = '*[_type == "experiences"]';
    const skillsQuery = '*[_type == "skills"]';
    client.fetch(query).then((data) => {
      setExperiences(data);
    });
    client.fetch(skillsQuery).then((data) => {
      setSkills(data);
    });
  }, []);

  return (
    <>
      <Reveal><h2 className="head-text">Skills &amp; <span>Experiences</span></h2></Reveal>

      <div className="app__skills-container">
        <motion.div className="app__skills-list">
          {skills.map((skill, index) => (
            <Reveal className="app__skills-item app__flex" key={skill.name} index={index % 5} direction={index % 2 ? "right" : "left"}>
              <div
                className="app__flex"
                style={{ backgroundColor: skill.bgColor }}
              >
                <img src={urlFor(skill.icon)} alt={skill.name} onError={(event) => { if (event.currentTarget.getAttribute('src') !== images.api) event.currentTarget.setAttribute('src', images.api); }} />
              </div>
              <p className="p-text">{skill.name}</p>
            </Reveal>
          ))}
        </motion.div>
        <div className="app__skills-exp">
          {experiences.map((experience, index) => (
            <Reveal className="app__skills-exp-item" key={experience.year} index={index} direction="right">
              <div className="app__skills-exp-year">
                <p className="bold-text">{experience.year}</p>
              </div>
              <motion.div className="app__skills-exp-works">
                {experience.works.map((work) => (
                  <React.Fragment key={work.name}>
                    {/* Tooltip shows work.desc on hover; Tooltip component must have matching id. */}
                    <motion.div
                      whileInView={!reduced && window.IntersectionObserver ? { opacity: [0, 1] } : undefined}
                      transition={{ duration: 0.5 }}
                      className="app__skills-exp-work"
                      data-tooltip-id={work.name}
                      data-tooltip-content={work.desc}
                    >
                      <h4 className="bold-text">{work.name}</h4>
                      <p className="p-text">{work.company}</p>
                    </motion.div>
                    <Tooltip id={work.name} className="skills-tooltip" />
                  </React.Fragment>
                ))}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
};

export default AppWrap(
  MotionWrap(Skills, "app__skills"),
  "skills",
  "app__whitebg",
);
