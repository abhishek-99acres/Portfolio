import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import WorkExperience from "./components/WorkExperience";
import Achievements from "./components/achievement";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer";
import useActiveSection from "./hooks/useActiveSection";

// const App = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const activeSection = useActiveSection();

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//       <Navbar
//         activeSection={activeSection}
//         isMenuOpen={isMenuOpen}
//         setIsMenuOpen={setIsMenuOpen}
//       />
//       <Hero />
//       <About />
//       <Skills />
//       <Projects />
//       <Contact />
//       <Chatbot />
//       <Footer />
//     </div>
//   );
// };

// export default App;

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeSection = useActiveSection();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />
      <Hero />
      <About />
      <WorkExperience />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />
      <Chatbot />
      <Footer />
    </div>
  );
};

export default App;
