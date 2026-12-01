import { motion } from "framer-motion";
<<<<<<< HEAD
import rajneeshPhoto from "../assets/Rajneesh.png";
import { GraduationCap, Compass, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 md:py-24 bg-white border-t border-[#e8eaed]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Portrait & University Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
=======
import { personalInfo } from "../data/portfolio";
import rajneeshPhoto from "../assets/Rajneesh.png";
import { GraduationCap, Award, Compass, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white border-t border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Asset */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[340px]">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              <div className="relative rounded-[24px] overflow-hidden bg-white border border-[#dadce0] shadow-[0_4px_24px_rgba(60,64,67,0.06)] aspect-[4/4.8]">
                <img
                  src={rajneeshPhoto}
                  alt="Rajneesh Kumar"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>

<<<<<<< HEAD
=======
              {/* Verified Badge Tag */}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              <div className="mt-4 p-4 rounded-xl bg-[#f8f9fa] border border-[#e8eaed] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0">
                  <GraduationCap size={18} />
                </div>
<<<<<<< HEAD
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#202124]">
                    Chandigarh University
                  </p>
                  <p className="text-[11px] text-[#5f6368]">
                    Computer Science &amp; Engineering
                  </p>
=======
                <div>
                  <p className="text-xs font-semibold text-[#202124]">Chandigarh University</p>
                  <p className="text-[11px] text-[#5f6368]">Computer Science & Engineering</p>
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Narrative */}
          <motion.div
<<<<<<< HEAD
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
              About Me
            </span>

            <h2 className="mt-4 heading-section font-black text-[#202124]">
              Driven by curiosity, grounded in software engineering.
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-[#5f6368] leading-relaxed">
              <p>
                I&apos;m a Computer Science &amp; Engineering student at{" "}
                <strong className="text-[#202124] font-semibold">
                  Chandigarh University
                </strong>
                , driven by a passion for technology, innovation, and building
                solutions that address real-world challenges. My interests span
                software development, Artificial Intelligence, full-stack
                engineering, automation testing, and IoT.
              </p>

              <p>
                I enjoy turning ideas into functional products. From developing{" "}
                <strong className="text-[#202124] font-semibold">
                  OMEGA ENERGY
                </strong>
                , a full-stack e-commerce experience, and building Cypress-based
                automation for{" "}
                <strong className="text-[#202124] font-semibold">CUIMS</strong>,
                to working on AI-powered systems and embedded engineering
                projects, I explore technology from multiple perspectives.
              </p>

              <p>
                Beyond coding, I actively participate in technical events and
                innovation-driven experiences, including national-level
                hackathons such as{" "}
                <strong className="text-[#202124] font-semibold">
                  Zinnovatio 4.0
                </strong>{" "}
                and{" "}
                <strong className="text-[#202124] font-semibold">
                  SAP HackFest &apos;26
                </strong>
                . Serving as a{" "}
                <strong className="text-[#202124] font-semibold">
                  Class Representative
                </strong>{" "}
                has also strengthened my leadership, collaboration,
                communication, and sense of responsibility.
              </p>

              <p>
                I believe great engineering is about more than writing code—it&apos;s
                about curiosity, continuous learning, solving meaningful
                problems, and building technology that creates impact.
=======
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full">
              About Me
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight leading-tight">
              Driven by curiosity, grounded in software engineering.
            </h2>

            <div className="mt-6 space-y-4 text-base text-[#5f6368] leading-relaxed">
              <p>
                I’m a Computer Science & Engineering student at <strong className="text-[#202124] font-semibold">Chandigarh University</strong>, driven by a passion for technology, innovation, and building solutions that address real-world challenges. My interests span software development, Artificial Intelligence, full-stack engineering, automation testing, and IoT.
              </p>

              <p>
                I enjoy turning ideas into functional products. From developing <strong className="text-[#202124] font-semibold">OMEGA ENERGY</strong>, a full-stack e-commerce experience, and building Cypress-based automation for <strong className="text-[#202124] font-semibold">CUIMS</strong>, to working on AI-powered systems and embedded engineering projects, I explore technology from multiple perspectives.
              </p>

              <p>
                Beyond coding, I actively participate in technical events and innovation-driven experiences, including national-level hackathons such as <strong className="text-[#202124] font-semibold">Zinnovatio 4.0</strong> and <strong className="text-[#202124] font-semibold">SAP HackFest ’26</strong>. Serving as a <strong className="text-[#202124] font-semibold">Class Representative</strong> has also strengthened my leadership, collaboration, communication, and sense of responsibility.
              </p>

              <p>
                I believe great engineering is about more than writing code—it’s about curiosity, continuous learning, solving meaningful problems, and building technology that creates impact.
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              </p>
            </div>

            {/* Quick Strengths Row */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#f1f3f4]">
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0 mt-0.5">
                  <Lightbulb size={16} />
                </span>
                <div>
<<<<<<< HEAD
                  <h3 className="text-sm font-bold text-[#202124]">
                    Problem-First Mindset
                  </h3>
                  <p className="text-xs text-[#5f6368] mt-0.5">
                    Focusing on why the system is needed before selecting tools.
                  </p>
=======
                  <h4 className="text-sm font-bold text-[#202124]">Problem-First Mindset</h4>
                  <p className="text-xs text-[#5f6368] mt-0.5">Focusing on why the system is needed before selecting tools.</p>
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0 mt-0.5">
                  <Compass size={16} />
                </span>
                <div>
<<<<<<< HEAD
                  <h3 className="text-sm font-bold text-[#202124]">
                    Continuous Learning
                  </h3>
                  <p className="text-xs text-[#5f6368] mt-0.5">
                    Expanding into distributed systems, AI automation, and cloud
                    tooling.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
=======
                  <h4 className="text-sm font-bold text-[#202124]">Continuous Learning</h4>
                  <p className="text-xs text-[#5f6368] mt-0.5">Expanding into distributed systems, AI automation, and cloud tooling.</p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>

>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
      </div>
    </section>
  );
}
