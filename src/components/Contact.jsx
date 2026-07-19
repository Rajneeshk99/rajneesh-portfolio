import { motion } from "framer-motion";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#050505] text-white py-28 px-6 md:px-8 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.35em] text-purple-400 mb-4">
            Contact
          </p>
          <h2 className="text-4xl lg:text-6xl font-black leading-tight max-w-2xl">
            Let&apos;s build something useful together.
          </h2>
          <p className="text-gray-400 mt-4 text-lg">
            Chandigarh, India
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-col sm:flex-row flex-wrap gap-4"
        >
          <a
            href="https://github.com/Rajneeshk99"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit rounded-full border border-white/15 px-6 py-3 text-sm uppercase tracking-[0.25em] text-gray-200 hover:border-purple-400 hover:text-purple-300 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/rajneesh-kumar-80841b353/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit rounded-full border border-white/15 px-6 py-3 text-sm uppercase tracking-[0.25em] text-gray-200 hover:border-purple-400 hover:text-purple-300 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300"
          >
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
