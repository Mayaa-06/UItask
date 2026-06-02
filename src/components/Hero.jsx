import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          className="p-4"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Great design is invisible
          </h1>

          <p className="mt-6 text-gray-600 max-w-md">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Voluptates, officia. Lorem ipsum dolor sit amet consectetur.
          </p>

          <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300">
            Get Started
          </button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
            alt="office"
            className="w-full rounded-2xl shadow-lg hover:scale-105 transition-all duration-500"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;