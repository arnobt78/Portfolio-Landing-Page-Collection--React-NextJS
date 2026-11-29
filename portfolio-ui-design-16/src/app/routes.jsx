import { Route, Routes } from "react-router-dom";
import withRouter from "../hooks/withRouter"
import { Home } from "../pages/home";
import { Portfolio } from "../pages/portfolio";
import { ContactUs } from "../pages/contact";
import { About } from "../pages/about";
import { Socialicons } from "../components/socialicons";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import { useRef } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

/** Each transition owns its DOM ref, so React 19 never needs findDOMNode. */
function RouteTransition({ location, reducedMotion, ...transitionProps }) {
  const nodeRef = useRef(null);
  return (
    <CSSTransition
      {...transitionProps}
      nodeRef={nodeRef}
      timeout={reducedMotion ? 0 : 160}
      classNames="page"
      unmountOnExit
    >
      <div ref={nodeRef}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="*" element={<Home />} />
      </Routes>
      </div>
    </CSSTransition>
  );
}

/** Route tree with page transitions. */
const AnimatedRoutes = withRouter(({ location }) => {
  const reducedMotion = useReducedMotion();
  return (
    <TransitionGroup>
      <RouteTransition key={location.key} location={location} reducedMotion={reducedMotion} />
    </TransitionGroup>
  );
});

/** Wraps animated routes and the global social icons strip. */
function AppRoutes() {
  return (
    <div className="s_c">
      <AnimatedRoutes />
      <Socialicons />
    </div>
  );
}

export default AppRoutes;
