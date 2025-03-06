"use client"; // Required for Framer Motion in Next.js 13+ App Router

import { motion } from "framer-motion";

export default function BlogPost({ title, content, image }) {
  return (
    <motion.div
      className="bg-white shadow-lg rounded-xl p-6 mb-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      {image && <img src={image} alt={title} className="w-20 h-20 mb-4" />}
      <p className="text-gray-700">{content}</p>
    </motion.div>
  );
}
