import { motion } from "framer-motion";

const stats = [
  {
    value: "1 Tap",
    label: "Emergency Activation",
  },
  {
    value: "Real-Time",
    label: "Location Sharing",
  },
  {
    value: "24/7",
    label: "Emergency Support Concept",
  },
  {
    value: "Safety First",
    label: "Designed for Quick Response",
  },
];

export default function Results() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center">
      <div className="max-w-7xl mx-auto px-8 w-full">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center"
        >
          Project Impact
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 mt-8 text-xl"
        >
          A concept focused on improving emergency response through technology.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 mt-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-[#101010] border border-white/10 rounded-3xl p-10 text-center"
            >
              <h3 className="text-5xl font-black text-purple-400">
                {stat.value}
              </h3>

              <p className="text-gray-400 mt-4">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}