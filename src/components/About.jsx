import { motion } from "framer-motion";
import profile from "../assets/Rajneesh.png";

export default function About() {
  return (
    <section id="about" className="bg-[#050505] text-white py-28 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src={profile}
            alt="Rajneesh"
            className="rounded-3xl w-full max-w-md mx-auto"
          />
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[5px] text-purple-400 mb-4">
            About Me
          </p>

          <h2 className="text-5xl font-black leading-tight">
            Building software
            <br />
            that creates impact.
          </h2>

          <p className="text-gray-400 mt-8 leading-8 text-lg">
            I'm a motivated Computer Science Engineering student at Chandigarh University 
            with strong knowledge of Data Structures, Algorithms, and Machine Learning.
            <br /><br />
            Experienced in developing real-time systems, AI-based solutions, and mobile applications. 
            Currently building a Women Safety application with SOS and real-time alert systems. 
            I am passionate about solving real-world problems and building scalable software solutions.
          </p>

        </motion.div>

      </div>
    </section>
  );
}