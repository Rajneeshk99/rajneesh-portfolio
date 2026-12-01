import { motion } from "framer-motion";

export default function Phone() {
  return (
    <section className="min-h-screen bg-[#050505] flex items-center justify-center overflow-hidden">

      <motion.div
        initial={{ y: 350, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        viewport={{ once: true }}
        className="relative"
      >
        {/* Purple Glow */}
        <div className="absolute inset-0 blur-[120px] bg-purple-600/20 rounded-full scale-125"></div>

        {/* Phone */}
        <div className="relative w-[340px] h-[690px] rounded-[45px] border border-white/10 bg-[#0c0c0c] shadow-2xl">

          {/* Dynamic Island */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full"></div>

          {/* Screen */}
          <div className="absolute inset-4 rounded-[35px] bg-[#111111] flex items-center justify-center">

            <h2 className="text-4xl font-bold text-white">
              Women Safety
            </h2>

          </div>

        </div>

      </motion.div>

    </section>
  );
}