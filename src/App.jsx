import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Journey from "./sections/Journey";
import Contact from "./sections/Contact";

function App() {
  return (
    <main className="bg-[#08090A] text-white min-h-screen">
      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Journey />

      <Contact />

      <Footer />
    </main>
  );
}

export default App;
