import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StoryIntro from "../components/StoryIntro";
import FeaturedProjects from "../components/FeaturedProjects";
import Skills from "../components/Skills";
import Journey from "../components/Journey";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <StoryIntro />
      <FeaturedProjects />
      <Skills />
      <Journey />
      <About />
      <Contact />
      <Footer />
    </>
  );
}