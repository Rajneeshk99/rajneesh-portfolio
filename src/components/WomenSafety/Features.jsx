import { motion } from "framer-motion";

const features = [
  {
    icon: "🚨",
    title: "One-Tap SOS",
    description:
      "Instantly notifies emergency contacts with critical information and location.",
  },
  {
    icon: "📊",
    title: "Risk Level Monitoring",
    description:
      "Real-time tracking of safety status categorized into Safe, Caution, and Danger.",
  },
  {
    icon: "🗺️",
    title: "Safe Zones & Tracking",
    description:
      "Designated Safe Zones and detailed SOS history tracking for personal safety.",
  },
  {
    icon: "💾",
    title: "Offline Storage",
    description:
      "Ensures critical functionality and data storage using AsyncStorage even without internet.",
  },
];

export default function Features() {
  return (
    <section className="bg-[#050505] text-white">
      {features.map((feature) => (
        <section
          key={feature.title}
          className="min-h-screen flex items-center justify-center px-8 border-b border-white/10"
        >
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="max-w-4xl text-center"
          >
            <div className="text-7xl mb-8">
              {feature.icon}
            </div>

            <h2 className="text-6xl font-black">
              {feature.title}
            </h2>

            <p className="mt-8 text-xl text-gray-400 leading-8">
              {feature.description}
            </p>
          </motion.div>
        </section>
      ))}
    </section>
  );
}