"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="flex flex-col justify-center items-center h-screen text-center px-6">
      <motion.h1
        className="text-5xl font-bold mb-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Hi, I'm <span className="text-blue-600">Shahadath </span>
      </motion.h1>
      <motion.p
        className="text-lg text-gray-700 max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        I am Shahadath web developer and designer 
      </motion.p>
    </section>
  );
}
