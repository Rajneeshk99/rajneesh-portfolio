import { motion } from "framer-motion";

export default function SOS() {
  return (
    <section className="min-h-screen bg-[#050505] flex items-center justify-center">

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative"
      >
        {/* Phone */}
        <div className="w-[340px] h-[690px] bg-[#0d0d0d] rounded-[45px] border border-white/10 shadow-2xl overflow-hidden">

          {/* Status Bar */}
          <div className="h-14 flex items-center justify-center text-gray-400 text-sm">
            9:41
          </div>

          {/* App Title */}
          <div className="text-center mt-4">
            <h2 className="text-white text-2xl font-bold">
              Women Safety
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Emergency Assistance
            </p>
          </div>

          {/* SOS Button */}
          <div className="flex justify-center mt-20">

            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                boxShadow: [
                  "0 0 0px rgba(168,85,247,0.4)",
                  "0 0 40px rgba(168,85,247,0.8)",
                  "0 0 0px rgba(168,85,247,0.4)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="w-44 h-44 rounded-full bg-purple-600 flex items-center justify-center"
            >
              <span className="text-white text-5xl font-black">
                SOS
              </span>
            </motion.div>

          </div>

          {/* Bottom Text */}
          <div className="text-center mt-16 px-8">

            <p className="text-gray-400">
              Press once to instantly notify
              your emergency contacts and
              share your live location.
            </p>

          </div>

        </div>

      </motion.div>

    </section>
  );
}