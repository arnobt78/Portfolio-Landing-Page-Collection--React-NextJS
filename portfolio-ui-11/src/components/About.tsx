/**
 * About section. Uses .title and .para for GSAP split-text scroll animations (see splitText.ts).
 */
import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I turn curious ideas into thoughtful digital experiences, bringing
          design, code and motion together with care for the people using them.
        </p>
      </div>
    </div>
  );
};

export default About;
