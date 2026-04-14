"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function StorySection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section id="story" className="relative w-full min-h-screen py-32 bg-[#050510] flex items-center justify-center overflow-hidden">
      {/* Background with subtle glow */}
      <div className="absolute inset-0 bg-[url('/assets/Gemini_Generated_Image_d95fw1d95fw1d95f.png')] bg-cover bg-center opacity-20 mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Floating Particles/Skulls */}
      {isMounted && [...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white/10"
          initial={{
            y: Math.random() * 100 - 50,
            x: Math.random() * 100 - 50,
            rotate: 0,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [50, -50, 50],
            x: [-50, 50, -50],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: Math.random() * 10 + 15,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 80 + 10}%`,
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2C7.58,2 4,5.58 4,10C4,12.79 5.43,15.25 7.6,16.63L6,21L8.5,19.5L10.5,22L12,19L13.5,22L15.5,19.5L18,21L16.4,16.63C18.57,15.25 20,12.79 20,10C20,5.58 16.42,2 12,2M9,9.5C9,8.67 9.67,8 10.5,8C11.33,8 12,8.67 12,9.5C12,10.33 11.33,11 10.5,11C9.67,11 9,10.33 9,9.5M15,9.5C15,10.33 14.33,11 13.5,11C12.67,11 12,10.33 12,9.5C12,8.67 12.67,8 13.5,8C14.33,8 15,8.67 15,9.5Z" />
          </svg>
        </motion.div>
      ))}

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex items-center justify-center">
        {/* Liquid Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, type: "spring", stiffness: 100 }}
          className="relative max-w-4xl p-8 md:p-16 rounded-[2rem] overflow-hidden backdrop-blur-2xl bg-white/5 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
        >
          {/* Subtle blue gradient overlay on the glass */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />

          {/* Card Content */}
          <div className="relative z-10 text-center flex flex-col items-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-widest text-white mb-6 uppercase drop-shadow-lg">
              The Legend Returns
            </h2>
            
            <div className="w-16 h-1 bg-amber-500 mb-8 rounded-full" />
            
            <p className="text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl font-light">
              "Destiny. Fate. Dreams. These unstoppable ideals are held deep in the heart of man. As long as there are people who seek freedom in this life, these things shall not vanish from the Earth."
            </p>
            <p className="mt-6 text-amber-500 tracking-widest uppercase font-semibold text-sm">
              — Gol D. Roger
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white tracking-widest uppercase text-sm transition-colors"
            >
              Read the Full Story
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
