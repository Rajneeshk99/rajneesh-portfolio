import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Highlights from "../components/Highlights";
import FeaturedProjects from "../components/FeaturedProjects";
import Skills from "../components/Skills";
import About from "../components/About";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Certifications from "../components/Certifications";
import Organizations from "../components/Organizations";
import Platforms from "../components/Platforms";
import BeyondDev from "../components/BeyondDev";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <FeaturedProjects />
        <Skills />
        <About />
        <Experience />
        <Education />
        <Certifications />
        <Organizations />
        <Platforms />
        <BeyondDev />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
