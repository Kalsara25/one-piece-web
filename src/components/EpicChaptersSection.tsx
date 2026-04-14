"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";

export default function EpicChaptersSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section id="chapters" className="relative w-full py-32 bg-[#050510] overflow-hidden flex items-center justify-center">
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 max-w-3xl"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-widest text-white mb-4 uppercase">
            Epic <span className="text-blue-500">Chapters</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base">
            Relive the most legendary moments of the Straw Hat crew. From the East Blue to the New World, experience the journey that shook the world.
          </p>
        </motion.div>

        {/* Video Thumbnail / Play Button Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative w-full max-w-4xl aspect-[21/9] rounded-2xl overflow-hidden cursor-pointer group shadow-2xl shadow-blue-900/20 border border-white/10 bg-black/50 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setIsVideoOpen(true)}
        >
          {/* Simulated thumbnail background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-[#050510] opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-[url('/assets/1329238.jpeg')] bg-cover bg-center opacity-30 mix-blend-overlay transition-transform duration-700 group-hover:scale-105" />

          {/* Play Button */}
          <div className="relative z-10 w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-500/20 group-hover:border-blue-500/50 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
            <Play className="w-8 h-8 md:w-10 md:h-10 text-white ml-2" fill="currentColor" />
          </div>
        </motion.div>
      </div>

      {/* 3D Cinematic Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-black/90 backdrop-blur-xl"
            onClick={() => setIsVideoOpen(false)}
          >
            {/* Close Button line */}
            <button 
              className="absolute top-6 right-6 z-[110] p-3 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all backdrop-blur-md"
              onClick={() => setIsVideoOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.8, rotateX: 15, opacity: 0 }}
              animate={{ scale: 1, rotateX: 0, opacity: 1 }}
              exit={{ scale: 0.9, rotateX: -10, opacity: 0 }}
              transition={{ 
                type: "spring",
                damping: 25,
                stiffness: 200
              }}
              style={{ transformPerspective: 1200 }}
              className="relative w-full max-w-6xl aspect-video rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/20 bg-black"
              onClick={(e) => e.stopPropagation()} // Prevent close on video click
            >
              {/* Note: In a real environment, you'd use the provided mp4 path */}
              <video
                src="/assets/pcloud_552088188_3_202604_1_vrw-20260413225459-10460383-c70a4-result.mp4"
                autoPlay
                controls
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
