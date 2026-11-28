import { useEffect } from "react";
import "./App.css";
import { initReveal } from "./reveal";
import { Intro } from "./components/Intro";
import { ScrollProgress } from "./components/ScrollProgress";
import { NavBar } from "./components/NavBar";
import { Banner } from "./components/Banner";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Achievements } from "./components/Achievements";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  // Start the scroll-reveal animations once the page has rendered
  useEffect(() => initReveal(), []);

  return (
    <div className="App">
      {/* First-visit intro: name reveal + loading line */}
      <Intro />
      <ScrollProgress />
      <NavBar />
      <main>
        <Banner />
        <About />
        <Experience />
        {/* Hidden automatically until certificates are added in data.js */}
        <Achievements />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
