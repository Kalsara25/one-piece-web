"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

const crewMembers = [
  {
    id: 1,
    name: "Monkey D. Luffy",
    role: "Captain",
    bounty: "฿ 3,000,000,000",
    image: "/assets/lufy-removebg-preview.png",
    color: "from-red-600 to-red-900",
  },
  {
    id: 2,
    name: "Roronoa Zoro",
    role: "Swordsman",
    bounty: "฿ 1,111,000,000",
    image: "/assets/MV5BMjNhZmJiNTktNTIzOS00ZmJiLTliOWQtZTU0Yzg3OTIzMjJkXkEyXkFqcGc_._V1_-removebg-preview.png",
    color: "from-green-600 to-green-900",
  },
  {
    id: 3,
    name: "Nami",
    role: "Navigator",
    bounty: "฿ 366,000,000",
    image: "/assets/NAmi-removebg-preview.png",
    color: "from-orange-500 to-orange-700",
  },
  {
    id: 4,
    name: "Usopp",
    role: "Sniper",
    bounty: "฿ 500,000,000",
    image: "/assets/Usop-removebg-preview.png",
    color: "from-amber-600 to-yellow-900",
  },
  {
    id: 5,
    name: "Sanji",
    role: "Cook",
    bounty: "฿ 1,032,000,000",
    image: "/assets/Sanji-removebg-preview.png",
    color: "from-blue-600 to-blue-900",
  },
  {
    id: 6,
    name: "Tony Tony Chopper",
    role: "Doctor",
    bounty: "฿ 1,000",
    image: "/assets/new-chopper-live-action-poster-v0-b4lni32gie6f1-removebg-preview.png",
    color: "from-pink-500 to-pink-800",
  },
];

export default function CrewSection() {
  const [activeId, setActiveId] = useState(1);

  return (
    <section id="crew" className="relative w-full min-h-screen py-24 bg-[#050510] overflow-hidden flex flex-col justify-center">
      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-widest text-white mb-2 uppercase">
            Straw Hat <span className="text-amber-500">Pirates</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl text-sm md:text-base">
            Meet the infamous crew sailing the Grand Line in search of the ultimate treasure. Each member brings unique abilities and an unbreakable will to the ship.
          </p>
        </motion.div>

        {/* Horizontal Slider Area */}
        <div className="w-full flex gap-4 h-[60vh] md:h-[500px]">
          {crewMembers.map((member) => {
            const isActive = activeId === member.id;
            return (
              <motion.div
                key={member.id}
                layout
                onClick={() => setActiveId(member.id)}
                className={cn(
                  "relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)]",
                  isActive ? "flex-[4_4_0%] md:flex-[5_5_0%]" : "flex-[1_1_0%] md:hover:flex-[1.2_1.2_0%]"
                )}
                style={{
                  willChange: "flex",
                }}
              >
                {/* Background Color Overlay */}
                <div className={cn("absolute inset-0 bg-gradient-to-br opacity-60", member.color)} />
                <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 group-hover:bg-black/20" />

                {/* Character Image - Strictly hidden when inactive */}
                <div 
                  className={cn(
                    "absolute bottom-0 w-full h-[120%] pointer-events-none transition-all duration-700 delay-100",
                    isActive ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-20 scale-110"
                  )}
                >
                  {isActive && (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-contain object-bottom drop-shadow-2xl"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority={isActive}
                    />
                  )}
                </div>

                {/* Character Info */}
                <div
                  className={cn(
                    "absolute bottom-0 left-0 w-full p-6 md:p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300",
                    isActive ? "opacity-100 delay-200" : "opacity-0"
                  )}
                >
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                    >
                      <p className="text-amber-400 text-xs md:text-sm tracking-widest uppercase font-semibold mb-1">
                        {member.role}
                      </p>
                      <h3 className="text-white text-2xl md:text-4xl font-bold tracking-wider mb-2">
                        {member.name}
                      </h3>
                      <div className="inline-flex items-center px-3 py-1 rounded bg-black/50 border border-white/10 backdrop-blur-sm">
                        <span className="text-zinc-300 text-sm font-mono tracking-widest">{member.bounty}</span>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Vertical Text for collapsed state */}
                {!isActive && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center p-4"
                  >
                    <h3 className="text-white font-bold tracking-widest uppercase whitespace-nowrap -rotate-90 origin-center text-sm md:text-xl drop-shadow-lg opacity-80">
                      {member.name}
                    </h3>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
