import { motion, useScroll, useSpring } from "framer-motion";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
       import ApiSandbox from "./components/ApiSandbox";

// import avatar from "../assets/govinda.png";


export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <>
      <Preloader />
      <CustomCursor />

      {/* Top Caramel Reading Progress Line */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "var(--primary)",
          transformOrigin: "0%",
          scaleX,
          zIndex: 2000,
          pointerEvents: "none",
        }}
      />

      <Navbar />
      <main>

<Hero />
<About />
<Projects />
<ApiSandbox />
<Skills />
<Testimonials />
<Contact />
      </main>
      <Footer />
    </>
  );
}