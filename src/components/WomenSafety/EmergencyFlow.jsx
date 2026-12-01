import { motion } from "framer-motion";

const steps = [
  {
    title: "SOS Button Pressed",
    description: "The user taps the emergency button instantly.",
    icon: "🚨",
  },
  {
    title: "GPS Activated",
    description: "The device captures the live location.",
    icon: "📍",
  },
  {
    title: "Emergency Contacts Alerted",
    description: "Trusted contacts receive the emergency notification.",
    icon: "📞",
  },
  {
    title: "Help Is On The Way",
    description: "The user's location is continuously shared until help arrives.",
    icon: "🛡️",
  },
];

export default function EmergencyFlow() {
  return (
    <section className="bg-[#050505] text-white py-28 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-5xl md:text-7xl font-black text-center"
        >
          Emergency Flow
        </motion.h2>

        <p className="text-center text-gray-400 mt-6 mb-20 text-xl">
          Every second counts. Here's what happens after one tap.
        </p>

        <div className="space-y-10">

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .7 }}
              className="flex gap-6 items-start bg-[#101010] border border-white/10 rounded-3xl p-8"
            >
              <div className="text-5xl">
                {step.icon}
              </div>

              <div>
                <h3 className="text-3xl font-bold">
                  {step.title}
                </h3>

                <p className="text-gray-400 mt-3 leading-7">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}