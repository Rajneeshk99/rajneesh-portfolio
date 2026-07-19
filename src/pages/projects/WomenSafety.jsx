import Navbar from "../../components/Navbar";

import Hero from "../../components/WomenSafety/hero";
import Problem from "../../components/WomenSafety/Problem";
import Solution from "../../components/WomenSafety/Solution";
import EmergencyFlow from "../../components/WomenSafety/EmergencyFlow";
import Architecture from "../../components/WomenSafety/Architecture";
import Results from "../../components/WomenSafety/Results";
import Map from "../../components/WomenSafety/Map";
import Features from "../../components/WomenSafety/Features";
import TechStack from "../../components/WomenSafety/TechStack";
import Phone from "../../components/WomenSafety/Phone";
import SOS from "../../components/WomenSafety/SOS";
import Footer from "../../components/Footer";

export default function WomenSafety() {
  return (
    <>
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <EmergencyFlow />
      <Features />
      <Architecture />
      <Results />
      <Phone />
      <SOS />
      <Map />
      <TechStack />
      <Footer />
    </>
  );
}