import { motion } from "framer-motion";

export default function StoryIntro() {
  return (
    <section className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-5xl text-center"
      >
        <h2 className="text-5xl md:text-7xl xl:text-8xl font-black leading-tight tracking-tight text-white">
          Every great solution
          <br />
          starts with a
          <span className="text-purple-500"> real problem.</span>
        </h2>
      </motion.div>
    </section>
  );
}