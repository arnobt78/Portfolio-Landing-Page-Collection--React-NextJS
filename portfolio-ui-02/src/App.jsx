/**
 * Root App component - composes all portfolio sections in a single-page layout.
 * Sections use anchor links (#home, #about, etc.) for smooth scroll navigation.
 */
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import Testimonial from "./sections/Testimonial";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import ScrollChoreography from "./components/ScrollChoreography";

const App = () => {
  return (
    <div className="container mx-auto max-w-7xl">
      <ScrollChoreography />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experiences />
      <Testimonial />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
