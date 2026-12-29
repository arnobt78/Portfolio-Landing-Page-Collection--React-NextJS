/**
 * Career / experience timeline. Animated via GSAP in GsapScroll.ts (career timeline).
 */
import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <p className="career-demo-note">Illustrative milestones for this portfolio demo.</p>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Explore</h4>
                <h5>Learn and experiment</h5>
              </div>
              <h3>01</h3>
            </div>
            <p>
              Explore new tools and ideas through experiments, curiosity and
              an ongoing love of learning.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Build</h4>
                <h5>Make ideas tangible</h5>
              </div>
              <h3>02</h3>
            </div>
            <p>
              Turn sketches into responsive projects that balance visual
              character with practical functionality.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Refine</h4>
                <h5>Keep improving</h5>
              </div>
              <h3>03</h3>
            </div>
            <p>
              Test, improve and polish the small details that make digital
              experiences feel clear and engaging.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
