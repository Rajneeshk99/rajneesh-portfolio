import { motion } from "framer-motion";

const architecture = [
  {
    title: "📱 Mobile App",
    description: "User presses the SOS button from the application.",
  },
  {
    title: "📍 GPS Location",
    description: "The device fetches the user's live location instantly.",
  },
  {
    title: "☁️ Backend Service",
    description: "Processes emergency requests securely.",
  },
  {
    title: "📞 Emergency Contacts",
    description: "Selected contacts receive alerts with live location.",
  },
  {
    title: "🚑 Emergency Response",
    description: "Help can reach the user using shared location data.",
  },
];

export default function Architecture() {
  return (
    <section className="min-h-screen bg-[#050505] text-white py-32 px-6">
      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-6xl font-black text-center"
        >
          System Architecture
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 mt-6 mb-20 text-xl"
        >
          From one tap to emergency response.
        </motion.p>

        <div className="space-y-10">
          {architecture.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="text-center"
            >
              <div className="bg-[#111] border border-purple-500/20 rounded-3xl p-8">
                <h3 className="text-3xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-gray-400">
                  {item.description}
                </p>
              </div>

              {index !== architecture.length - 1 && (
                <div className="text-purple-400 text-4xl my-6">
                  ↓
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}