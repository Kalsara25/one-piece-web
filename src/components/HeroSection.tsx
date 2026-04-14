"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#050510]">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-80 mix-blend-screen"
        >
          <source src="/assets/Watermark Remover-Remove Text (Manual)-ONE_PIECE_logo_202604130950.mp4" type="video/mp4" />
        </video>
        
        {/* Gradient Overlay for seamless blending with dark background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-[#050510]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050510] via-transparent to-[#050510]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 mt-32 md:mt-48">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-amber-500 uppercase tracking-[0.2em] text-sm md:text-base font-semibold mb-4"
        >
          The Great Pirate Era
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-widest drop-shadow-2xl"
        >
          SET SAIL FOR <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
            ADVENTURE
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-12"
        >
          <a
            href="#crew"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium tracking-widest text-white uppercase border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
          >
            Meet the Crew
          </a>
        </motion.div>
      </div>
    </section>
  );
}
