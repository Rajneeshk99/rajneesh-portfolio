import { motion } from "framer-motion";

export default function Problem() {
  return (
    <section className="min-h-screen bg-[#050505] text-white flex items-center">
      <div className="max-w-6xl mx-auto px-8">

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="uppercase tracking-[6px] text-purple-400 mb-6"
        >
          The Problem
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black leading-tight"
        >
          It starts with
          <br />
          one ordinary evening.
        </motion.h2>

        <motion.div
          className="mt-12 space-y-8 text-xl text-gray-400 max-w-3xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
          >
            A woman is walking home alone.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            viewport={{ once: true }}
          >
            The streets become quieter.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            viewport={{ once: true }}
          >
            Something doesn't feel right.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            viewport={{ once: true }}
            className="text-white text-3xl font-bold"
          >
            Every second now matters.
          </motion.p>
        </motion.div>

      </div>
    </section>
  );
}